"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { cn } from "cn";
import { asset } from "@/lib/asset";

const MEMBER_CARD_NAQSH = "/brand/team/member-card-naqsh.jpg";

export type TeamStripMember = {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  email: string;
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

          return (
            <a
              key={member.email}
              href={`mailto:${member.email}`}
              className="group relative flex h-full w-[min(42vw,220px)] shrink-0 flex-col overflow-hidden border-e border-white/10 bg-[#252628] last:border-e-0"
              onClick={(event) => {
                if (moved.current) {
                  event.preventDefault();
                }
              }}
            >
              <div className="relative z-10 flex flex-col items-center px-3 pt-5 text-center">
                <p className="text-[11px] tracking-wide text-white/70">
                  {memberTitle}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{memberName}</p>
              </div>
              <span
                aria-hidden
                className="relative mt-4 min-h-0 flex-1 overflow-hidden"
              >
                <Image
                  src={asset(MEMBER_CARD_NAQSH)}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                  draggable={false}
                />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
