
"use client";

import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader, CameraOff, Upload } from "lucide-react";

interface QrScannerProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onScanSuccess: (data: string) => void;
}

export function QrScanner({ isOpen, onOpenChange, onScanSuccess }: QrScannerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [scanError, setScanError] = useState<string | null>(null);
    const animationFrameId = useRef<number>();
    const { toast } = useToast();

    useEffect(() => {
        if (isOpen) {
            startCamera();
        } else {
            stopCamera();
        }

        return () => {
            stopCamera();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    const startCamera = async () => {
      setHasCameraPermission(null); // Reset state
      setScanError(null);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
        setHasCameraPermission(true);
        animationFrameId.current = requestAnimationFrame(tick);
      } catch (err) {
        console.error("Camera Error:", err);
        setHasCameraPermission(false);
        setScanError("Camera access denied. Please enable camera permissions in your browser settings.");
      }
    };
    
    const stopCamera = () => {
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
            animationFrameId.current = undefined;
        }
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    };

    const tick = () => {
      if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            const video = videoRef.current;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            
            if (ctx) {
                canvas.height = video.videoHeight;
                canvas.width = video.videoWidth;
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });
                
                if (code && code.data) {
                    onScanSuccess(code.data);
                    stopCamera();
                    return; // Stop ticking
                }
            }
        }
      }
      if (isOpen && animationFrameId.current) {
        animationFrameId.current = requestAnimationFrame(tick);
      }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const image = new Image();
            image.onload = () => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                canvas.width = image.width;
                canvas.height = image.height;
                ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });

                if (code && code.data) {
                    onScanSuccess(code.data);
                } else {
                    toast({
                        variant: "destructive",
                        title: "Scan Failed",
                        description: "No QR code found in the uploaded image. Please try another image.",
                    });
                }
            };
            image.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Scan QR Code</DialogTitle>
                    <DialogDescription>
                        Point your camera at a QR code or upload an image to log in.
                    </DialogDescription>
                </DialogHeader>

                <div className="relative aspect-square w-full bg-background rounded-md overflow-hidden flex items-center justify-center">
                    {hasCameraPermission === null && (
                         <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Loader className="h-8 w-8 animate-spin" />
                            <p>Starting camera...</p>
                        </div>
                    )}
                     {hasCameraPermission === false && (
                        <div className="flex flex-col items-center gap-2 text-destructive">
                            <CameraOff className="h-8 w-8" />
                            <p className="text-center max-w-xs">{scanError}</p>
                        </div>
                    )}
                    <video ref={videoRef} className={`w-full h-full object-cover ${hasCameraPermission ? 'block' : 'hidden'}`} autoPlay playsInline muted />
                    <canvas ref={canvasRef} className="hidden" />
                     {hasCameraPermission && (
                        <div className="absolute inset-0 border-8 border-white/50 rounded-lg" style={{ clipPath: 'polygon(evenodd, 0 0, 0 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0)' }}></div>
                    )}
                </div>
                
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                        Or
                        </span>
                    </div>
                </div>

                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                />
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload QR Code Image
                </Button>


                <DialogFooter className="mt-4">
                    <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}