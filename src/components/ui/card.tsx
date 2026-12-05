import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({
  className,
  hover = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-5 dark:text-zinc-100 text-[#0f172a]",
        hover &&
          "transition-all duration-200 dark:hover:border-zinc-700 dark:hover:bg-[#121215]/90 dark:hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.4)] hover:border-[#94a3b8] hover:bg-[#fafafc] hover:shadow-[0_8px_32px_-8px_rgba(107,66,38,0.12)] hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-1.5 pb-4 border-b dark:border-zinc-800 border-[#f1f5f9]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-base font-semibold leading-none tracking-tight dark:text-white text-[#0f172a]",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-xs dark:text-zinc-400 text-[#64748b] leading-relaxed",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("pt-4", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center pt-4 border-t dark:border-zinc-800 border-[#f1f5f9]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
