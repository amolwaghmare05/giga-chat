"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  isLoading?: boolean;
}

export function ChatMessage({ role, content, isLoading }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 my-4 animate-in fade-in",
        role === "user" && "justify-end"
      )}
    >
      {role === "assistant" && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          "max-w-[75%] rounded-lg p-3 text-sm shadow-sm",
          role === "user"
            ? "bg-primary text-primary-foreground"
            : "bg-card text-card-foreground"
        )}
      >
        {isLoading ? (
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-current" />
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-current"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-current"
              style={{ animationDelay: "300ms" }}
            />
          </div>
        ) : (
          content.split('\n').map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))
        )}
      </div>

      {role === "user" && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback className="bg-secondary text-secondary-foreground">
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
