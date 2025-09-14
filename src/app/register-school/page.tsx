
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { doc, setDoc, getDocs, collection, query, where, writeBatch, Timestamp } from "firebase/firestore";
import { db, auth, googleProvider, facebookProvider, appleProvider } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, signInWithPopup, User } from "firebase/auth";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useChatbotStore } from "@/hooks/use-chatbot-store";
import { Loader2, Check, ArrowLeft, ArrowRight, UserPlus, Building, ShieldCheck, Mail, Lock, Eye, EyeOff, AtSign, Globe, Phone, Tag, School } from "lucide-react";
import { initializeSchoolInFirestore } from "@/lib/setup-firestore";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThemeToggleButton } from "@/components/theme-toggle-button";


// Schemas for each step
const step1Schema = z.object({
    email: z.string().email("A valid email is required."),
    password: z.string().min(8, "Password must be at least 8 characters"),
});

const step2Schema = z.object({
    schoolName: z.string().min(3, "School name is required."),
    schoolType: z.enum(["k-12", "university", "college", "vocational", "other"], { required_error: "Please select an institution type."}),
    schoolAddress: z.string().min(5, "Address is required."),
    contactPhone: z.string().min(10, "A valid phone number is required."),
    website: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
    tagline: z.string().max(100).optional(),
});

const step3Schema = z.object({
    adminName: z.string().min(2, "Your full name is required"),
    adminUsername: z.string().min(4, "Username must be at least 4 characters").refine(val => val.toLowerCase() !== 'admin', {
        message: "The username 'admin' is reserved. Please choose another.",
    }),
    password: z.string().min(8, "Password must be at least 8 characters.").optional().or(z.literal('')),
}).refine(data => {
    // If a password is provided (e.g., for social signups), it must be at least 8 characters.
    // If it's not provided (for email/pass signups where it's already set), this validation passes.
    return !data.password || data.password.length >= 8;
}, {
    message: "Password must be at least 8 characters.",
    path: ["password"],
});


type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

const STEPS = [
    { number: 1, title: 'Create Account', icon: UserPlus, fields: ['email', 'password'] },
    { number: 2, title: 'Institution Details', icon: Building, fields: ['schoolName', 'schoolType', 'schoolAddress', 'contactPhone', 'website', 'tagline'] },
    { number: 3, title: 'Your Profile', icon: ShieldCheck, fields: ['adminName', 'adminUsername', 'password'] },
]

const GoogleIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.485 11.51C34.643 7.863 29.743 6 24 6C13.49 6 5 14.49 5 25s8.49 19 19 19s19-8.49 19-19c0-1.428-.148-2.825-.411-4.167z"></path>
    <path fill="#FF3D00" d="M6.306 14.691L13.15 19.94c1.899-3.142 5.12-5.34 8.85-5.34c3.059 0 5.842 1.154 7.961 3.039l5.524-5.524C34.643 7.863 29.743 6 24 6C17.64 6 12.088 9.388 8.125 14.02l-1.819.671z"></path>
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A8.003 8.003 0 0 1 24 36c-4.418 0-8.165-2.855-9.61-6.76l-6.494 4.931A19.002 19.002 0 0 0 24 44z"></path>
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.485 11.51C34.643 7.863 29.743 6 24 6C13.49 6 5 14.49 5 25s8.49 19 19 19s19-8.49 19-19c0-1.428-.148-2.825-.411-4.167z"></path>
  </svg>
);

const FacebookIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.128 22 16.991 22 12z"></path>
  </svg>
);

const AppleIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.01.07c-2.05.01-3.99.8-5.46 2.22-1.5 1.45-2.6 3.44-2.88 5.66h.02c.03-1.61.88-3.32 2.1-4.44.8-.75 1.84-1.33 2.94-1.57.8-.18 1.6-.2 2.4-.06 1.58.27 3.04 1.25 3.92 2.62.64.99.98 2.2.98 3.44 0 2.4-1.34 4.54-3.36 5.64-1.37.75-2.93 1-4.4 1-.8.0-1.59-.14-2.34-.4-.8-.28-1.54-.7-2.2-1.25-.13-.1-.26-.2-.39-.31a.48.48 0 0 1-.16-.62c.11-.18.34-.23.51-.12.11.07.22.14.33.22.6.43 1.28.75 2 .95.7.18 1.4.23 2.11.23.1 0 .2-.01.3-.02 1.53-.16 2.93-.86 3.96-1.92 1.34-1.39 2.02-3.23 2.02-5.11 0-1.4-.4-2.78-1.18-3.92-.8-1.15-2.02-1.94-3.36-2.22-1.1-.23-2.25-.1-3.3.33-.94.38-1.78 1-2.48 1.78-.12.13-.24.26-.35.4a.53.53 0 0 1-.68.04c-.18-.11-.24-.34-.13-.52.07-.11.15-.22.22-.32C7.39.85 9.55.05 11.95.05c.02 0 .04 0 .06.02zM8.9 6.35c-1.33 1.44-1.9 3.4-1.88 5.38.02 2.65 1.5 5.04 3.78 6.22.95.5 2.07.75 3.18.75.4 0 .8-.05 1.2-.15 1.3-.33 2.4-1.12 3.18-2.2h.02c-.3 1.8-1.54 3.3-3.08 4.14-1.1.6-2.4.9-3.72.9-.1 0-.2 0-.3-.02-1.5-.2-2.9-.84-4-1.9-1.3-1.28-2-2.97-2-4.75 0-2.6 1.3-4.96 3.33-6.43.02 0 .02-.02.05-.02z"></path>
  </svg>
);


