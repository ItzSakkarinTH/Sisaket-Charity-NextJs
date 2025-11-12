"use client"; 

import Image from "next/image";
import { useState } from "react";

export default function ImageWithFallback({ src, alt, width, height, className }) {
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      src={hasError ? "/images/shirt_243_black.jpg.jpg" : src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
