"use client";

import { useState } from "react";
import { chatMessages } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, BrainCircuit, User } from "lucide-react";

export default function ChatInterface() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    // Mocking an AI response after a slight delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I've analyzed that request against your current financial picture. Is there anything specific you want me to prioritize in the projection?",
        },
      ]);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto w-full">
      <div className="flex-1 overflow-y-auto mb-4 space-y-6 p-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <BrainCircuit className="w-4 h-4 text-primary" />
              </div>
            )}

            <Card
              className={`max-w-[80%] p-4 ${msg.role === "user" ? "bg-primary/5 border-primary/20 rounded-tr-sm" : "bg-muted/30 rounded-tl-sm glass-card"}`}
            >
              <p className="text-sm leading-relaxed text-foreground/90">
                {msg.content}
              </p>
            </Card>

            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 border border-border">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="relative mt-auto">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask Aura about your portfolio, FIRE target, or tax strategy..."
          className="w-full min-h-[60px] max-h-[160px] bg-card/60 backdrop-blur-md border border-border rounded-xl p-4 pr-16 focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none text-sm shadow-sm"
          rows={1}
        />
        <Button
          onClick={handleSend}
          size="icon"
          disabled={!input.trim()}
          className="absolute right-2 bottom-3 h-9 w-9 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
