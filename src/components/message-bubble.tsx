"use client";

import { format } from "date-fns";
import { cn } from "@/lib/utils";

export interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === "user";

  return (
    <div
      className={cn(
        "flex w-full animate-in fade-in-20 slide-in-from-bottom-4 duration-500",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-xs md:max-w-md rounded-2xl p-3 shadow-sm",
          isUser
            ? "rounded-br-none bg-primary text-primary-foreground"
            : "rounded-bl-none bg-card border"
        )}
      >
        <p className="text-sm break-words">{message.text}</p>
        <p
          className={cn(
            "mt-1 text-right text-xs",
            isUser ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {format(new Date(message.timestamp), "p")}
        </p>
      </div>
    </div>
  );
}
