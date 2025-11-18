"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageLogoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export default function ImageLogo({
  src,
  alt,
  width,
  height,
  className,
}: ImageLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      src={hasError ? "/images/site-logo.png" : src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
