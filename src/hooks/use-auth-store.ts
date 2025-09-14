import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

const REMEMBER_ME_KEY = 'scaiapp-remember-me';
const SESSION_SYNC_KEY = 'scaiapp-auth-session';

type AuthData = {
  role: 'admin' | 'staff' | 'student';
  username: string;
  password?: string;
  rememberMe?: boolean;
};

type AuthState = {
  isLoggedIn: boolean;
  role: 'admin' | 'staff' | 'student' | null;
  username: string | null;
  name: string | null; 
  schoolId: string | null;
  schoolName: string | null;
  userId: string | null;
  login: (data: AuthData) => Promise<boolean>;
  logout: () => void;
  autoLogin: () => Promise<boolean>;
  _setAuthState: (state: Partial<AuthState>) => void; // Internal method for sync
};

const findUserInAllSchools = async (role: string, username: string, password?: string) => {
  const schoolsSnapshot = await getDocs(collection(db, "Schools"));
  if (schoolsSnapshot.empty) {
    throw new Error("No schools configured in the database.");
  }

  for (const schoolDoc of schoolsSnapshot.docs) {
    const schoolId = schoolDoc.id;
    const schoolData = schoolDoc.data();
    const usersRef = collection(db, `Schools/${schoolId}/Users`);
    
    const queryConstraints = [
      where("username", "==", username),
      where("role", "==", role)
    ];

    // Only add the password constraint if it's provided
    if (password) {
      queryConstraints.push(where("password", "==", password));
    }
    
    const q = query(usersRef, ...queryConstraints);
    const userQuerySnapshot = await getDocs(q);

    if (!userQuerySnapshot.empty) {
      const userDoc = userQuerySnapshot.docs[0];
      const userData = userDoc.data();
      return {
        isLoggedIn: true,
        role: userData.role,
        username: userData.username,
        name: userData.name || "User",
        schoolId,
        schoolName: schoolData.name || "Your Institution",
        userId: userData.customId || userDoc.id,
      };
    }
  }
  return null;
};

// This function broadcasts auth state changes to other tabs
const broadcastAuthState = (state: Partial<AuthState>) => {
    try {
      localStorage.setItem(SESSION_SYNC_KEY, JSON.stringify(state));
      // Immediately remove to use localStorage as a broadcast channel only
      localStorage.removeItem(SESSION_SYNC_KEY); 
    } catch (e) {
      console.error("Could not write to localStorage for session sync", e);
    }
};

const logoutState = {
    isLoggedIn: false,
    role: null,
    username: null,
    name: null,
    schoolId: null,
    schoolName: null,
    userId: null,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...logoutState,
      
      login: async ({ role, username, password, rememberMe }) => {
        const userState = await findUserInAllSchools(role, username, password);
        
        if (userState) {
          set(userState);
          broadcastAuthState(userState);
          if (rememberMe) {
            localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({ role, username, password }));
          } else {
            localStorage.removeItem(REMEMBER_ME_KEY);
          }
          return true;
        }
        return false;
      },

      logout: () => {
        localStorage.removeItem(REMEMBER_ME_KEY);
        set(logoutState);
        broadcastAuthState(logoutState);
      },

      autoLogin: async () => {
        const rememberedCredentials = localStorage.getItem(REMEMBER_ME_KEY);
        if (rememberedCredentials) {
          try {
            const { role, username, password } = JSON.parse(rememberedCredentials);
            if (role && username && password) {
              const userState = await findUserInAllSchools(role, username, password);
              if (userState) {
                set(userState);
                broadcastAuthState(userState);
                return true;
              }
            }
          } catch (error) {
            console.error("Failed to parse remembered credentials:", error);
            get().logout(); // Clear invalid data
            return false;
          }
        }
        return false;
      },

      // Internal function to sync state from other tabs
      _setAuthState: (state) => {
        set(state);
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => sessionStorage), // Use sessionStorage for session-only state
      onRehydrateStorage: () => (state) => {
        // After rehydrating from sessionStorage, set up a listener for cross-tab events
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === SESSION_SYNC_KEY && event.newValue) {
                try {
                    const newState = JSON.parse(event.newValue);
                    state?._setAuthState(newState);
                } catch(e) {
                    console.error("Failed to parse session sync data", e);
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
      },
      partialize: (state) => ({ 
        isLoggedIn: state.isLoggedIn,
        role: state.role,
        username: state.username,
        name: state.name,
        schoolId: state.schoolId,
        schoolName: state.schoolName,
        userId: state.userId,
      }),
    }
  )
);