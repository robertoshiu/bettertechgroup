"use client";

import { useEffect, useRef } from "react";

import { BASE_PATH as BASE } from "@/lib/base-path";
// <video> 的 src/poster 不會自動加 basePath，需手動前綴（與 next.config / image loader 同源）

interface HeroVideoProps {
  /** 影片路徑（相對 public/），如 /media/v-home-01.mp4 */
  src: string;
  /** 靜態海報圖（同時作為 reduced-motion 與載入前的降級畫面） */
  poster: string;
  className?: string;
}

/**
 * Hero 背景影片：靜音循環自動播放；prefers-reduced-motion 時隱藏（顯示底層靜態圖），
 * 且 source 帶 media 條件使該情況下不下載影片。
 * React 不會把 `muted` 輸出成 HTML 屬性，靜態頁在 hydration 前可能被瀏覽器的自動播放政策擋下，
 * 因此在客戶端明確設定 muted 並主動呼叫 play()。
 */
export default function HeroVideo({ src, poster, className = "" }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    video.muted = true;
    video.defaultMuted = true;
    const tryPlay = () => {
      video.play().catch(() => {
        /* 自動播放被擋時保留 poster 靜態畫面 */
      });
    };
    tryPlay();
    // 部分瀏覽器需等到有資料才允許播放
    video.addEventListener("loadeddata", tryPlay);
    return () => video.removeEventListener("loadeddata", tryPlay);
  }, []);

  return (
    <video
      ref={ref}
      className={`absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={`${BASE}${poster}`}
      aria-hidden="true"
    >
      <source
        src={`${BASE}${src}`}
        type="video/mp4"
        media="(prefers-reduced-motion: no-preference)"
      />
    </video>
  );
}
