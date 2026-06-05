"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    FB: any;
  }
}

interface FacebookEmbedProps {
  href: string;
  width?: string | number;
  showText?: boolean;
  isFeatured?: boolean;
}

export default function FacebookEmbed({ 
  href, 
  width = "100%", 
  showText = false,
  isFeatured = false 
}: FacebookEmbedProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Load or reload Facebook SDK to parse the embed
    if (window.FB) {
      window.FB.XFBML.parse();
    }
  }, [href]);

  if (!isMounted) {
    return null;
  }

  const dataShowText = showText ? "true" : "false";

  if (isFeatured) {
    return (
      <div className="mb-14 flex justify-center">
        <div 
          className="fb-post rounded-2xl overflow-hidden shadow-xl border border-zinc-800"
          data-href={href}
          data-width={width}
          data-show-text={dataShowText}
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden shadow-xl border border-zinc-800 bg-zinc-900/30">
      <div 
        className="fb-post"
        data-href={href}
        data-width={width}
        data-show-text={dataShowText}
      />
    </div>
  );
}
