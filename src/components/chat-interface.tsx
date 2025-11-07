'use client';

import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Send, Trash2 } from 'lucide-react';

import type { Chat } from '@/components/chat-list';
import { MessageBubble, type Message } from '@/components/message-bubble';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface ChatInterfaceProps {
  chat: Chat;
  onBack: () => void;
}

export default function ChatInterface({ chat, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const localStorageKey = `chatterbox-messages-${chat.id}`;

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(localStorageKey);
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to parse messages from localStorage', error);
      setMessages([]);
    }
  }, [chat.id, localStorageKey]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(localStorageKey, JSON.stringify(messages));
    } else {
      localStorage.removeItem(localStorageKey);
    }
  }, [messages, localStorageKey]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: 'This is a simulated reply. Thanks for your message!',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <Card className="flex h-full w-full flex-col rounded-none border-0 bg-transparent shadow-none">
      <CardHeader className="z-10 flex flex-row items-center justify-between border-b bg-secondary/50 p-3">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 md:hidden"
            onClick={onBack}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar>
            <AvatarImage src={chat.avatar} alt={chat.name} />
            <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <p className="font-semibold text-foreground/90">{chat.name}</p>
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
        className="flex-1 space-y-2 overflow-y-auto bg-muted/30 p-4"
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
      <CardFooter className="border-t bg-secondary/50 p-2">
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
          <Button
            type="submit"
            size="icon"
            aria-label="Send message"
            className="h-10 w-10 rounded-full bg-accent"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
