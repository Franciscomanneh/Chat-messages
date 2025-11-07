'use client';

import type { Chat } from './chat-list';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onClick: () => void;
}

export function ChatListItem({ chat, isActive, onClick }: ChatListItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-muted/50',
        isActive && 'bg-secondary/80'
      )}
    >
      <Avatar>
        <AvatarImage src={chat.avatar} alt={`${chat.name}'s avatar`} />
        <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center justify-between">
          <p className="truncate font-semibold">{chat.name}</p>
          <p className="text-xs text-muted-foreground">
            {chat.lastMessageTime}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p className="truncate text-sm text-muted-foreground">
            {chat.lastMessage}
          </p>
          {chat.unreadCount > 0 && (
            <Badge className="flex h-5 w-5 items-center justify-center rounded-full bg-primary p-0 text-xs text-primary-foreground">
              {chat.unreadCount}
            </Badge>
          )}
        </div>
      </div>
    </button>
  );
}
