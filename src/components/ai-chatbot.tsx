
"use client";

import { useState, useRef, useEffect, KeyboardEvent, DragEvent } from "react";
import { Bot, Loader, Send, User, Sparkles, Download, FileText, FileVideo, File, Pencil, Check, X, Copy, Info, CheckCircle2, XCircle, RefreshCw, ThumbsUp, ThumbsDown, Volume2, Maximize, Wand, Paperclip, Image as ImageIcon, Square, Menu, MessageSquare, Search, History, UserCircle, LogIn, XCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { aiChatbotAssistant, AIChatbotAssistantOutput } from "@/ai/flows/ai-chatbot-assistant";
import { textToSpeech } from "@/ai/flows/tts-flow";
import { improvePrompt } from "@/ai/flows/improve-prompt-flow";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useChatbotStore } from "@/hooks/use-chatbot-store";
import { useAuthStore } from "@/hooks/use-auth-store";
import { AiChatbotTrigger } from "./ai-chatbot-trigger";

interface Message {
  role: "user" | "assistant";
  content: string;
  responseType?: AIChatbotAssistantOutput['responseType'];
  fileDataUri?: string;
  fileName?: string;
  fileSize?: number;
}

const MAX_HISTORY_MESSAGES = 10;
const TEXTAREA_MAX_HEIGHT = 192; // Corresponds to max-h-48 in Tailwind

