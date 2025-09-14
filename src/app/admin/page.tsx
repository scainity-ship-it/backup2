
"use client";

import { useAuthStore } from '@/hooks/use-auth-store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, BookUser, DollarSign, Users, UserCheck, Wand, Bell, AlertTriangle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from '@/components/ui/calendar';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { collection, onSnapshot, query, Timestamp, limit, orderBy, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false, loading: () => <Skeleton className="h-[300px] w-full" /> });
const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });

interface Stats {
    students: number;
    staff: number;
    attendance: number;
    fees: number;
}

export default function AdminDashboard() {
  const { schoolId, isLoggedIn } = useAuthStore();
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentRegistrations, setRecentRegistrations] = useState<any[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (schoolId && isLoggedIn) {
        setIsDataLoading(true);
        const usersRef = collection(db, `Schools/${schoolId}/Users`);

        const unsubscribe = onSnapshot(query(usersRef, where("name", "!=", null)), (snapshot) => {
            let studentCount = 0;
            let staffCount = 0;
            const newUsers: any[] = [];
            
            snapshot.docs.forEach(doc => {
                const data = doc.data();
                if (data.role === 'student') studentCount++;
                if (data.role === 'staff' || data.role === 'admin') staffCount++;
                
                // For "Recent Registrations", we look at the createdAt timestamp
                if (data.createdAt && data.createdAt instanceof Timestamp) {
                    newUsers.push({ ...data, id: doc.id });
                }
            });

            // Placeholder data for now, to be connected later
            const attendance = 92.5; 
            const fees = 45231; 

            setStats({
                students: studentCount,
                staff: staffCount,
                attendance,
                fees,
            });

            // Sort users by creation date and take the last 5
            setRecentRegistrations(newUsers.sort((a,b) => b.createdAt.toMillis() - a.createdAt.toMillis()).slice(0, 5));
            setIsDataLoading(false);
        }, (error) => {
            console.error("Failed to fetch dashboard data:", error);
            setIsDataLoading(false);
        });

        return () => unsubscribe();
    } else if (!isLoggedIn && isDataLoading) {
      // If not logged in and not already determined, stop loading and redirect
      setIsDataLoading(false);
      router.push('/login');
    }
  }, [schoolId, isLoggedIn, router]);

  if (!isLoggedIn) {
      return null; // or a login prompt
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isDataLoading ? <Skeleton className="h-8 w-20" /> : <div className="text-2xl font-bold">{stats?.students}</div>}
            <p className="text-xs text-muted-foreground">+2 from last month (static)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Staff & Teachers</CardTitle>
            <BookUser className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isDataLoading ? <Skeleton className="h-8 w-16" /> : <div className="text-2xl font-bold">{stats?.staff}</div>}
            <p className="text-xs text-muted-foreground">+1 from last month (static)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Today</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isDataLoading ? <Skeleton className="h-8 w-20" /> : <div className="text-2xl font-bold">{stats?.attendance}%</div>}
            <p className="text-xs text-muted-foreground text-red-500">-1.2% from yesterday (static)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fees Collected</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isDataLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">${stats?.fees.toLocaleString()}</div>}
            <p className="text-xs text-muted-foreground text-green-500">+19% from last month (static)</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="lg:col-span-2 grid auto-rows-max items-start gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Collection Trend (Placeholder)</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
               <ResponsiveContainer width="100%" height={300}>
                 {isDataLoading ? <Skeleton className="h-full w-full" /> : (
                    <BarChart data={[{ name: "Fees", total: stats?.fees || 0 }]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                    <Tooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.1 }} contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)' }} />
                    <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                 )}
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>School Activity</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="flex justify-center">
                <Calendar mode="single" selected={new Date()} className="rounded-md border" />
              </div>
              <div>
                <h4 className="font-medium mb-2 text-sm">Recent Registrations</h4>
                <div className="grid gap-4">
                  {isDataLoading ? (
                      [...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                           <Skeleton className="h-9 w-9 rounded-full" />
                            <div className="grid gap-1 flex-1">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                      ))
                  ) : recentRegistrations.length > 0 ? (
                    recentRegistrations.map(user => (
                      <div key={user.id} className="flex items-center gap-4">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={user.profileImageUrl || `https://picsum.photos/seed/${user.id}/40/40`} alt="Avatar" data-ai-hint="user avatar" />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                          <p className="text-sm font-medium leading-none">{user.name}</p>
                          <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No new registrations recently.</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 grid auto-rows-max items-start gap-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wand className="h-5 w-5 text-primary" />
                <CardTitle>AI Insights & Alerts</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Dropout Risk Prediction</p>
                  <p className="text-xs text-muted-foreground">5 students identified with high dropout risk based on recent performance and attendance data.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Activity className="h-5 w-5 text-indigo-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Transport Delay Predicted</p>
                  <p className="text-xs text-muted-foreground">Bus Route 3 likely delayed by 15 mins due to traffic. Parents have been notified.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <UserCheck className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Behavioral Anomaly</p>
                  <p className="text-xs text-muted-foreground">Unusual absenteeism pattern detected for Grade 10, Section B.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Smart Notifications</CardTitle>
              <CardDescription>Urgent system alerts and updates.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-start gap-3">
                <Bell className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Fee Reminders Sent</p>
                  <p className="text-xs text-muted-foreground">Automated reminders sent to 23 parents for overdue fees.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Absenteeism Alert</p>
                  <p className="text-xs text-muted-foreground">Student John Doe marked absent for 3 consecutive days.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Activity className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Unusual Login Detected</p>
                  <p className="text-xs text-muted-foreground">An admin account was accessed from a new device.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}