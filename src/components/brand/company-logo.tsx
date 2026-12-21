import Image from "next/image";
import { cn } from "cn";
import { asset } from "@/lib/asset";

const COMPANY_LOGOS: Record<
  string,
  { src: string; width: number; height: number }
> = {
  DEG: { src: asset("/brand/companies/DEG.png"), width: 640, height: 141 },
  "PROM-EFF": {
    src: asset("/brand/companies/PROM-EFF.png"),
    width: 640,
    height: 149,
  },
  "EFF-CTR": {
    src: asset("/brand/companies/EFF-CTR-dark.png"),
    width: 640,
    height: 134,
  },
  "BRJ-AIR": {
    src: asset("/brand/companies/BRJ-AIR.png"),
    width: 640,
    height: 119,
  },
  BRJ: { src: asset("/brand/companies/BRJ-dark.png"), width: 640, height: 249 },
  DEETS: { src: asset("/brand/companies/DEETS.png"), width: 640, height: 184 },
};

export function CompanyLogo({
  code,
  name,
  className,
  size = "md",
  showName = false,
}: {
  code: string;
  name: string;
  className?: string;
  size?: "md" | "lg" | "tile";
  showName?: boolean;
}) {
  const logo = COMPANY_LOGOS[code];

  return (
    <figure
      className={cn(
        "flex shrink-0 flex-col items-center justify-center gap-3 text-center",
        size === "tile"
          ? "w-full max-w-[11rem]"
          : size === "lg"
            ? "w-auto max-w-[11rem]"
            : "w-44",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full items-center justify-center",
          size === "tile" ? "h-16" : size === "lg" ? "h-12" : "h-14",
        )}
      >
        {logo ? (
          <Image
            src={logo.src}
            alt={name}
            width={logo.width}
            height={logo.height}
            className={cn(
              "w-auto object-contain object-center",
              size === "tile" ? "max-h-14" : size === "lg" ? "max-h-10" : "max-h-12",
            )}
          />
        ) : (
          <span className="text-sm font-medium text-foreground">{name}</span>
        )}
      </div>
      {showName ? (
        <figcaption
          className={cn(
            "font-medium tracking-tight text-foreground",
            size === "lg" ? "text-xl" : "text-sm",
          )}
        >
          {name}
        </figcaption>
      ) : (
        <figcaption className="sr-only">{name}</figcaption>
      )}
    </figure>
  );
}
