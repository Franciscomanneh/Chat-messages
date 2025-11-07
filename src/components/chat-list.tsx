'use client';

import { Search, UserPlus } from 'lucide-react';
import { ChatListItem } from './chat-list-item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { NewChatDialog } from './new-chat-dialog';
import { useState } from 'react';

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

interface ChatListProps {
  chats: Chat[];
  activeChat?: Chat;
  onChatClick: (chat: Chat) => void;
  onAddChat: (name: string) => void;
}

export function ChatList({
  chats,
  activeChat,
  onChatClick,
  onAddChat,
}: ChatListProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAddChat = (name: string) => {
    onAddChat(name);
    setDialogOpen(false);
  };

  return (
    <div className="flex h-full flex-col bg-card">
      <header className="z-10 flex items-center justify-between border-b bg-secondary/50 p-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage
              src="https://picsum.photos/seed/me/200/200"
              alt="My Avatar"
            />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-semibold">Chats</h2>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <UserPlus className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <NewChatDialog onAddChat={handleAddChat} />
        </Dialog>
      </header>
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search chats..." className="pl-9" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={activeChat?.id === chat.id}
            onClick={() => onChatClick(chat)}
          />
        ))}
      </div>
    </div>
  );
}
