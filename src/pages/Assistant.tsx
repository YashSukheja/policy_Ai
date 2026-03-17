import { useState } from "react";
import { Bot, Send, User } from "lucide-react";

interface Message {
  role: "user" | "ai";
  content: string;
}

const initialMessages: Message[] = [
  { role: "ai", content: "Hello! I'm PolicyAI, your AI-powered policy assistant. Ask me about government schemes, policies, or eligibility criteria. How can I help you today?" },
];

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await response.json();
      const aiReply: Message = {
        role: "ai",
        content: data.content,
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (error) {
      console.error("Error calling AI agent:", error);
      const errorMsg: Message = {
        role: "ai",
        content: "Sorry, I'm having trouble connecting to my brain right now. Please make sure the backend is running!",
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <h1 className="text-xl font-bold text-foreground mb-4">AI Policy Assistant</h1>
      <div className="flex-1 overflow-auto space-y-4 pr-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""} animate-fade-in`}>
            {m.role === "ai" && (
              <div className="p-2 rounded-lg gradient-primary h-fit"><Bot className="h-4 w-4 text-primary-foreground" /></div>
            )}
            <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
              {m.content.split("\n").map((line, j) => (
                <p key={j} className={j > 0 ? "mt-1" : ""}>{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>
              ))}
            </div>
            {m.role === "user" && (
              <div className="p-2 rounded-lg bg-primary/10 h-fit"><User className="h-4 w-4 text-primary" /></div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2 bg-card rounded-xl shadow-card p-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask about government policies..."
          className="flex-1 bg-transparent px-3 py-2 text-sm outline-none"
        />
        <button onClick={handleSend} className="p-2.5 rounded-lg gradient-primary text-primary-foreground hover:opacity-90 transition">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
