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
import { Activity, BookUser, DollarSign, Users, UserCheck, Wand, Bell, AlertTriangle, BookOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from '@/components/ui/calendar';
import dynamic from 'next/dynamic';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { AdminHeader } from '@/components/admin-header';
import { AdminSidebar } from '@/components/admin-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';


const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });

type ChartData = { name: string; total: number };

export default function StaffDashboard() {
  const { isLoggedIn } = useAuthStore();
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    // Generate chart data on the client side
    const data: ChartData[] = [
        { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
        { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
        { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
        { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
        { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
        { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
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
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,250</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">My Classes</CardTitle>
                    <BookUser className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">Grade 8, 9, 10</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attendance Today</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">92.5%</div>
                    <p className="text-xs text-muted-foreground text-red-500">-1.2% from yesterday</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Assignments</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground text-green-500">To be graded</p>
                  </CardContent>
                </Card>
              </div>

              {/* Main Dashboard Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Left Column */}
                <div className="lg:col-span-2 grid auto-rows-max items-start gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Class Performance (Last 6 Months)</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${Number(value) / 100}%`} />
                          <Tooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.1 }} contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)' }} />
                          <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Today's Schedule</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                      <div className="flex justify-center">
                        <Calendar mode="single" selected={new Date()} className="rounded-md border" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-2 text-sm">Upcoming Classes</h4>
                        <div className="grid gap-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src="https://placehold.co/40x40.png" alt="Avatar" data-ai-hint="class avatar" />
                              <AvatarFallback>G8</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                              <p className="text-sm font-medium leading-none">Grade 8 - Science</p>
                              <p className="text-sm text-muted-foreground">10:00 AM - 11:00 AM</p>
                            </div>
                            <div className="ml-auto text-sm text-muted-foreground">Room 201</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src="https://placehold.co/40x40.png" alt="Avatar" data-ai-hint="class avatar" />
                              <AvatarFallback>G9</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                              <p className="text-sm font-medium leading-none">Grade 9 - Math</p>
                              <p className="text-sm text-muted-foreground">11:00 AM - 12:00 PM</p>
                            </div>
                            <div className="ml-auto text-sm text-muted-foreground">Room 305</div>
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
                        <CardTitle>AI Tools for Teachers</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Report Card Feedback</p>
                          <p className="text-xs text-muted-foreground">AI-generated feedback suggestions are ready for 15 students.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Activity className="h-5 w-5 text-indigo-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Question Paper Generator</p>
                          <p className="text-xs text-muted-foreground">Generate a new quiz for Grade 8 Science based on the last 3 chapters.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <UserCheck className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Student Performance Alert</p>
                          <p className="text-xs text-muted-foreground">Liam's scores have dropped by 15% this month.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Notifications</CardTitle>
                      <CardDescription>Recent alerts and announcements.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                      <div className="flex items-start gap-3">
                        <Bell className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Parent-Teacher Meetings</p>
                          <p className="text-xs text-muted-foreground">Scheduled for next Friday. Check your calendar.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Staff Meeting</p>
                          <p className="text-xs text-muted-foreground">Mandatory staff meeting today at 3:00 PM in the auditorium.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Activity className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">New Library Books</p>
                          <p className="text-xs text-muted-foreground">New collection of science fiction books available in the library.</p>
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