export default function RegisterSchoolPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Step1Data & Step2Data & Step3Data>>({});
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  const { openChat } = useChatbotStore();
  const { toast } = useToast();

  const step1Form = useForm<Step1Data>({ resolver: zodResolver(step1Schema), mode: "onChange", defaultValues: { email: "", password: "" } });
  const step2Form = useForm<Step2Data>({ resolver: zodResolver(step2Schema), mode: "onBlur", defaultValues: { schoolName: "", schoolAddress: "", contactPhone: "", website: "", tagline: "", schoolType: undefined } });
  const step3Form = useForm<Step3Data>({ resolver: zodResolver(step3Schema), mode: "onChange", defaultValues: { adminName: "", adminUsername: "", password: "" } });

  useEffect(() => {
    if (firebaseUser && step === 2) {
        step1Form.setValue('email', firebaseUser.email || '');
        if (firebaseUser.displayName) {
          step3Form.setValue('adminName', firebaseUser.displayName);
        }
        if (firebaseUser.email) {
          step3Form.setValue('adminUsername', firebaseUser.email.split('@')[0]);
        }
    }
  }, [firebaseUser, step, step1Form, step3Form]);

  const handleHelpClick = () => {
    openChat();
  };
  
  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const processStep1 = async (data: Step1Data) => {
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        setFirebaseUser(userCredential.user);
        setFormData(prev => ({ ...prev, ...data }));
        nextStep();
    } catch (error: any) {
        toast({ variant: "destructive", title: "Signup Failed", description: error.code === 'auth/email-already-in-use' ? "This email is already registered. Please log in or use a different email." : error.message });
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
      setSocialLoading(provider);
      let authProvider;
      if (provider === 'google') authProvider = googleProvider;
      if (provider === 'facebook') authProvider = facebookProvider;
      if (provider === 'apple') authProvider = appleProvider;
      if (!authProvider) return;

      try {
          const result = await signInWithPopup(auth, authProvider);
          const user = result.user;
          setFirebaseUser(user);
          setStep(2); // Skip to step 2
          toast({ title: "Account Created!", description: `Welcome, ${user.displayName}! Please provide your institution's details.` });
      } catch (error: any) {
           toast({ variant: "destructive", title: "Social Login Failed", description: error.message });
      } finally {
          setSocialLoading(null);
      }
  };

  const processStep2 = (data: Step2Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    nextStep();
  };

  const processStep3 = async (data: Step3Data) => {
    setIsLoading(true);
    const finalData = { ...formData, ...data, email: step1Form.getValues('email') };
    
    // If password was set in step 1, use it. Otherwise, use password from step 3.
    const finalPassword = formData.password || data.password;

    if (!finalPassword && !firebaseUser?.providerData.some(p => p.providerId !== 'password')) {
        step3Form.setError("password", { type: "manual", message: "Password is required for social sign-ups." });
        setIsLoading(false);
        return;
    }
    
    try {
        // Validation checks
        const allUsersQuery = query(collection(db, 'Schools'), where('Users.username', '==', finalData.adminUsername));
        const allUsersSnapshot = await getDocs(allUsersQuery);
        if (!allUsersSnapshot.empty) {
            step3Form.setError("adminUsername", { type: "manual", message: "This username is already taken. Please choose another." });
            setIsLoading(false);
            return;
        }

        const schoolNameQuery = query(collection(db, "Schools"), where("name", "==", finalData.schoolName));
        const schoolNameSnapshot = await getDocs(schoolNameQuery);
        if (!schoolNameSnapshot.empty) {
            setStep(2);
            step2Form.setError("schoolName", { type: "manual", message: "An institution with this name already exists." });
            setIsLoading(false);
            return;
        }
        
        // Generate Sequential School ID
        const schoolsCollection = collection(db, "Schools");
        const schoolsSnapshot = await getDocs(schoolsCollection);
        const schoolCount = schoolsSnapshot.size;
        const newSchoolNumber = schoolCount + 1;
        const schoolId = `School ${newSchoolNumber.toString().padStart(3, '0')}`;
        
        await initializeSchoolInFirestore({
            schoolId,
            schoolName: finalData.schoolName!,
            schoolType: finalData.schoolType!,
            schoolAddress: finalData.schoolAddress!,
            contactPhone: finalData.contactPhone!,
            website: finalData.website || "",
            tagline: finalData.tagline || "",
            adminName: finalData.adminName!,
            adminUsername: finalData.adminUsername!,
            adminEmail: finalData.email!,
            adminPassword: finalPassword,
        });

        setIsLoading(false);
        setIsFinished(true);
        toast({
            title: "Registration Successful!",
            description: "Your school account has been created. Please proceed to login.",
        });

    } catch (error: any) {
        toast({ variant: "destructive", title: "Registration Failed", description: error.message || "An unexpected error occurred." });
    } finally {
        setIsLoading(false);
    }
  };

  if (isFinished) {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="mx-auto max-w-lg w-full">
                <CardContent className="p-8">
                    <div className="text-center animate-in fade-in space-y-4">
                        <div className="flex justify-center">
                            <div className="bg-green-100 dark:bg-green-900/50 p-4 rounded-full">
                                <Check className="h-12 w-12 text-green-500"/>
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold">Registration Complete!</h2>
                        <p className="text-muted-foreground">Your school/institution account has been created. You can now log in to your dashboard.</p>
                        <Button className="w-full mt-4" asChild>
                            <Link href="/login">Go to Login</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background">
        <div className="absolute top-4 right-4">
            <ThemeToggleButton />
        </div>
        <div className="flex w-full max-w-4xl mx-auto bg-card rounded-xl shadow-2xl overflow-hidden flex-col md:flex-row">
            {/* Left Stepper */}
            <div className="md:w-1/3 bg-muted/50 p-6 md:p-8 border-b md:border-b-0 md:border-r">
                <Link href="/" className="flex items-center gap-2 mb-8 md:mb-10">
                    <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width="32" height="32" />
                    <h1 className="text-xl font-bold font-headline">SCAIAPP</h1>
                </Link>
                <div className="flex flex-row md:flex-col justify-center gap-x-8 md:gap-x-0 md:gap-y-8">
                    {STEPS.map((s, index) => (
                        <div key={s.number} className="flex md:items-center gap-4 relative">
                           {index < STEPS.length - 1 && (
                                <div className={cn(
                                    "absolute top-5 md:top-12 left-5 md:left-5 h-8 md:h-8 w-px md:w-px bg-border transition-colors",
                                    "md:block hidden", // Only show vertical line on md+ screens
                                    step > s.number && "bg-primary"
                                )}/>
                           )}
                           {index < STEPS.length - 1 && (
                                <div className={cn(
                                    "absolute top-5 left-12 w-8 h-px bg-border transition-colors",
                                    "md:hidden", // Only show horizontal line on smaller screens
                                    step > s.number && "bg-primary"
                                )}/>
                           )}
                            <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors z-10", 
                                step > s.number ? "bg-primary text-primary-foreground" :
                                step === s.number ? "border-2 border-primary text-primary bg-card" :
                                "bg-card border text-muted-foreground"
                            )}>
                                {step > s.number ? <Check className="h-5 w-5"/> : <s.icon className="h-5 w-5" />}
                            </div>
                            <div className="hidden md:block">
                                <p className="text-xs text-muted-foreground">Step {s.number}</p>
                                <p className="font-semibold">{s.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Form */}
            <div className="w-full md:w-2/3 p-6 md:p-8">
                <Card className="border-none shadow-none bg-transparent">
                    <CardHeader>
                        <CardTitle className="text-2xl">Create an Account</CardTitle>
                        <CardDescription>
                            {STEPS.find(s => s.number === step)?.title || "Complete your registration"}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {step === 1 && (
                            <Form {...step1Form}>
                                <form onSubmit={step1Form.handleSubmit(processStep1)} className="space-y-4">
                                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <Button type="button" variant="outline" onClick={() => handleSocialLogin('google')} disabled={!!socialLoading} className="transform hover:-translate-y-0.5">
                                            {socialLoading === 'google' ? <Loader2 className="animate-spin" /> : <div className="flex items-center gap-2"><GoogleIcon /><span>Google</span></div>}
                                        </Button>
                                         <Button type="button" variant="outline" onClick={() => handleSocialLogin('facebook')} disabled={!!socialLoading} className="transform hover:-translate-y-0.5">
                                            {socialLoading === 'facebook' ? <Loader2 className="animate-spin" /> : <div className="flex items-center gap-2"><FacebookIcon /><span>Facebook</span></div>}
                                        </Button>
                                         <Button type="button" variant="outline" onClick={() => handleSocialLogin('apple')} disabled={!!socialLoading} className="transform hover:-translate-y-0.5">
                                            {socialLoading === 'apple' ? <Loader2 className="animate-spin" /> : <div className="flex items-center gap-2"><AppleIcon /><span>Apple</span></div>}
                                        </Button>
                                    </div>
                                    <div className="relative py-2">
                                        <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                                        <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with</span></div>
                                    </div>
                                    <FormField control={step1Form.control} name="email" render={({ field }) => ( 
                                        <FormItem> 
                                            <FormLabel>Email</FormLabel> 
                                            <FormControl> 
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input type="email" placeholder="admin@example.com" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl> 
                                            <FormMessage /> 
                                        </FormItem> 
                                    )}/>
                                    <FormField control={step1Form.control} name="password" render={({ field }) => ( 
                                        <FormItem> 
                                            <FormLabel>Password</FormLabel> 
                                            <FormControl>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input type={showPassword ? "text" : "password"} placeholder="Create a strong password" {...field} className="pl-10 pr-10" />
                                                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground">
                                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                    </Button>
                                                </div>
                                            </FormControl> 
                                            <FormMessage /> 
                                        </FormItem> 
                                    )}/>
                                    <Button type="submit" className="w-full !mt-6" disabled={isLoading}>{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Processing...</> : <>Next Step <ArrowRight className="ml-2 h-4 w-4"/></>}</Button>
                                </form>
                            </Form>
                        )}
                        {step === 2 && (
                             <Form {...step2Form}>
                                <form onSubmit={step2Form.handleSubmit(processStep2)} className="space-y-4">
                                    <FormField control={step2Form.control} name="schoolName" render={({ field }) => ( 
                                        <FormItem> 
                                            <FormLabel>School/Institution Name</FormLabel> 
                                            <FormControl>
                                                <div className="relative">
                                                     <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                     <Input placeholder="e.g., Springfield Elementary" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl> 
                                            <FormMessage /> 
                                        </FormItem> 
                                    )}/>
                                    <FormField control={step2Form.control} name="schoolType" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Institution Type</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger><SelectValue placeholder="Select a type..." /></SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="k-12">K-12 School</SelectItem>
                                                    <SelectItem value="university">University</SelectItem>
                                                    <SelectItem value="college">College</SelectItem>
                                                    <SelectItem value="vocational">Vocational/Training</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={step2Form.control} name="schoolAddress" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Address</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                     <School className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                     <Input placeholder="123 Main Street, Anytown" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={step2Form.control} name="contactPhone" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact Phone</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                     <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                     <Input type="tel" placeholder="+1 (555) 123-4567" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={step2Form.control} name="website" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Website (Optional)</FormLabel>
                                            <FormControl>
                                                 <div className="relative">
                                                     <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                     <Input placeholder="https://www.example.com" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={step2Form.control} name="tagline" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tagline (Optional)</FormLabel>
                                            <FormControl>
                                                 <div className="relative">
                                                     <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                     <Input placeholder="e.g., Excellence in Education" {...field} className="pl-10" /> 
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <div className="flex flex-col sm:flex-row justify-between w-full gap-2 pt-4">
                                        <Button type="button" variant="outline" onClick={prevStep} className="w-full sm:w-auto"><ArrowLeft className="mr-2 h-4 w-4"/> Previous</Button>
                                        <Button type="submit" className="w-full sm:w-auto">Next Step <ArrowRight className="ml-2 h-4 w-4"/></Button>
                                    </div>
                                </form>
                             </Form>
                        )}
                         {step === 3 && (
                             <Form {...step3Form}>
                                <form onSubmit={step3Form.handleSubmit(processStep3)} className="space-y-4">
                                     <FormField control={step3Form.control} name="adminName" render={({ field }) => ( 
                                         <FormItem> 
                                             <FormLabel>Your Full Name</FormLabel> 
                                             <FormControl> 
                                                <div className="relative">
                                                    <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input placeholder="e.g., John Doe" {...field} className="pl-10" />
                                                </div>
                                             </FormControl> 
                                             <FormMessage /> 
                                         </FormItem> 
                                     )}/>
                                     <FormField control={step3Form.control} name="adminUsername" render={({ field }) => ( 
                                         <FormItem> 
                                             <FormLabel>Username</FormLabel> 
                                             <FormControl>
                                                <div className="relative">
                                                    <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input placeholder="Create a username" {...field} className="pl-10" />
                                                </div>
                                             </FormControl> 
                                             <FormMessage /> 
                                         </FormItem> 
                                     )}/>
                                     <FormField control={step3Form.control} name="password" render={({ field }) => ( 
                                         <FormItem> 
                                             <FormLabel>Password</FormLabel> 
                                             <FormControl>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input 
                                                        type={showPassword ? "text" : "password"} 
                                                        placeholder="Set a password" 
                                                        {...field} 
                                                        className="pl-10 pr-10" 
                                                        disabled={!!formData.password}
                                                    />
                                                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground" onClick={() => setShowPassword(prev => !prev)}>
                                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                    </Button>
                                                </div>
                                             </FormControl> 
                                             {formData.password && <p className="text-xs text-muted-foreground">You have already set a password in Step 1.</p>}
                                             <FormMessage /> 
                                         </FormItem> 
                                     )}/>
                                     <div className="flex flex-col sm:flex-row justify-between w-full gap-2 pt-4">
                                        <Button type="button" variant="outline" onClick={prevStep} className="w-full sm:w-auto"><ArrowLeft className="mr-2 h-4 w-4"/> Previous</Button>
                                        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Finishing...</> : <>Complete Registration <Check className="ml-2 h-4 w-4"/></>}</Button>
                                    </div>
                                </form>
                             </Form>
                        )}
                    </CardContent>
                    <CardFooter className="flex-col gap-2 pt-2 pb-0">
                         <div className="text-center text-sm">
                            Already have an account?{" "} <Link href="/login" className="underline">Sign in</Link>
                        </div>
                        <div className="text-center text-sm">
                            Having a problem?{" "} <Button variant="link" className="p-0 h-auto text-sm" onClick={handleHelpClick}>Use AI Assistant</Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    </div>
  );
}