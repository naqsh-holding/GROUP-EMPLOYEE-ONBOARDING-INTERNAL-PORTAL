import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "cn";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
};

export function Reveal({
  children,
  delay = 0,
  className,
  as: Comp = "div",
}: RevealProps) {
  return (
    <Comp
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Comp>
  );
}
