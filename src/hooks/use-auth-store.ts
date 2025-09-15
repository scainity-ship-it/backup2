import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { collection, getDocs, query, where, collectionGroup, getDoc } from "firebase/firestore";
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

const findUserWithCollectionGroup = async (role: string, username: string, password?: string) => {
  // This is a collection group query. It efficiently searches ALL collections named 'Users'.
  const usersCollectionGroup = collectionGroup(db, 'Users');

  const queryConstraints = [
    where("username", "==", username),
    where("role", "==", role)
  ];

  if (password) {
    queryConstraints.push(where("password", "==", password));
  }

  const q = query(usersCollectionGroup, ...queryConstraints);
  const userQuerySnapshot = await getDocs(q);

  if (userQuerySnapshot.empty) {
    return null; // No user found
  }

  const userDoc = userQuerySnapshot.docs[0];
  const userData = userDoc.data();
  
  // The user's school is the parent of the user document's collection
  const schoolRef = userDoc.ref.parent.parent;
  
  if (!schoolRef) {
      throw new Error("User document is not located within a valid school structure.");
  }
  
  const schoolDoc = await getDoc(schoolRef);
  
  if (!schoolDoc.exists()) {
      throw new Error("Could not find the school associated with this user.");
  }

  const schoolData = schoolDoc.data();

  return {
    isLoggedIn: true,
    role: userData.role,
    username: userData.username,
    name: userData.name || "User",
    schoolId: schoolDoc.id,
    schoolName: schoolData.name || "Your Institution",
    userId: userData.customId || userDoc.id,
  };
};

// This function broadcasts auth state changes to other tabs
const broadcastAuthState = (state: Partial<AuthState>) => {
    try {
      localStorage.setItem(SESSION_SYNC_KEY, JSON.stringify(state));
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
        // Use the new, efficient query function
        const userState = await findUserWithCollectionGroup(role, username, password);
        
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
              // Use the new, efficient query function for auto-login as well
              const userState = await findUserWithCollectionGroup(role, username, password);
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

      _setAuthState: (state) => {
        set(state);
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => sessionStorage),
      onRehydrateStorage: () => (state) => {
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
