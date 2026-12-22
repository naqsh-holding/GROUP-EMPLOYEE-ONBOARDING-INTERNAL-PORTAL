"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "cn";

type ChatPhase = "hidden" | "typing" | "sent";

export function CompleteCelebration({
  joined,
  ask,
  reply,
  welcome,
  typingLabel,
  isArabic,
  onReady,
}: {
  joined: string;
  ask: string;
  reply: string;
  welcome: string;
  typingLabel: string;
  isArabic: boolean;
  onReady?: (ready: boolean) => void;
}) {
  const [showJoin, setShowJoin] = useState(false);
  const [askPhase, setAskPhase] = useState<ChatPhase>("hidden");
  const [replyPhase, setReplyPhase] = useState<ChatPhase>("hidden");
  const [welcomePhase, setWelcomePhase] = useState<ChatPhase>("hidden");

  useEffect(() => {
    onReady?.(false);
    setShowJoin(false);
    setAskPhase("hidden");
    setReplyPhase("hidden");
    setWelcomePhase("hidden");

    const timers = [
      window.setTimeout(() => setShowJoin(true), 280),
      window.setTimeout(() => setAskPhase("typing"), 1180),
      window.setTimeout(() => setAskPhase("sent"), 2280),
      window.setTimeout(() => setReplyPhase("typing"), 3180),
      window.setTimeout(() => setReplyPhase("sent"), 4280),
      window.setTimeout(() => setWelcomePhase("typing"), 5180),
      window.setTimeout(() => setWelcomePhase("sent"), 6480),
      window.setTimeout(() => onReady?.(true), 7260),
    ];

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onReady]);

  const opened =
    showJoin ||
    askPhase !== "hidden" ||
    replyPhase !== "hidden" ||
    welcomePhase !== "hidden";

  return (
    <section className="complete-chat mx-auto flex w-full max-w-lg flex-col items-center justify-center px-2">
      <div
        className={cn(
          "complete-chat-box flex w-full max-w-md flex-col rounded-[2rem] bg-black px-4 sm:px-6",
          opened ? "py-8" : "py-5",
        )}
        dir={isArabic ? "rtl" : "ltr"}
      >
        <ChatSlot visible={showJoin}>
          <p className="mx-auto w-fit max-w-[90%] rounded-full bg-white/10 px-3.5 py-1.5 text-center text-[12px] leading-5 font-medium text-white/75">
            {joined}
          </p>
        </ChatSlot>
        <ChatTurn
          phase={askPhase}
          side="incoming"
          avatarTone="warm"
          typingLabel={typingLabel}
        >
          {ask}
        </ChatTurn>
        <ChatTurn
          phase={replyPhase}
          side="outgoing"
          avatarTone="cool"
          typingLabel={typingLabel}
        >
          {reply}
        </ChatTurn>
        <ChatTurn
          phase={welcomePhase}
          side="incoming"
          avatarTone="warm"
          typingLabel={typingLabel}
        >
          {welcome}
        </ChatTurn>
      </div>
    </section>
  );
}

function ChatTurn({
  phase,
  side,
  avatarTone,
  typingLabel,
  children,
}: {
  phase: ChatPhase;
  side: "incoming" | "outgoing";
  avatarTone: "warm" | "cool";
  typingLabel: string;
  children: React.ReactNode;
}) {
  const incoming = side === "incoming";
  const sent = phase === "sent";

  return (
    <ChatSlot visible={phase !== "hidden"} spaced>
      <div
        className={cn(
          "flex items-end gap-2.5",
          incoming ? "justify-start" : "justify-end",
        )}
      >
        {incoming ? <Avatar tone={avatarTone} /> : null}
        <div
          className={cn(
            "complete-chat-bubble relative max-w-[78%] rounded-[1.35rem] px-4 py-3 text-[15px] leading-6 font-medium shadow-[0_8px_24px_rgba(0,0,0,0.08)]",
            incoming
              ? "rounded-es-md bg-[#d8f5c4] text-[#16351a]"
              : "rounded-ee-md bg-white text-[#16351a] ring-1 ring-black/5",
          )}
          aria-label={sent ? undefined : typingLabel}
        >
          <span
            className={cn(
              "absolute bottom-0 h-3 w-3",
              incoming
                ? "start-[-5px] bg-[#d8f5c4] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
                : "end-[-5px] bg-white [clip-path:polygon(0_0,0_100%,100%_100%)]",
            )}
          />
          <span className={cn(!sent && "invisible")}>{children}</span>
          {sent ? null : (
            <span
              className="absolute inset-0 flex items-center justify-center gap-1"
              aria-hidden
            >
              <span
                className={cn(
                  "complete-chat-dot size-1.5 rounded-full",
                  incoming ? "bg-[#16351a]/55" : "bg-[#16351a]/45",
                )}
              />
              <span
                className={cn(
                  "complete-chat-dot size-1.5 rounded-full",
                  incoming ? "bg-[#16351a]/55" : "bg-[#16351a]/45",
                )}
              />
              <span
                className={cn(
                  "complete-chat-dot size-1.5 rounded-full",
                  incoming ? "bg-[#16351a]/55" : "bg-[#16351a]/45",
                )}
              />
            </span>
          )}
        </div>
        {!incoming ? <Avatar tone={avatarTone} /> : null}
      </div>
    </ChatSlot>
  );
}

function ChatSlot({
  visible,
  spaced = false,
  children,
}: {
  visible: boolean;
  spaced?: boolean;
  children: React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!visible) {
      setRevealed(false);
      setHeight(undefined);
      return;
    }

    const timer = window.setTimeout(() => setRevealed(true), 920);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useLayoutEffect(() => {
    if (!visible) {
      return;
    }

    const node = contentRef.current;
    if (!node) {
      return;
    }

    const update = () => setHeight(node.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      className={cn(
        "complete-chat-slot",
        visible && "is-open",
        spaced && "is-spaced",
      )}
      aria-hidden={!visible}
    >
      <div
        className={cn(
          "complete-chat-slot-inner",
          revealed && "is-revealed",
        )}
        style={revealed && height ? { height } : undefined}
      >
        <div ref={contentRef}>{children}</div>
      </div>
    </div>
  );
}

function Avatar({ tone }: { tone: "warm" | "cool" }) {
  return (
    <span
      className={cn(
        "size-10 shrink-0 rounded-full shadow-sm",
        tone === "warm"
          ? "bg-[linear-gradient(135deg,#f4a261,#e76f51,#e9c46a)]"
          : "bg-[linear-gradient(135deg,#2a9d8f,#264653,#e9c46a)]",
      )}
      aria-hidden
    />
  );
}
