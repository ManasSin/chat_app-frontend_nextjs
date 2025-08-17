import { Chat } from "@/components/Chat";

export default function Home() {
  return (
    <main className="h-screen">
      <Chat sessionId="demo-session-123" />
    </main>
  );
}
