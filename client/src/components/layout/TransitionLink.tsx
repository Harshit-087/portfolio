"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useBarba } from "./BarbaProvider";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

interface TransitionLinkProps extends ComponentProps<typeof Link> {
  href: string;
}

export default function TransitionLink({
  href,
  onClick,
  className,
  children,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const { runLeave, isTransitioning } = useBarba();

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("#")
    ) {
      return;
    }

    e.preventDefault();
    if (isTransitioning) return;

    await runLeave();
    router.push(href);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn(className)}
      {...props}
    >
      {children}
    </Link>
  );
}
