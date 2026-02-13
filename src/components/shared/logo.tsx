import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { img: 56, title: "text-[28px]", subtitle: "text-lg" },
  md: { img: 72, title: "text-[32px]", subtitle: "text-xl" },
  lg: { img: 96, title: "text-[40px]", subtitle: "text-2xl" },
};

export function Logo({ className, size = "md" }: LogoProps) {
  const s = sizeMap[size];
  return (
    <div className={cn("flex items-center gap-5", className)}>
      {/* Light theme logo (dark lion) — visible in light mode */}
      <Image
        src="/CPLightLogo.png"
        alt="České produkty"
        width={s.img}
        height={s.img}
        className="object-contain dark:hidden"
      />
      {/* Dark theme logo (light lion) — visible in dark mode */}
      <Image
        src="/CPDarkLogo.png"
        alt="České produkty"
        width={s.img}
        height={s.img}
        className="object-contain hidden dark:block"
      />
      <div className="flex flex-col leading-tight">
        <span className={cn("font-bold tracking-tight text-foreground", s.title)}>
          České produkty
        </span>
        <span className={cn("text-default-400 tracking-wide", s.subtitle)}>
          podpora všeho českého
        </span>
      </div>
    </div>
  );
}
