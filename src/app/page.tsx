
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, BookOpen, Bell, BarChart, Menu, Cpu, Wand, ShieldCheck, UserCog, Heart, Users } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useChatbotStore } from '@/hooks/use-chatbot-store';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import dynamic from 'next/dynamic';

const ThemeToggleButton = dynamic(() => import('@/components/theme-toggle-button').then(mod => mod.ThemeToggleButton), { ssr: false });

// SVG Icon for quote
const QuoteIcon = () => (
    <svg className="h-12 w-12 text-primary/10" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2S6 3.75 6 5v6H3v10zm11 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2s-2 1.75-2 5v6h-3v10z"/>
    </svg>
);


export default function LandingPage() {
  const [isClient, setIsClient] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const { openChat } = useChatbotStore();
  const { startLoading } = useLoadingStore();

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000); // 2 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen text-foreground">
      {/* Splash Screen Overlay - managed by client state to avoid hydration errors */}
       {isClient && (
            <div
                className={cn(
                "fixed inset-0 flex items-center justify-center bg-background z-[200] transition-opacity duration-500",
                showSplash ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
            >
                <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width={192} height={192} className="animate-pulse-logo h-32 w-32 sm:h-48 sm:w-48" priority />
            </div>
       )}

      {/* Main Content - rendered on both server and client */}
      <div className={cn("flex flex-col min-h-screen transition-opacity duration-500 overflow-x-hidden", isClient && showSplash ? 'opacity-0' : 'opacity-100')}>
        <header className="px-4 lg:px-6 h-16 flex items-center shadow-md bg-card/80 backdrop-blur-sm sticky top-0 z-50">
          <Link href="/" className="flex items-center justify-center gap-2">
            <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width="40" height="40" />
            <span className="text-2xl font-bold font-headline">SCAIAPP</span>
          </Link>
          <nav className="ml-auto hidden md:flex items-center gap-2 sm:gap-4">
            <ThemeToggleButton />
            <Button variant="ghost" asChild>
              <Link href="/login" onClick={() => startLoading()}>Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register-school" onClick={() => startLoading()}>Register</Link>
            </Button>
          </nav>
          <div className="ml-auto md:hidden flex items-center">
            <ThemeToggleButton />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <nav className="grid gap-4 text-lg p-4">
                  <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                      <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width="32" height="32" />
                      <span className="text-xl font-bold font-headline">SCAIAPP</span>
                    </Link>
                  <Button variant="ghost" asChild>
                      <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild>
                      <Link href="/register-school">Register</Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </header>
        <main className="flex-1">
          <section className="w-full py-20 md:py-28 lg:py-36 text-center relative overflow-hidden">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-logo" />
                <div className="w-72 h-72 bg-accent/10 rounded-full blur-3xl absolute top-0 right-0" />
            </div>
            <div className="container px-4 md:px-6 relative">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-gradient animate-text-gradient">
                  The Smart School & Institution Management Platform
                </h1>
                <div className="max-w-[700px] text-muted-foreground text-base sm:text-lg md:text-xl mx-auto">
                  SCAIAPP leverages cutting-edge AI to streamline administration, enhance communication, and create personalized learning experiences for everyone involved.
                </div>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center mt-8">
                <Button asChild size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                  <Link href="/register-school">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href="/login">
                    Login to Your Account
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center text-center">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-1 text-sm mb-4 font-semibold">
                      <Wand className="h-4 w-4 text-primary" />
                      Powered by Generative AI
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                      An Assistant for Every Task
                  </h2>
                  <div className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
                      At the heart of SCAIAPP is a powerful AI assistant, capable of understanding requests, generating content, and performing complex tasks. From writing reports to creating images and answering questions, it's a tool for boundless creativity and efficiency.
                  </div>
                  <Button variant="link" size="lg" className="mt-4 text-primary" onClick={openChat}>
                      Try the AI Assistant Now
                      <Bot className="ml-2 h-5 w-5" />
                  </Button>
              </div>
            </div>
          </section>

          <section id="roles" className="w-full py-12 md:py-24 lg:py-32 relative">
             <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent/5 blur-3xl rounded-full" />
             <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-primary/5 blur-3xl rounded-full" />
            <div className="container px-4 md:px-6 relative">
                <div className="flex flex-col items-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Platform for Everyone</h2>
                    <div className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        SCAIAPP is designed to empower every member of your educational community.
                    </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border">
                        <UserCog className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">For Admins</h3>
                        <p className="text-muted-foreground text-sm">Automate administrative tasks, get school-wide analytics, and manage all operations from a single dashboard.</p>
                    </div>
                     <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border">
                        <ShieldCheck className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">For Teachers</h3>
                        <p className="text-muted-foreground text-sm">Generate lesson plans, create assignments with AI, get feedback on student reports, and communicate easily.</p>
                    </div>
                     <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border">
                        <Users className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">For Students</h3>
                        <p className="text-muted-foreground text-sm">Access personalized learning paths, ask questions to an AI tutor, and stay organized with timetables and assignments.</p>
                    </div>
                     <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border">
                        <Heart className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">For Parents</h3>
                        <p className="text-muted-foreground text-sm">Stay updated with real-time attendance alerts, pay fees online, and track your child's academic progress effortlessly.</p>
                    </div>
                </div>
            </div>
          </section>

          <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center space-y-4 text-center mb-12">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Unlock the Power of AI in Education</h2>
                <div className="mx-auto max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform offers a suite of AI-powered tools designed to support students, parents, teachers, and administrators.
                </div>
              </div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                 <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                   <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                           <BookOpen className="h-6 w-6 text-primary" />
                       </div>
                       <h3 className="text-lg font-bold">Personalized Learning</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     AI-driven learning paths and chatbot assistance to help every student succeed at their own pace.
                   </p>
                 </div>
                  <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                           <Bell className="h-6 w-6 text-primary" />
                       </div>
                       <h3 className="text-lg font-bold">Smart Notifications</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     Keep parents informed with AI-powered push notifications for attendance and important reminders.
                   </p>
                 </div>
                 <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                           <BarChart className="h-6 w-6 text-primary" />
                       </div>
                       <h3 className="text-lg font-bold">Insightful Reporting</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     Generate and summarize reports for attendance, exams, and more, to gain valuable insights.
                   </p>
                 </div>
                 <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                           <Bot className="h-6 w-6 text-primary" />
                       </div>
                       <h3 className="text-lg font-bold">AI Assistants</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     From resolving login issues to providing feedback on report cards, our AI assistants are here to help.
                   </p>
                 </div>
                 <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                         <Cpu className="h-6 w-6 text-primary" />
                       </div>
                       <h3 className="text-lg font-bold">Seamless Integration</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     Easily integrates with your existing school management systems, IoT devices, and workflows.
                   </p>
                 </div>
                 <div className="flex flex-col gap-4 rounded-xl bg-background shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 border p-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-primary/10 p-3 rounded-full border">
                         <ShieldCheck className="h-6 w-6 text-primary"/>
                       </div>
                       <h3 className="text-lg font-bold">Secure & Reliable</h3>
                   </div>
                   <p className="text-sm text-muted-foreground">
                     Built on a robust and secure platform to protect your school's data with enterprise-grade security.
                   </p>
                 </div>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden">
             <div className="absolute -top-8 -left-8 h-48 w-48 text-primary/5 -rotate-12">
                <QuoteIcon/>
            </div>
             <div className="absolute -bottom-8 -right-8 h-48 w-48 text-accent/5 rotate-12">
                <QuoteIcon/>
            </div>
            <div className="container px-4 md:px-6 relative">
              <div className="flex flex-col items-center space-y-4 text-center mb-12">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by Leading Institutions</h2>
              </div>
              <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-1 md:grid-cols-2">
                <div className="p-6 rounded-xl bg-card shadow-lg border">
                  <p className="text-muted-foreground mb-4">"SCAIAPP has transformed our administrative workflow. The AI-powered tools save us hours of work every week, allowing us to focus more on our students. It's a game-changer."</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src="https://i.ibb.co/C0TPc40/testimonial-principal.png" data-ai-hint="male principal" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">Mr. John Davis</p>
                        <p className="text-sm text-muted-foreground">Principal, Springfield High</p>
                    </div>
                  </div>
                </div>
                 <div className="p-6 rounded-xl bg-card shadow-lg border">
                  <p className="text-muted-foreground mb-4">"The AI assistant for creating lesson plans and generating report card feedback is incredible. It helps me provide more thoughtful and personalized education to my students."</p>
                   <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src="https://i.ibb.co/yBNtC5q/testimonial-teacher.png" data-ai-hint="female teacher" />
                        <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">Mrs. Sarah Miller</p>
                        <p className="text-sm text-muted-foreground">Science Teacher, Grade 8</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
            <div className="container px-4 md:px-6">
              <div className="mx-auto max-w-4xl flex flex-col items-center gap-4 text-center rounded-2xl bg-background py-16 px-4 sm:px-6 lg:px-8 shadow-2xl border relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-48 h-48 bg-primary/10 blur-3xl animate-pulse-logo" />
                     <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent/10 blur-3xl rounded-full animate-pulse-logo animation-delay-400" />
                    <div className="space-y-3 relative">
                        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                        Ready to Transform Your School or Institution?
                        </h2>
                        <div className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Join the growing number of institutions using SCAIAPP to create a smarter, more connected, and efficient educational environment.
                        </div>
                    </div>
                    <div className="mx-auto w-full max-w-sm space-y-2 mt-4 relative">
                        <Button asChild size="lg" className="w-full shadow-lg hover:shadow-xl transition-shadow">
                            <Link href="/register-school">
                            Register Your Institution Today
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
          </section>

           <div className="container flex justify-center py-12 px-4 md:px-6">
              <div className="inline-flex items-center gap-2 text-base font-bold text-muted-foreground">
                <Cpu className="h-5 w-5" />
                An Innovation by SCAINITY
              </div>
            </div>

        </main>
        <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
          <p className="text-xs text-muted-foreground">&copy; 2024 SCAIAPP. An innovation by SCAINITY. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Terms of Service
            </Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4">
              Privacy
            </Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}