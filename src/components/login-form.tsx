
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/hooks/use-auth-store";
import { Loader2, Eye, EyeOff, User, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useLoadingStore } from "@/hooks/use-loading-store";

const formSchema = z.object({
  role: z.enum(["admin", "staff", "student"], {
    required_error: "You need to select a role.",
  }),
  username: z.string().min(1, { message: "Please enter your username." }),
  password: z.string().min(1, {
    message: "Please enter your password.",
  }),
  rememberMe: z.boolean().default(false).optional(),
});

export type LoginFormData = z.infer<typeof formSchema>;

interface LoginFormProps {
  initialData?: Partial<LoginFormData> | null;
}

export function LoginForm({ initialData }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { login } = useAuthStore();
  const { startLoading } = useLoadingStore();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
      role: "student",
    },
  });

  const hasSubmittedRef = useRef(false);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    startLoading(); // Start global loading indicator immediately
    try {
      const { role, username, password, rememberMe } = values;
      
      const success = await login({ role, username, password, rememberMe });

      if (success) {
        const { name: userName } = useAuthStore.getState();
        toast({
            title: "Login Successful",
            description: `Welcome back, ${userName}! Redirecting...`,
        });
        // The AuthProvider will handle the redirection.
        // No need to call router.replace() here as it can cause conflicts.
      } else {
         throw new Error("Invalid username, password, or role. Please check your credentials.");
      }

    } catch (error: any) {
      console.error("Login Error:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message,
      });
      setIsLoading(false); // Stop local button loading on error
      useLoadingStore.getState().stopLoading(); // Stop global loading on error
    } 
    // Do not set isLoading to false on success, let the page transition handle it.
    hasSubmittedRef.current = false;
  }

  useEffect(() => {
    if (initialData && !hasSubmittedRef.current) {
      const { role, username, password, rememberMe } = initialData;
      if (role && username && password) {
        form.setValue("role", role);
        form.setValue("username", username);
        form.setValue("password", password);
        form.setValue("rememberMe", rememberMe || false);

        hasSubmittedRef.current = true; 
        
        // Use a short delay to allow the UI to update before submitting
        setTimeout(() => form.handleSubmit(onSubmit)(), 100);
      }
    }
  }, [initialData, form, onSubmit]);


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 w-full">
         <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel>Role</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-3 gap-2"
                  disabled={isLoading}
                >
                  <FormItem>
                    <RadioGroupItem value="admin" id="admin" className="sr-only peer" />
                    <FormLabel
                      htmlFor="admin"
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover/80 p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      Admin
                    </FormLabel>
                  </FormItem>
                  <FormItem>
                    <RadioGroupItem value="staff" id="staff" className="sr-only peer" />
                    <FormLabel
                      htmlFor="staff"
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover/80 p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      Staff
                    </FormLabel>
                  </FormItem>
                   <FormItem>
                    <RadioGroupItem value="student" id="student" className="sr-only peer" />
                    <FormLabel
                      htmlFor="student"
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover/80 p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      Student
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel>Username</FormLabel>
              <FormControl>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Enter your username" {...field} disabled={isLoading} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <div className="flex items-center">
                <FormLabel>Password</FormLabel>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot password?
                </Link>
              </div>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type={showPassword ? "text" : "password"} placeholder="********" {...field} disabled={isLoading} className="pl-10 pr-10" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rememberMe"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center space-x-2 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={isLoading}
                />
              </FormControl>
              <FormLabel className="font-normal">Remember me</FormLabel>
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
           {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Form>
  );
}