"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "echo";
  content: string;
  timestamp: number;
}

const INITIAL_MESSAGE: Message = {
  role: "echo",
  content: "ECHO-1 ONLINE. Neural pathways initialized. How can I assist?",
  timestamp: Date.now(),
};

export default function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [typingContent, setTypingContent] = useState("");
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typingContent]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || thinking) return;
    setInput("");

    const userMsg: Message = { role: "user", content: text, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setThinking(true);
    setTypingContent("");

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role === "echo" ? "assistant" : "user",
        content: m.content,
      }));

      const res = await fetch("/api/demo-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const json = await res.json();
      const reply = json.reply as string;

      setThinking(false);

      let i = 0;
      const speed = 18;
      const type = () => {
        if (i <= reply.length) {
          setTypingContent(reply.slice(0, i));
          i++;
          setTimeout(type, speed + Math.random() * 10);
        } else {
          setMessages((prev) => [
            ...prev,
            { role: "echo", content: reply, timestamp: Date.now() },
          ]);
          setTypingContent("");
        }
      };
      type();
    } catch {
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "echo",
          content: "ERROR: Neural pathway disrupted. Connection timeout. Attempting reconnect...",
          timestamp: Date.now(),
        },
      ]);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="border border-matrix-dark bg-black font-mono flex flex-col"
      style={{
        height: "480px",
        boxShadow: "0 0 30px rgba(0,255,65,0.1)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-matrix-dark">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-matrix-green pulse-green" />
          <span className="text-matrix-green text-sm font-mono font-bold">ECHO-1</span>
          <span className="text-matrix-dim text-xs">NEXUS GENERAL AGENT v1.4.2</span>
        </div>
        <div className="text-matrix-muted text-xs">NEURAL PATHWAYS: ACTIVE</div>
      </div>

      {/* Messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="leading-6"
            >
              {msg.role === "user" ? (
                <div>
                  <span className="text-white-tinted text-xs">{">"} USER: </span>
                  <span className="text-white-tinted text-sm">{msg.content}</span>
                </div>
              ) : (
                <div>
                  <span className="text-matrix-mid text-xs">{">"} ECHO-1: </span>
                  <span className="text-matrix-mid text-sm whitespace-pre-wrap">{msg.content}</span>
                </div>
              )}
            </motion.div>
          ))}

          {thinking && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-matrix-dim text-xs"
            >
              {">"} ECHO-1: <span className="blink">█</span>
            </motion.div>
          )}

          {typingContent && (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="leading-6"
            >
              <span className="text-matrix-mid text-xs">{">"} ECHO-1: </span>
              <span className="text-matrix-mid text-sm whitespace-pre-wrap">{typingContent}</span>
              <span className="blink">█</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="border-t border-matrix-dark px-4 py-3 flex items-center gap-3">
        <span className="text-matrix-green text-sm flex-shrink-0">{">_"}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder="Send a message to ECHO-1..."
          className="flex-1 bg-transparent text-matrix-green font-mono text-sm focus:outline-none placeholder-matrix-muted"
          disabled={thinking || !!typingContent}
          autoComplete="off"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || thinking || !!typingContent}
          className="text-xs font-mono text-matrix-dim hover:text-matrix-green transition-colors disabled:opacity-30"
        >
          SEND
        </button>
      </div>
    </div>
  );
}
