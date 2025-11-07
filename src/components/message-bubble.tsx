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
          "max-w-md rounded-lg p-2 px-3 shadow-sm relative",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-card"
        )}
      >
        <p className="text-sm break-words pr-12">{message.text}</p>
        <p
          className={cn(
            "text-right text-[10px] absolute bottom-1 right-2",
            isUser ? "text-primary-foreground/60" : "text-muted-foreground"
          )}
        >
          {format(new Date(message.timestamp), "p")}
        </p>
      </div>
    </div>
  );
}
