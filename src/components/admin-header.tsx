
"use client";

import {
  Bell,
  Home,
  Menu,
  Search,
  Users,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from 'next/link';
import Image from "next/image";
import { useSidebar } from "@/components/ui/sidebar";
import { useAuthStore } from "@/hooks/use-auth-store";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLoadingStore } from "@/hooks/use-loading-store";
import { ThemeToggleButton } from "@/components/theme-toggle-button";

export function AdminHeader() {
    const { toggleSidebar } = useSidebar();
    const { logout, userId, name, schoolName } = useAuthStore();
    const router = useRouter();
    const [isClient, setIsClient] = useState(false);
    const { startLoading } = useLoadingStore();


    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleLogout = () => {
        startLoading();
        logout();
        router.push('/');
    };

    return (
        <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-0 md:px-2 sticky top-0 z-[60]">
            <div className="flex items-center gap-0">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="p-1"
                >
                    <Menu className="h-10 w-10" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
                <Link href="/" className="flex items-center gap-2" onClick={() => startLoading()}>
                     <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width="36" height="36" />
                     <span className="text-2xl font-bold font-headline hidden md:block">SCAIAPP</span>
                </Link>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center text-center">
                 {isClient && userId && name && (
                    <>
                        <div className="text-lg font-bold text-foreground leading-tight">
                            {userId} - {name}
                        </div>
                        {schoolName && <div className="text-sm font-semibold text-muted-foreground leading-tight">{schoolName}</div>}
                    </>
                )}
            </div>
            <div className="flex items-center gap-1 md:gap-2">
                <ThemeToggleButton />
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Search</span>
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <Users className="h-5 w-5" />
                      <span className="sr-only">Toggle user menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}