"use client"; 

import Image from "next/image";
import { useState } from "react";

export default function ImageLogo({ src, alt, width, height, className }) {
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
