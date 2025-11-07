'use client';

import { useState } from 'react';
import ChatInterface from '@/components/chat-interface';
import { ChatList, type Chat } from '@/components/chat-list';
import { cn } from '@/lib/utils';
import { NewChatDialog } from '@/components/new-chat-dialog';

const initialChats: Chat[] = [
  {
    id: '1',
    name: 'Chatterbox Bot',
    avatar: 'https://picsum.photos/seed/1/200/200',
    lastMessage: 'This is a simulated reply.',
    lastMessageTime: '10:42 AM',
    unreadCount: 0,
  },
  {
    id: '2',
    name: 'Support Team',
    avatar: 'https://picsum.photos/seed/2/200/200',
    lastMessage: 'How can we help you today?',
    lastMessageTime: '9:15 AM',
    unreadCount: 2,
  },
  {
    id: '3',
    name: 'Design Updates',
    avatar: 'https://picsum.photos/seed/3/200/200',
    lastMessage: 'Here is the new wireframe.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
  },
];

export default function Home() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeChat, setActiveChat] = useState<Chat | undefined>(chats[0]);

  const handleAddChat = (name: string) => {
    const newChat: Chat = {
      id: Date.now().toString(),
      name,
      avatar: `https://picsum.photos/seed/${Date.now()}/200/200`,
      lastMessage: 'New chat created',
      lastMessageTime: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      unreadCount: 0,
    };
    setChats((prevChats) => [newChat, ...prevChats]);
    setActiveChat(newChat);
  };

  return (
    <main className="flex h-screen w-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="h-full w-full max-w-7xl flex-1 md:m-4">
        <div className="relative h-full w-full overflow-hidden rounded-lg border bg-card shadow-lg">
          <div className="absolute top-0 h-32 w-full bg-accent dark:bg-zinc-800" />
          <div className="flex h-full">
            <div
              className={cn(
                'z-10 h-full w-full flex-shrink-0 border-r bg-transparent transition-all duration-300 md:w-96',
                activeChat && 'hidden md:flex'
              )}
            >
              <ChatList
                chats={chats}
                activeChat={activeChat}
                onChatClick={setActiveChat}
                onAddChat={handleAddChat}
              />
            </div>
            <div
              className={cn(
                'z-0 h-full w-full flex-1 bg-transparent',
                !activeChat && 'hidden md:flex'
              )}
            >
              {activeChat ? (
                <ChatInterface
                  chat={activeChat}
                  onBack={() => setActiveChat(undefined)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted/30">
                  Select a chat to start messaging
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
