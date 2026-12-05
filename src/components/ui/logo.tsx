import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textSize?: "sm" | "base" | "lg";
  subtext?: string;
}

export function LogoIcon({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      className={cn(
        "relative rounded-xl overflow-hidden bg-[#0a090d] flex items-center justify-center shrink-0 border border-zinc-800/80 shadow-md group-hover:scale-105 transition-transform duration-200",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="CreatorFlow Logo"
        width={size}
        height={size}
        className="object-cover w-full h-full"
        priority
      />
    </div>
  );
}

export function Logo({
  className,
  size = 32,
  showText = true,
  textSize = "base",
  subtext,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoIcon size={size} />
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-bold tracking-tight dark:text-white text-[#0f172a]",
              textSize === "sm" && "text-sm",
              textSize === "base" && "text-base",
              textSize === "lg" && "text-lg",
            )}
          >
            CreatorFlow{" "}
            <span className="text-[#a78bfa] dark:text-[#c4b5fd]">AI</span>
          </span>
          {subtext && (
            <span className="text-[10px] dark:text-zinc-400 text-[#64748b] tracking-wider uppercase font-medium mt-0.5">
              {subtext}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Logo;
