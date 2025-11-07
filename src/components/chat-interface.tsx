"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { Send, Trash2, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Message } from "./message-bubble";
import { MessageBubble } from "./message-bubble";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem("chatterbox-messages");
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error("Failed to parse messages from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chatterbox-messages", JSON.stringify(messages));
    } else {
      localStorage.removeItem("chatterbox-messages");
    }
  }, [messages]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: "This is a simulated reply. Thanks for your message!",
        sender: "bot",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <Card className="w-full max-w-4xl h-[95vh] max-h-[1200px] flex flex-col shadow-2xl z-10 mx-4 my-2 rounded-none sm:rounded-lg">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-secondary/50 p-3">
        <div className="flex items-center gap-3">
            <Avatar>
                <AvatarImage src="https://picsum.photos/seed/-1/200/200" alt="Bot Avatar" data-ai-hint="logo" />
                <AvatarFallback>
                    <User />
                </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <p className="font-semibold text-foreground/90">
                Chatterbox Bot
                </p>
                <p className="text-xs text-muted-foreground">online</p>
            </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClearChat}
          aria-label="Clear chat"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-2 bg-muted/30"
      >
        {messages.length > 0 ? (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Type a message to start chatting!
          </div>
        )}
      </CardContent>
      <CardFooter className="p-2 border-t bg-secondary/50">
        <form
          onSubmit={handleSendMessage}
          className="flex w-full items-center space-x-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message"
            className="flex-1 rounded-full"
            autoComplete="off"
            aria-label="Chat message input"
          />
          <Button type="submit" size="icon" aria-label="Send message" className="rounded-full bg-accent h-10 w-10">
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
