"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { ArrowUp, ArrowLeft } from "lucide-react";

export type Message = {
  id: string;
  role: "user" | "model";
  content: string;
};

export default function TextChat({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: data.text || "Sorry, I could not respond.",
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-background">
      <div className="absolute top-2 left-2 z-10 bg-background/50 backdrop-blur rounded-full">
        <Button variant="ghost" size="icon" onClick={onBack} title="Back to Options">
          <ArrowLeft className="size-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pt-12 space-y-4 pb-20">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
            Start typing a message...
          </div>
        ) : null}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex w-full ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex w-full justify-start">
            <div className="bg-muted text-foreground max-w-[80%] rounded-2xl px-4 py-2 text-sm italic">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t bg-card absolute bottom-0 w-full z-10">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1 rounded-full px-4"
          />
          <Button
            type="submit"
            disabled={isLoading || !input.trim()}
            size="icon"
            className="rounded-full shrink-0"
          >
            <ArrowUp className="size-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
