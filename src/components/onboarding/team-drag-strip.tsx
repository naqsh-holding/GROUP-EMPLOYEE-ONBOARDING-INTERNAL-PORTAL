"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { cn } from "cn";
import { asset } from "@/lib/asset";

export type TeamStripMember = {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  email: string;
  photo: string;
};

export function TeamDragStrip({
  isArabic,
  team,
}: {
  isArabic: boolean;
  team: readonly TeamStripMember[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  function beginDrag(clientX: number) {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    dragging.current = true;
    moved.current = false;
    setIsDragging(true);
    startX.current = clientX;
    startScroll.current = node.scrollLeft;
  }

  function moveDrag(clientX: number) {
    if (!dragging.current) {
      return;
    }

    const node = scrollerRef.current;
    if (!node) {
      return;
    }

    const delta = clientX - startX.current;
    if (Math.abs(delta) > 4) {
      moved.current = true;
    }
    node.scrollLeft = startScroll.current - delta;
  }

  function endDrag() {
    dragging.current = false;
    setIsDragging(false);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    beginDrag(event.clientX);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    moveDrag(event.clientX);
  }

  function onPointerUp(event: ReactPointerEvent<HTMLElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    endDrag();
  }

  return (
    <div className="company-team-reveal relative w-full">
      <div
        ref={scrollerRef}
        className={cn(
          "team-drag-scroller flex h-[min(58vh,420px)] touch-pan-y overflow-x-auto overflow-y-hidden",
          isDragging && "cursor-grabbing select-none",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {team.map((member) => {
          const memberName = isArabic ? member.nameAr : member.nameEn;
          const memberTitle = isArabic ? member.titleAr : member.titleEn;

          const darkAvatar =
            member.photo.includes("male-avatar") ||
            member.photo.includes("female-avatar");

          return (
            <a
              key={member.email}
              href={`mailto:${member.email}`}
              className={cn(
                "group relative block h-full w-[min(42vw,220px)] shrink-0 overflow-hidden border-e last:border-e-0",
                darkAvatar
                  ? "border-white/10 bg-black"
                  : "border-black/10 bg-[#f3f3f3]",
              )}
              onClick={(event) => {
                if (moved.current) {
                  event.preventDefault();
                }
              }}
            >
              <Image
                src={asset(member.photo)}
                alt={memberName}
                fill
                sizes="220px"
                className={cn(
                  "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                  darkAvatar
                    ? "object-center"
                    : "object-top grayscale contrast-110",
                )}
                draggable={false}
              />
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent",
                  darkAvatar ? "from-black/80" : "from-[#f3f3f3]",
                )}
              />
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t to-transparent",
                  darkAvatar ? "from-black" : "from-[#f3f3f3]",
                )}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center px-3 pt-5 text-center">
                <p
                  className={cn(
                    "text-[11px] tracking-wide",
                    darkAvatar
                      ? "text-white/70 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]"
                      : "text-neutral-500 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]",
                  )}
                >
                  {memberTitle}
                </p>
                <p
                  className={cn(
                    "mt-1 text-sm font-medium",
                    darkAvatar
                      ? "text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]"
                      : "text-neutral-800 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]",
                  )}
                >
                  {memberName}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
