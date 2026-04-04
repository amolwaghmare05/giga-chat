"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUp, ArrowDown, Bot, Eraser, Square } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { sendMessageAction } from "@/app/actions";
import { Icons } from "@/components/icons";
import { ChatMessage } from "@/components/chat-message";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Message } from "@/lib/types";

const chatFormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type ChatFormValues = z.infer<typeof chatFormSchema>;

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState<string>("");
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const shouldIgnoreResponseRef = useRef(false);
  const { toast } = useToast();
  const viewportRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatFormSchema),
    defaultValues: {
      message: "",
    },
  });

  // Auto-scroll to bottom when new messages arrive (only if user hasn't scrolled up)
  useEffect(() => {
    if (viewportRef.current && !isUserScrolling) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isPending, streamingMessage, isUserScrolling]);

  // Handle scroll detection to show/hide scroll button
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setShowScrollButton(!isNearBottom);
      setIsUserScrolling(!isNearBottom ? true : false);
    };

    viewport.addEventListener('scroll', handleScroll);
    return () => viewport.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBottom = () => {
    setIsUserScrolling(false);
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const onSubmit = (data: ChatFormValues) => {
    const userMessage: Message = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2),
      role: "user",
      content: data.message,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    form.reset();
    
    shouldIgnoreResponseRef.current = false;
    setIsGenerating(true);
    setStreamingMessage("");
    setIsUserScrolling(false); // Reset scroll state when new message is sent
    
    startTransition(async () => {
      const chatHistory = [...messages, userMessage].map(({id, ...rest}) => rest);

      try {
        const result = await sendMessageAction({
          message: data.message,
          chatHistory: chatHistory,
        });
        
        // Check if user clicked stop while we were waiting
        if (shouldIgnoreResponseRef.current) {
          setStreamingMessage("");
          return;
        }
        
        if ("error" in result) {
          toast({
            variant: "destructive",
            title: "Error",
            description: result.error,
          });
          setMessages(prev => prev.slice(0, -1));
          setStreamingMessage("");
        } else {
          // Simulate streaming effect
          const fullText = result.reply;
          const words = fullText.split(' ');
          
          for (let i = 0; i < words.length; i++) {
            if (shouldIgnoreResponseRef.current) {
              setStreamingMessage("");
              return;
            }
            
            const currentText = words.slice(0, i + 1).join(' ');
            setStreamingMessage(currentText + (i < words.length - 1 ? ' ' : ''));
            
            // Adjust speed: faster = lower delay, slower = higher delay
            await new Promise(resolve => setTimeout(resolve, 30));
          }
          
          // Add the complete message
          const aiMessage: Message = {
            id: Date.now().toString(36) + Math.random().toString(36).substring(2),
            role: "assistant",
            content: fullText,
          };
          setMessages((prev) => [...prev, aiMessage]);
          setStreamingMessage("");
        }
      } catch (error: any) {
        if (!shouldIgnoreResponseRef.current && error.name !== 'AbortError') {
          toast({
            variant: "destructive",
            title: "Error",
            description: "An unexpected error occurred.",
          });
          setMessages(prev => prev.slice(0, -1));
        }
        setStreamingMessage("");
      } finally {
        setIsGenerating(false);
      }
    });
  };

  const handleStop = () => {
    shouldIgnoreResponseRef.current = true;
    setIsGenerating(false);
    setStreamingMessage("");
    
    // Remove the last user message since we're stopping
    setMessages(prev => prev.slice(0, -1));
  };

  const handleNewChat = () => {
    if (isGenerating) {
      shouldIgnoreResponseRef.current = true;
      setIsGenerating(false);
      setStreamingMessage("");
    }
    setMessages([]);
  };

  return (
    <div className="flex h-full items-center justify-center p-4 lg:p-6">
      <Card className="w-full max-w-3xl h-full flex flex-col shadow-xl rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div className="flex items-center gap-3">
            <Icons.logo className="h-7 w-7 text-accent" />
            <CardTitle className="text-2xl font-headline">Giga Chat</CardTitle>
          </div>
          <Button onClick={handleNewChat} variant="ghost" size="sm">
            <Eraser className="mr-2 h-4 w-4" />
            New Chat
          </Button>
        </CardHeader>

        <CardContent className="flex-1 overflow-hidden p-0 relative">
          <ScrollArea className="h-full" viewportRef={viewportRef}>
            <div className="p-6 space-y-2">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[calc(100vh-250px)] text-center text-muted-foreground p-8">
                    <div className="bg-card p-8 rounded-full border shadow-sm">
                      <Bot size={48} className="text-accent" />
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold">How can I help you today?</h2>
                    <p className="mt-2">Start a conversation by typing your message below.</p>
                </div>
              ) : (
                messages.map((message) => (
                  <ChatMessage key={message.id} {...message} />
                ))
              )}
              {streamingMessage && (
                <ChatMessage role="assistant" content={streamingMessage} isStreaming={true} />
              )}
              {isPending && !streamingMessage && (
                <ChatMessage role="assistant" content="" isLoading={true} />
              )}
            </div>
          </ScrollArea>
          
          {/* Scroll to Bottom Button */}
          {showScrollButton && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
              <Button
                onClick={scrollToBottom}
                size="icon"
                variant="secondary"
                className="rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                <ArrowDown className="h-4 w-4" />
                <span className="sr-only">Scroll to bottom</span>
              </Button>
            </div>
          )}
        </CardContent>

        <CardFooter className="border-t p-4">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full items-start gap-2"
            >
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Textarea
                        placeholder="Say something friendly..."
                        className="resize-none"
                        rows={1}
                        disabled={isGenerating}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            if(form.getValues("message").trim() && !isGenerating) {
                                form.handleSubmit(onSubmit)();
                            }
                          }
                        }}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {isGenerating ? (
                <Button 
                  type="button" 
                  size="icon" 
                  onClick={handleStop}
                  className="shrink-0"
                >
                  <Square className="h-4 w-4 fill-current" />
                  <span className="sr-only">Stop</span>
                </Button>
              ) : (
                <Button 
                  type="submit" 
                  size="icon" 
                  disabled={!form.formState.isValid}
                  className="shrink-0"
                >
                  <ArrowUp className="h-5 w-5" />
                  <span className="sr-only">Send</span>
                </Button>
              )}
            </form>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
