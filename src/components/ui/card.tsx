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
        "rounded-2xl dark:bg-[#0F172A]/70 dark:border-slate-800/80 bg-white border border-[#e8dece] p-5 dark:text-slate-100 text-[#1c1611]",
        hover &&
          "transition-all duration-200 dark:hover:border-slate-700 dark:hover:bg-[#0F172A]/90 dark:hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.4)] hover:border-[#c4b49a] hover:bg-[#faf8f5] hover:shadow-[0_8px_32px_-8px_rgba(107,66,38,0.12)] hover:-translate-y-0.5",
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
        "flex flex-col space-y-1.5 pb-4 border-b dark:border-slate-800 border-[#f0ebe2]",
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
        "text-base font-semibold leading-none tracking-tight dark:text-white text-[#1c1611]",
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
        "text-xs dark:text-slate-400 text-[#9c836a] leading-relaxed",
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
        "flex items-center pt-4 border-t dark:border-slate-800 border-[#f0ebe2]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
