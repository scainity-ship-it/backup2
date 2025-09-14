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
import { useRouter, useSearchParams } from 'next/navigation';
import { Activity, BookUser, DollarSign, Users, UserCheck, Wand, Bell, AlertTriangle, Trophy, BookOpen, Clock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from '@/components/ui/calendar';
import dynamic from 'next/dynamic';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { AdminHeader } from '@/components/admin-header';
import { AdminSidebar } from '@/components/admin-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const LineChart = dynamic(() => import('recharts').then(mod => mod.LineChart), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const Line = dynamic(() => import('recharts').then(mod => mod.Line), { ssr: false });


type ChartData = { name: string; total: number };

export default function StudentDashboard() {
  const { isLoggedIn } = useAuthStore();
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    // Generate chart data on the client side
    const data: ChartData[] = [
        { name: "Jan", total: Math.floor(Math.random() * 50) + 50 },
        { name: "Feb", total: Math.floor(Math.random() * 50) + 50 },
        { name: "Mar", total: Math.floor(Math.random() * 50) + 50 },
        { name: "Apr", total: Math.floor(Math.random() * 50) + 50 },
        { name: "May", total: Math.floor(Math.random() * 50) + 50 },
        { name: "Jun", total: Math.floor(Math.random() * 50) + 50 },
    ];
    setChartData(data);
  }, []);

  if (!isLoggedIn) {
      return null;
  }


  return (
    <SidebarProvider defaultOpen={false}>
      <div className="min-h-screen w-full flex flex-col bg-background text-foreground">
        <AdminHeader />
        <div className="flex flex-1 overflow-hidden">
          <AdminSidebar />
          <main className={cn(
              "flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 ml-0 md:ml-[3.5rem] group-data-[state=expanded]:md:ml-[15rem] transition-[margin-left] duration-300 ease-in-out",
            )}>
            <div className="flex flex-col gap-4">
              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall Grade</CardTitle>
                    <Trophy className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">85%</div>
                    <p className="text-xs text-muted-foreground">+2% from last semester</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assignments Due</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">Math assignment due tomorrow</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">98%</div>
                    <p className="text-xs text-muted-foreground">Keep it up!</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Class</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">History</div>
                    <p className="text-xs text-muted-foreground">in 45 minutes</p>
                  </CardContent>
                </Card>
              </div>

              {/* Main Dashboard Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Left Column */}
                <div className="lg:col-span-2 grid auto-rows-max items-start gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>My Performance (Last 6 Months)</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                          <Tooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.1 }} contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)' }} />
                          <Line type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 8, fill: "hsl(var(--primary))" }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>My Timetable</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                      <div className="flex justify-center">
                        <Calendar mode="single" selected={new Date()} className="rounded-md border" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-2 text-sm">Today's Classes</h4>
                        <div className="grid gap-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src="https://placehold.co/40x40.png" alt="Avatar" data-ai-hint="science subject" />
                              <AvatarFallback>SC</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                              <p className="text-sm font-medium leading-none">Science</p>
                              <p className="text-sm text-muted-foreground">Mr. Lee</p>
                            </div>
                            <div className="ml-auto text-sm text-muted-foreground">10:00 AM</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Avatar className="h-9 w-9">
                               <AvatarImage src="https://placehold.co/40x40.png" alt="Avatar" data-ai-hint="math subject" />
                              <AvatarFallback>MA</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                              <p className="text-sm font-medium leading-none">Math</p>
                              <p className="text-sm text-muted-foreground">Ms. Davis</p>
                            </div>
                            <div className="ml-auto text-sm text-muted-foreground">11:00 AM</div>
                          </div>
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
                        <CardTitle>AI Learning Tools</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Personalized Learning Path</p>
                          <p className="text-xs text-muted-foreground">AI suggests focusing on 'Algebraic Equations' to improve your Math grade.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Activity className="h-5 w-5 text-indigo-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Homework Helper</p>
                          <p className="text-xs text-muted-foreground">Stuck on a problem? Ask the AI assistant for a hint.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <UserCheck className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Revision Schedule</p>
                          <p className="text-xs text-muted-foreground">AI has generated a revision plan for your upcoming exams.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>School Announcements</CardTitle>
                      <CardDescription>Latest news and updates.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                      <div className="flex items-start gap-3">
                        <Bell className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Sports Day</p>
                          <p className="text-xs text-muted-foreground">Annual sports day will be held on the 25th of this month.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Exam Schedule</p>
                          <p className="text-xs text-muted-foreground">The final exam timetable has been posted on the notice board.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Activity className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Science Fair</p>
                          <p className="text-xs text-muted-foreground">Registrations for the annual science fair are now open.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}