import Image from "next/image";
import { cn } from "cn";
import { asset } from "@/lib/asset";

export function Logo({
  className,
  markOnly = false,
  tone = "white",
}: {
  className?: string;
  markOnly?: boolean;
  tone?: "white" | "black";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          markOnly ? "h-9 w-11" : "h-7 w-9",
        )}
      >
        <Image
          src={
            tone === "white"
              ? asset("/brand/naqsh-logo-white.png")
              : asset("/brand/naqsh-logo-black.png")
          }
          alt=""
          width={88}
          height={72}
          className="size-full object-contain"
          priority
        />
      </span>
      {markOnly ? null : (
        <span className="text-sm font-medium tracking-tight">Naqsh Portal</span>
      )}
    </span>
  );
}
