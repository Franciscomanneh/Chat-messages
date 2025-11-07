import ChatInterface from '@/components/chat-interface';

export default function Home() {
  return (
    <main className="flex h-screen w-screen items-center justify-center bg-background">
      <div className="absolute top-0 h-32 w-full bg-accent" />
      <ChatInterface />
    </main>
  );
}
