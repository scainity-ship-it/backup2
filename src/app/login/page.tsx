
"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LoginForm, LoginFormData } from '@/components/login-form';
import { QrScanner } from '@/components/qr-scanner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { useChatbotStore } from '@/hooks/use-chatbot-store';
import { QrCode, Loader2, User, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggleButton } from '@/components/theme-toggle-button';


export default function LoginPage() {
  const { openChat } = useChatbotStore();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isProcessingQr, setIsProcessingQr] = useState(false);
  const { toast } = useToast();
  const [qrLoginData, setQrLoginData] = useState<Partial<LoginFormData> | null>(null);


  const handleHelpClick = () => {
    openChat();
  }

  const handleScanSuccess = async (data: string) => {
    setIsScannerOpen(false);
    setIsProcessingQr(true);
    
    try {
      let qrData;
      try {
        const decodedData = atob(data);
        qrData = JSON.parse(decodedData);
      } catch (e) {
        throw new Error("Invalid QR code. The code is not properly formatted.");
      }

      const { role, username, password } = qrData;

      if (!role || !username || !password) {
        throw new Error("Invalid QR code format. QR code must contain 'role', 'username', and 'password'.");
      }
      
      setQrLoginData({ role, username, password, rememberMe: true });
      
      toast({
        title: "Scan Successful",
        description: "Login details have been filled. Please click Login to continue.",
      });


    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      console.error("QR Scan Error:", error);
      toast({
        variant: "destructive",
        title: "QR Scan Failed",
        description: `Could not read the QR code. ${errorMessage}`,
      });
    } finally {
      setIsProcessingQr(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 overflow-hidden">
        <div className="absolute top-4 right-4">
            <ThemeToggleButton />
        </div>
      <Card className="w-full max-w-sm bg-card/80 backdrop-blur-lg shadow-2xl">
        <CardHeader className="text-center space-y-2 pt-4">
          <Link href="/" className="flex justify-center items-center gap-3 mb-1">
              <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="Main-logo" width="48" height="48" />
              <h1 className="text-4xl font-bold font-headline">SCAIAPP</h1>
          </Link>
          <CardTitle className="text-2xl !mt-2">Login</CardTitle>
          <CardDescription className="text-sm !mt-1">
            Scan your QR code or enter your credentials
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
             <Button variant="outline" onClick={() => setIsScannerOpen(true)} disabled={isProcessingQr}>
              {isProcessingQr ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <QrCode className="mr-2 h-4 w-4" />
              )}
              {isProcessingQr ? 'Processing...' : 'Scan QR Code'}
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

            <LoginForm initialData={qrLoginData} />
            
            <div className="mt-1 text-center text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/register-school" className="underline font-semibold">
                Register
              </Link>
            </div>
            <div className="text-center text-sm">
              Having trouble?{" "}
              <Button variant="link" className="p-0 h-auto text-sm" onClick={handleHelpClick}>
                Use AI Assistant
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <QrScanner 
        isOpen={isScannerOpen} 
        onOpenChange={setIsScannerOpen}
        onScanSuccess={handleScanSuccess}
      />
    </div>
  );
}