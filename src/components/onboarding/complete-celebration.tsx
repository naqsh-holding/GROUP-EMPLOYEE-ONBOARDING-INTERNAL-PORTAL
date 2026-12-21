"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";

export function CompleteCelebration({
  ask,
  reply,
  isArabic,
  onReady,
}: {
  ask: string;
  reply: string;
  isArabic: boolean;
  onReady?: (ready: boolean) => void;
}) {
  const [showAsk, setShowAsk] = useState(false);
  const [showReply, setShowReply] = useState(false);

  useEffect(() => {
    onReady?.(false);
    setShowAsk(false);
    setShowReply(false);
    const first = window.setTimeout(() => setShowAsk(true), 280);
    const second = window.setTimeout(() => {
      setShowReply(true);
    }, 1400);
    const ready = window.setTimeout(() => onReady?.(true), 2100);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.clearTimeout(ready);
    };
  }, [onReady]);

  return (
    <section className="complete-chat mx-auto flex w-full max-w-lg flex-col items-center justify-center px-2">
      <div
        className="flex w-full max-w-md flex-col gap-4 rounded-[2rem] bg-black px-4 py-8 sm:px-6"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <ChatBubble
          visible={showAsk}
          side="incoming"
          avatarTone="warm"
        >
          {ask}
        </ChatBubble>
        <ChatBubble
          visible={showReply}
          side="outgoing"
          avatarTone="cool"
        >
          {reply}
        </ChatBubble>
      </div>
    </section>
  );
}

function ChatBubble({
  children,
  visible,
  side,
  avatarTone,
}: {
  children: React.ReactNode;
  visible: boolean;
  side: "incoming" | "outgoing";
  avatarTone: "warm" | "cool";
}) {
  const incoming = side === "incoming";

  return (
    <div
      className={cn(
        "flex items-end gap-2.5 transition-none",
        incoming ? "justify-start" : "justify-end",
        !visible && "pointer-events-none",
      )}
    >
      {incoming ? <Avatar tone={avatarTone} visible={visible} /> : null}
      <div
        className={cn(
          "complete-chat-bubble relative max-w-[78%] rounded-[1.35rem] px-4 py-3 text-[15px] leading-6 font-medium shadow-[0_8px_24px_rgba(0,0,0,0.08)]",
          incoming
            ? "origin-bottom-left rounded-es-md bg-[#d8f5c4] text-[#16351a]"
            : "origin-bottom-right rounded-ee-md bg-white text-[#16351a] ring-1 ring-black/5",
          visible ? "complete-chat-pop" : "opacity-0 scale-75",
        )}
      >
        <span
          className={cn(
            "absolute bottom-0 h-3 w-3",
            incoming
              ? "start-[-5px] bg-[#d8f5c4] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
              : "end-[-5px] bg-white [clip-path:polygon(0_0,0_100%,100%_100%)]",
          )}
        />
        {children}
      </div>
      {!incoming ? <Avatar tone={avatarTone} visible={visible} /> : null}
    </div>
  );
}

function Avatar({
  tone,
  visible,
}: {
  tone: "warm" | "cool";
  visible: boolean;
}) {
  return (
    <span
      className={cn(
        "size-10 shrink-0 rounded-full shadow-sm",
        tone === "warm"
          ? "bg-[linear-gradient(135deg,#f4a261,#e76f51,#e9c46a)]"
          : "bg-[linear-gradient(135deg,#2a9d8f,#264653,#e9c46a)]",
        visible ? "complete-chat-pop" : "opacity-0 scale-75",
      )}
      aria-hidden
    />
  );
}
