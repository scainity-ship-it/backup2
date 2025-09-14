"use client";

import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChatbotStore } from "@/hooks/use-chatbot-store";

export function AiChatbotTrigger() {
  const { openChat } = useChatbotStore();

  return (
    <Button 
        onClick={openChat}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-full h-12 sm:h-14 shadow-lg bg-primary hover:bg-primary/90 px-4 gap-1 z-[101]">
        <Bot className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
        <span className="text-base sm:text-lg font-semibold text-primary-foreground hidden sm:inline">AI Assistant</span>
        <span className="text-base sm:text-lg font-semibold text-primary-foreground sm:hidden">AI</span>
        <span className="sr-only">Open AI Chatbot</span>
    </Button>
  );
}