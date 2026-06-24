"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PortraitImageProps {
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function PortraitImage({
  alt,
  className,
  priority = false,
}: PortraitImageProps) {
  const [src, setSrc] = useState("/images/cartoon.png");

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => setSrc("/images/cartoon.svg")}
    />
  );
}
