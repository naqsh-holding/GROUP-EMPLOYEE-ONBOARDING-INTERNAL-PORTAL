import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { asset } from "@/lib/asset";
import { sampleCeo } from "@/lib/prototype/data";

export function CeoWelcome({
  name,
  title,
  message,
}: {
  name: string;
  title: string;
  message: string;
}) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
      <Reveal>
        <div className="relative size-28 overflow-hidden rounded-full bg-muted sm:size-32">
          <Image
            src={asset(sampleCeo.imageSrc)}
            alt={name}
            fill
            sizes="128px"
            className="object-cover object-[center_18%]"
            priority
          />
        </div>
      </Reveal>
      <Reveal delay={70}>
        <p className="mt-5 text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {name}
        </p>
      </Reveal>
      <Reveal delay={110}>
        <p className="mt-1 text-sm text-muted-foreground">{title}</p>
      </Reveal>
      <Reveal delay={160}>
        <blockquote className="mt-6 max-w-xl text-base leading-7 text-foreground sm:text-lg sm:leading-8">
          <span className="text-muted-foreground">“</span>
          {message}
          <span className="text-muted-foreground">”</span>
        </blockquote>
      </Reveal>
    </div>
  );
}
