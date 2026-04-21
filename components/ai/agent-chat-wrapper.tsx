"use client";

import dynamic from "next/dynamic";

const AgentChat = dynamic(() => import("./agent-chat"), {
  ssr: false,
  loading: () => (
    <div className="h-96 border border-matrix-dark shimmer" />
  ),
});

export default function AgentChatWrapper() {
  return <AgentChat />;
}