export default function AiChatbot() {
  const { isOpen, setOpen } = useChatbotStore();
  const { isLoggedIn, username, logout: authLogout } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);
  const [canvasContent, setCanvasContent] = useState("");
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);
  const [playingMessageIndex, setPlayingMessageIndex] = useState<number | null>(null);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const { toast } = useToast();
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollViewportRef.current) {
        setTimeout(() => {
            scrollViewportRef.current!.scrollTo({
                top: scrollViewportRef.current!.scrollHeight,
                behavior: 'smooth'
            });
        }, 100);
    }
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
        const textarea = textareaRef.current;
        textarea.style.height = 'auto'; // Reset height to recalculate
        const scrollHeight = textarea.scrollHeight;

        if (scrollHeight > TEXTAREA_MAX_HEIGHT) {
            textarea.style.height = `${TEXTAREA_MAX_HEIGHT}px`;
            textarea.style.overflowY = 'auto';
        } else {
            textarea.style.height = `${scrollHeight}px`;
            textarea.style.overflowY = 'hidden';
        }
    }
  }, [input]);

  const stopAudio = () => {
    if (audioPlayer) {
      audioPlayer.pause();
      audioPlayer.currentTime = 0;
      setAudioPlayer(null);
      setPlayingMessageIndex(null);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) {
      stopAudio();
      setIsMenuOpen(false);
    }
  }
  
  const callAiAssistant = async (query: string, history: {role: 'user' | 'assistant', content: string, fileDataUri?: string}[], fileDataUri?: string) => {
      stopAudio();
      setIsLoading(true);

      abortControllerRef.current = new AbortController();
      const signal = abortControllerRef.current.signal;

      try {
        const assistantResponse = await aiChatbotAssistant({ query, history, fileDataUri, signal });
        if (signal.aborted) {
          console.log("Request was aborted by the user.");
          setMessages(prev => prev.slice(0, -1)); // Remove the user message
          return;
        }

        const assistantMessage: Message = {
          role: "assistant",
          content: assistantResponse.answer,
          responseType: assistantResponse.responseType
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error: any) {
        if (error.name === 'AbortError') {
             console.log("Fetch aborted by user.");
             setMessages(prev => prev.slice(0, -1));
        } else {
            console.error("AI Assistant Error:", error);
            toast({
              variant: "destructive",
              title: "Uh oh! Something went wrong.",
              description: "There was a problem with the AI assistant. Please try again later.",
            });
            setMessages(prev => prev.slice(0, -1)); // Remove the user message on failure
        }
      } finally {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
  };

  const handleCancelGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
      toast({ description: "Generation stopped." });
    }
  };


  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };
  
  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  }

  const submitMessage = async (messageContent: string, file?: File | null) => {
    const formattedContent = messageContent.trim();
    if (!formattedContent && !file) return;

    let fileDataUri: string | undefined = undefined;
    if (file) {
        try {
            fileDataUri = await fileToDataUri(file);
        } catch (error) {
            console.error("Error converting file to data URI:", error);
            toast({
                variant: "destructive",
                title: "File Error",
                description: "Could not read the attached file. Please try again.",
            });
            return;
        }
    }

    const userMessage: Message = { 
        role: "user", 
        content: formattedContent,
        fileDataUri,
        fileName: file?.name,
        fileSize: file?.size,
    };
    const conversationHistory = messages.slice(-MAX_HISTORY_MESSAGES).map(({role, content, fileDataUri}) => ({role, content, fileDataUri}));
    
    setMessages(prev => [...prev, userMessage]);
    
    await callAiAssistant(formattedContent, conversationHistory, fileDataUri);
  };


  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitMessage(input, attachedFile);
    setInput("");
    setAttachedFile(null);
    setFilePreview(null);
  };

  const handleKeyDown = async (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        await submitMessage(input, attachedFile);
        setInput("");
        setAttachedFile(null);
        setFilePreview(null);
    }
  };

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditingText(messages[index].content);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingText("");
  };

  const handleSaveEdit = async () => {
    if (editingIndex === null) return;
    
    const formattedText = editingText.trim();
    if (!formattedText) return;

    const updatedMessages = [...messages];
    updatedMessages[editingIndex].content = formattedText;
    
    const messagesToProcess = updatedMessages.slice(0, editingIndex + 1);
    
    setMessages(messagesToProcess);
    setEditingIndex(null);
    setEditingText("");
    
    const conversationHistory = messagesToProcess.slice(0, -1).slice(-MAX_HISTORY_MESSAGES).map(({role, content, fileDataUri}) => ({role, content, fileDataUri}));
    const lastMessage = messagesToProcess[messagesToProcess.length - 1];
    
    await callAiAssistant(lastMessage.content, conversationHistory, lastMessage.fileDataUri);
  };

  const handleRegenerate = async (index: number) => {
    // Find the last user message before this AI response
    let lastUserMessageIndex = -1;
    for (let i = index - 1; i >= 0; i--) {
        if (messages[i].role === 'user') {
            lastUserMessageIndex = i;
            break;
        }
    }
    if (lastUserMessageIndex === -1) {
        toast({
            variant: "destructive",
            description: "Could not find a user prompt to regenerate.",
        });
        return;
    }
    
    const lastUserMessage = messages[lastUserMessageIndex];
    const history = messages.slice(0, lastUserMessageIndex).slice(-MAX_HISTORY_MESSAGES).map(({role, content, fileDataUri}) => ({role, content, fileDataUri}));

    // Remove the old AI response and start loading
    setMessages(prev => prev.slice(0, index));
    
    await callAiAssistant(lastUserMessage.content, history, lastUserMessage.fileDataUri);
  };
  
  const handleImproveAndResubmit = async (index: number) => {
    const originalMessage = messages[index];
    const originalPrompt = originalMessage.content;
    setIsLoading(true);
    let improvedPromptText = originalPrompt;
    try {
        const response = await improvePrompt({ prompt: originalPrompt });
        improvedPromptText = response.improvedPrompt;
    } catch (error) {
        console.error("Improve Prompt Error:", error);
        toast({
            variant: "destructive",
            title: "Could not improve prompt.",
            description: "There was an issue with the prompt improvement service. Resubmitting original prompt.",
        });
    }

    const updatedMessages = [...messages];
    updatedMessages[index].content = improvedPromptText;
    const messagesToProcess = updatedMessages.slice(0, index + 1);

    setMessages(messagesToProcess);
    
    const conversationHistory = messagesToProcess.slice(0, -1).slice(-MAX_HISTORY_MESSAGES).map(({role, content, fileDataUri}) => ({role, content, fileDataUri}));
    const lastMessage = messagesToProcess[messagesToProcess.length - 1];
    
    await callAiAssistant(lastMessage.content, conversationHistory, lastMessage.fileDataUri);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      description: "Copied to clipboard!",
    });
  };

  const handleFeedback = (feedback: 'good' | 'bad') => {
    toast({
      description: `Thank you for your ${feedback} feedback!`,
    });
  }

  const handleEditInCanvas = (content: string) => {
    setCanvasContent(content);
    setIsCanvasOpen(true);
  };
  
  const handleReadAloud = async (text: string, index: number) => {
    if (playingMessageIndex === index) {
      stopAudio();
      return;
    }

    stopAudio(); // Stop any currently playing audio
    setPlayingMessageIndex(index);

    try {
      const response = await textToSpeech({ text });
      const audio = new Audio(response.audioDataUri);
      setAudioPlayer(audio);
      audio.play();
      audio.onended = () => {
        setPlayingMessageIndex(null);
        setAudioPlayer(null);
      };
    } catch (error) {
      console.error("TTS Error:", error);
      toast({
        variant: "destructive",
        title: "Could not read aloud.",
        description: "The text-to-speech service failed.",
      });
      setPlayingMessageIndex(null);
    }
  };

  const handleImprovePrompt = async () => {
    if (!input.trim() || isImproving) return;
    setIsImproving(true);
    try {
      const response = await improvePrompt({ prompt: input });
      setInput(response.improvedPrompt);
    } catch (error) {
      console.error("Improve Prompt Error:", error);
      toast({
        variant: "destructive",
        title: "Could not improve prompt.",
        description: "There was an issue with the prompt improvement service.",
      });
    } finally {
      setIsImproving(false);
    }
  };

  const isDataUri = (content: string) => content.startsWith('data:');

  const formatResponse = (content: string) => {
    const parts = content.split(/(\*\*.*?\*\*)/g);
    return parts.map(part => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return `<strong>${part.slice(2, -2)}</strong>`;
        }
        return part;
    }).join('').split('\n\n').map(p => `<p>${p}</p>`).join('');
  };

  const handleFileSelect = (file: File | null) => {
    if (!file) return;
    setAttachedFile(file);
    if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => setFilePreview(e.target?.result as string);
        reader.readAsDataURL(file);
    } else {
        setFilePreview(null); // No preview for non-image files
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFileSelect(e.dataTransfer.files[0]);
        e.dataTransfer.clearData();
    }
  };
  
  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    if (e.clipboardData.files && e.clipboardData.files.length > 0) {
        e.preventDefault();
        handleFileSelect(e.clipboardData.files[0]);
    }
  };


  const removeAttachment = () => {
    setAttachedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (bytes === undefined) return '';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }


  const ResponseTypeIcon = ({ type }: { type: Message['responseType'] }) => {
    switch (type) {
      case 'solution':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'problem':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'info':
        return <Info className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const renderContent = (message: Message) => {
    if (isDataUri(message.content)) {
        const mimeType = message.content.substring(message.content.indexOf(':') + 1, message.content.indexOf(';'));

        if (mimeType.startsWith('image/')) {
            return <Image src={message.content} alt="Generated or downloaded image" width={256} height={256} className="rounded-md" />;
        }

        if (mimeType.startsWith('video/')) {
            return <video src={message.content} controls className="rounded-md max-w-full" />;
        }

        let fileDetails: { type: string; extension: string; icon: React.ReactNode; } | null = null;

        if (mimeType === 'application/pdf') {
            fileDetails = { type: "PDF Document", extension: "pdf", icon: <FileText className="h-8 w-8 text-primary" /> };
        } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            fileDetails = { type: "Word Document", extension: "docx", icon: <FileText className="h-8 w-8 text-primary" /> };
        } else if (mimeType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
            fileDetails = { type: "PowerPoint Presentation", extension: "pptx", icon: <FileVideo className="h-8 w-8 text-primary" /> };
        }

        if (!fileDetails) {
            const extension = mimeType.split('/')[1] || 'bin';
            fileDetails = { type: 'Downloaded File', extension, icon: <File className="h-8 w-8 text-primary" /> };
        }

        const fileName = `download-${Date.now()}.${fileDetails.extension}`;
        return (
            <Card className="bg-background/70 border-primary/50">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                  {fileDetails.icon}
                  <div className="flex-1">
                      <CardTitle className="text-base">File Ready</CardTitle>
                      <p className="text-sm text-muted-foreground">Your {fileDetails.type} is ready to download.</p>
                  </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                  <Button asChild className="w-full">
                      <a 
                          href={message.content} 
                          download={fileName}
                      >
                          <Download className="mr-2 h-4 w-4" />
                          Download .{fileDetails.extension}
                      </a>
                  </Button>
              </CardContent>
            </Card>
        );
    }

    return (
      <div className="flex items-start gap-2">
          {message.responseType && message.responseType !== 'default' && (
              <div className="mt-1">
                  <ResponseTypeIcon type={message.responseType} />
              </div>
          )}
          <div className="prose prose-sm prose-invert max-w-none prose-p:my-2" dangerouslySetInnerHTML={{ __html: formatResponse(message.content) }} />
      </div>
    );
  };
  
  const UserMessageContent = ({ message }: { message: Message }) => (
    <div className="flex flex-col gap-2">
      {message.fileDataUri && (
          <div className="flex items-center gap-2 p-2 rounded-md bg-primary/20">
            {message.fileDataUri.startsWith('data:image/') ? (
              <Image src={message.fileDataUri} alt={message.fileName || 'Uploaded image'} width={40} height={40} className="rounded-md object-cover" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <FileText className="h-6 w-6" />
              </div>
            )}
            <div className="flex-1 text-sm">
                <p className="font-medium truncate">{message.fileName}</p>
                <p className="text-xs text-primary-foreground/80">{formatFileSize(message.fileSize)}</p>
            </div>
          </div>
        )}
        {message.content && <p className="leading-relaxed break-words whitespace-pre-wrap">{message.content}</p>}
    </div>
  );

  const handleNewChat = () => {
    stopAudio();
    setMessages([]);
    setInput("");
    setAttachedFile(null);
    setFilePreview(null);
    setIsLoading(false);
    if(abortControllerRef.current) {
        abortControllerRef.current.abort();
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    authLogout();
    toast({ description: "You have been logged out." });
    setIsMenuOpen(false);
  };

  const WelcomeScreen = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
        <div className="flex items-center justify-center h-16 w-16 bg-primary/10 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">How can I help you today?</h2>
        <p className="text-muted-foreground mb-6">Ask me anything, or try one of these suggestions.</p>
        <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            <Button variant="outline" className="h-auto text-left flex flex-col items-start p-3" onClick={() => submitMessage("Explain the attendance module", null)}>
                <p className="font-semibold text-sm">Explain a feature</p>
                <p className="text-xs text-muted-foreground">"Tell me about attendance"</p>
            </Button>
            <Button variant="outline" className="h-auto text-left flex flex-col items-start p-3" onClick={() => submitMessage("Create an image of a futuristic school", null)}>
                <p className="font-semibold text-sm">Generate an image</p>
                <p className="text-xs text-muted-foreground">"Draw a futuristic school"</p>
            </Button>
            <Button variant="outline" className="h-auto text-left flex flex-col items-start p-3" onClick={() => submitMessage("How do I add a new user?", null)}>
                <p className="font-semibold text-sm">Help with a task</p>
                <p className="text-xs text-muted-foreground">"How to add a new user?"</p>
            </Button>
            <Button variant="outline" className="h-auto text-left flex flex-col items-start p-3" onClick={() => submitMessage("Who created SCAIAPP?", null)}>
                <p className="font-semibold text-sm">Ask about SCAIAPP</p>
                <p className="text-xs text-muted-foreground">"Who are the creators?"</p>
            </Button>
        </div>
    </div>
  );

  return (
    <>
      {!isOpen && <AiChatbotTrigger />}
      <Sheet open={isOpen} onOpenChange={handleOpenChange}>
        <SheetContent className="flex flex-col w-full sm:max-w-lg bg-card p-0 z-[101] overflow-hidden" side="right">
            <div className="relative h-full w-full">
                {/* Menu Sidebar */}
                <div
                    className={cn(
                        "absolute top-0 left-0 h-full w-full max-w-[80%] bg-background/95 backdrop-blur-sm z-30 transform transition-transform duration-300 ease-in-out",
                        isMenuOpen ? "translate-x-0" : "-translate-x-full"
                    )}
                >
                   <div className="flex h-full flex-col p-4">
                        <div className="flex items-center justify-between p-2 mb-4">
                            <h2 className="text-lg font-semibold">Menu</h2>
                            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                                <X className="h-5 w-5" />
                            </Button>
                        </div>
                        <div className="flex flex-col gap-2 flex-grow">
                             <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleNewChat}>
                                <MessageSquare className="h-4 w-4" />
                                <span>New Chat</span>
                            </Button>
                             <Button variant="ghost" className="w-full justify-start gap-2" disabled>
                                <Search className="h-4 w-4" />
                                <span>Search Chats</span>
                            </Button>
                             <div className="px-2 py-1 text-sm text-muted-foreground mt-4">Chat History</div>
                            <Button variant="ghost" className="w-full justify-start gap-2" disabled>
                                <History className="h-4 w-4" />
                                <span className="truncate">ESP-WROOM-32D connection</span>
                            </Button>
                             <Button variant="ghost" className="w-full justify-start gap-2" disabled>
                                 <History className="h-4 w-4" />
                                <span className="truncate">Login system features</span>
                            </Button>
                        </div>
                        <div className="flex flex-col gap-2 border-t pt-4">
                             {isLoggedIn ? (
                                <>
                                    <div className="flex items-center gap-3 px-2 py-1">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback><UserCircle className="h-5 w-5" /></AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{username}</span>
                                    </div>
                                    <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleLogout}>
                                        <LogIn className="h-4 w-4" />
                                        <span>Log Out</span>
                                    </Button>
                                </>
                            ) : (
                                <Button variant="ghost" className="w-full justify-start gap-2" disabled>
                                    <LogIn className="h-4 w-4" />
                                    <span>Login to see history</span>
                                </Button>
                            )}
                        </div>
                   </div>
                </div>
                {/* Main Content */}
                <div className="flex flex-col h-full">
                    <SheetHeader className="p-2 border-b">
                        <div className="flex justify-between items-center">
                            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(true)}>
                                <Menu className="h-5 w-5" />
                            </Button>

                            <SheetTitle className="flex items-center gap-2 text-center text-lg">
                                <Sparkles className="h-5 w-5 text-primary" />
                                <span>AI Assistant</span>
                            </SheetTitle>
                            
                            <div className="w-10"></div>
                        </div>
                    </SheetHeader>
                    <ScrollArea className="flex-grow my-0" viewportRef={scrollViewportRef}>
                         <div className="space-y-4 pt-4 pb-4 px-4 h-full">
                        {messages.length === 0 && !isLoading ? (
                            <WelcomeScreen/>
                        ) : (
                        messages.map((message, index) => (
                            <div
                                key={index}
                                className={`group/message flex items-start gap-3 text-sm w-full ${
                                    message.role === "user" ? "justify-end" : "justify-start"
                                }`}
                            >
                            {message.role === "assistant" && (
                                <Avatar className="h-8 w-8 border">
                                <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                                </Avatar>
                            )}

                            {editingIndex === index ? (
                                <div className="w-full space-y-2">
                                <Textarea 
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                    className="w-full"
                                    rows={Math.max(2, editingText.split('\n').length)}
                                />
                                <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="icon" onClick={handleCancelEdit}>
                                    <X className="h-4 w-4"/>
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={handleSaveEdit}>
                                    <Check className="h-4 w-4"/>
                                    </Button>
                                </div>
                                </div>
                            ) : (
                                <>
                                <div
                                    className={`flex flex-col gap-2 w-full ${
                                        message.role === 'user' ? 'items-end' : 'items-start'
                                    }`}
                                    >
                                    <div
                                        className={`rounded-lg px-3 py-2 max-w-[85%] break-words ${
                                        message.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted'
                                        }`}
                                    >
                                        {message.role === 'assistant' ? renderContent(message) : <UserMessageContent message={message} />}
                                    </div>
                                    {!isLoading && (
                                        <div className="hidden items-center gap-1 transition-opacity group-hover/message:flex">
                                        {message.role === 'user' ? (
                                            <>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleCopy(message.content)}>
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEdit(index)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleImproveAndResubmit(index)}>
                                                <Wand className="h-4 w-4" />
                                            </Button>
                                            </>
                                        ) : (
                                            <>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleCopy(message.content)}>
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleRegenerate(index)}>
                                                <RefreshCw className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleFeedback('good')}>
                                                <ThumbsUp className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleFeedback('bad')}>
                                                <ThumbsDown className="h-4 w-4" />
                                            </Button>
                                            {!isDataUri(message.content) && (
                                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleReadAloud(message.content, index)}>
                                                <Volume2 className={`h-4 w-4 ${playingMessageIndex === index ? 'text-primary' : ''}`} />
                                                </Button>
                                            )}
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEditInCanvas(message.content)}>
                                                <Maximize className="h-4 w-4" />
                                            </Button>
                                            </>
                                        )}
                                        </div>
                                    )}
                                    </div>
                                </>
                            )}


                            {message.role === "user" && (
                                <Avatar className="h-8 w-8 border">
                                    <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                                </Avatar>
                            )}
                            </div>
                        )))}
                        {isLoading && (
                            <div className="flex items-start gap-3">
                                <Avatar className="h-8 w-8 border">
                                <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                                </Avatar>
                                <div className="rounded-lg px-3 py-2 bg-muted flex items-center gap-2">
                                <Loader className="h-4 w-4 animate-spin" />
                                <p className="text-sm text-muted-foreground">Thinking...</p>
                                </div>
                            </div>
                        )}
                        </div>
                    </ScrollArea>
                    <div className="p-2 bg-card border-t">
                        <div 
                            className={cn("w-full", isDragging && 'outline-dashed outline-2 outline-offset-2 outline-primary rounded-md')}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                        {attachedFile && (
                            <div className="relative flex items-center gap-3 p-2 mb-2 rounded-md bg-muted border border-border">
                                <div className="flex-shrink-0">
                                    {filePreview ? (
                                    <Image src={filePreview} alt="File preview" width={40} height={40} className="rounded-md object-cover" />
                                    ) : (
                                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-background">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    )}
                                </div>
                                <div className="flex-1 text-sm overflow-hidden">
                                    <p className="font-medium truncate">{attachedFile.name}</p>
                                    <p className="text-xs text-muted-foreground">{formatFileSize(attachedFile.size)}</p>
                                </div>
                                <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={removeAttachment}>
                                    <XCircleIcon className="h-4 w-4" />
                                </Button>
                            </div>
                        )}

                        <form onSubmit={handleFormSubmit} className="relative flex w-full items-center">
                            <Textarea
                                ref={textareaRef}
                                id="message"
                                placeholder="Ask Anything"
                                value={input}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                onPaste={handlePaste}
                                disabled={isLoading || isImproving}
                                rows={1}
                                className="resize-none pr-32 pl-10"
                                spellCheck="true"
                            />
                            <div className="absolute left-2.5 top-1/2 -translate-y-1/2">
                                <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onClick={() => fileInputRef.current?.click()} disabled={isLoading || isImproving}>
                                    <Paperclip className="h-4 w-4" />
                                    <span className="sr-only">Attach file</span>
                                </Button>
                            </div>
                            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                                <Button type="button" size="icon" variant="ghost" className="h-8 w-8" disabled={isLoading || isImproving || !input.trim()} onClick={handleImprovePrompt}>
                                    {isImproving ? <Loader className="h-4 w-4 animate-spin" /> : <Wand className="h-4 w-4" />}
                                    <span className="sr-only">Improve Prompt</span>
                                </Button>
                                {isLoading ? (
                                    <Button type="button" size="icon" onClick={handleCancelGeneration} variant="destructive" className="h-8 w-8">
                                        <Square className="h-4 w-4" />
                                        <span className="sr-only">Stop Generation</span>
                                    </Button>
                                ) : (
                                    <Button type="submit" size="icon" disabled={isImproving || (!input.trim() && !attachedFile)} className="h-8 w-8">
                                        <Send className="h-4 w-4" />
                                        <span className="sr-only">Send</span>
                                    </Button>
                                )}
                            </div>
                        </form>
                        </div>
                    </div>
                </div>
             </div>
        </SheetContent>
      </Sheet>

       <Dialog open={isCanvasOpen} onOpenChange={setIsCanvasOpen}>
          <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                  <DialogTitle>Edit in Canvas</DialogTitle>
                  <DialogDescription>
                      View or edit the content in a larger space.
                  </DialogDescription>
              </DialogHeader>
              <Textarea
                  value={canvasContent}
                  onChange={(e) => setCanvasContent(e.target.value)}
                  className="min-h-[400px] text-base"
              />
              <DialogFooter>
                  <DialogClose asChild>
                      <Button type="button" variant="secondary">
                          Close
                      </Button>
                  </DialogClose>
              </DialogFooter>
          </DialogContent>
      </Dialog>
    </>
  );
}