"use client";

import { DirectionProvider } from "@/components/ui/direction";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export function Providers({
  children,
  direction,
}: {
  children: React.ReactNode;
  direction: "ltr" | "rtl";
}) {
  return (
    <DirectionProvider dir={direction}>
      <TooltipProvider>
        {children}
        <Toaster position={direction === "rtl" ? "top-left" : "top-right"} />
      </TooltipProvider>
    </DirectionProvider>
  );
}
