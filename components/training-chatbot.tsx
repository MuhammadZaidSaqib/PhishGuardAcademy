"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Loader2, Brain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PreparationContent } from "@/lib/preparation-fallback";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface TrainingChatbotProps {
  level: number;
  preparation: PreparationContent;
  onStartQuiz: (chatSummary: string) => void;
  quizLoading?: boolean;
}

export function TrainingChatbot({
  level,
  preparation,
  onStartQuiz,
  quizLoading,
}: TrainingChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Welcome to your Level ${level} discussion! I've reviewed "${preparation.title}". What would you like to explore first? You can ask about red flags, real scenarios, or how to respond safely.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          level,
          preparation: {
            title: preparation.title,
            summary: preparation.summary,
            focusTopics: preparation.focusTopics,
          },
          history: messages,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chat failed");

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      toast.error("Could not reach AI coach. Check your API key.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting. You can still take the quiz — it will use your level and preparation topics.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const buildChatSummary = () => {
    return messages
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .slice(-5)
      .join(" | ");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card max-w-3xl mx-auto flex flex-col h-[600px] cyber-border-glow"
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-cyber-blue/20 flex items-center justify-center">
            <Bot className="h-5 w-5 brand-highlight" />
          </div>
          <div>
            <p className="font-semibold text-sm">PhishGuard AI Coach</p>
            <p className="text-xs text-muted-foreground">Level {level} discussion</p>
          </div>
        </div>
        <Button
          variant="cyber"
          size="sm"
          disabled={quizLoading || messages.length < 2}
          onClick={() => onStartQuiz(buildChatSummary())}
        >
          {quizLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Brain className="h-4 w-4 mr-1" />
              Generate Quiz
              <ArrowRight className="h-4 w-4 ml-1" />
            </>
          )}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "user" ? "bg-cyber-purple/20" : "bg-cyber-blue/20"
              }`}
            >
              {msg.role === "user" ? (
                <User className="h-4 w-4 text-cyber-purple" />
              ) : (
                <Bot className="h-4 w-4 brand-highlight" />
              )}
            </div>
            <div
              className={`max-w-[85%] p-3 rounded-xl text-sm ${
                msg.role === "user"
                  ? "bg-accent border border-border dark:bg-cyber-purple/10 dark:border-cyber-purple/20"
                  : "bg-muted border border-border dark:bg-muted/50"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-cyber-blue/20 flex items-center justify-center">
              <Loader2 className="h-4 w-4 animate-spin brand-highlight" />
            </div>
            <p className="text-sm text-muted-foreground">Thinking...</p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-border flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask about phishing scenarios, red flags..."
          className="flex-1 h-10 px-4 rounded-lg bg-background border border-input text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <Button variant="cyber" size="icon" onClick={sendMessage} disabled={loading}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
