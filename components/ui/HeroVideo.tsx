// basePath 與 next.config.ts 同步；<video> 的 src/poster 不會自動加 basePath，需手動前綴
const BASE = "/bettertechgroup";

interface HeroVideoProps {
  /** 影片路徑（相對 public/），如 /media/v-home-01.mp4 */
  src: string;
  /** 靜態海報圖（同時作為 reduced-motion 與載入前的降級畫面） */
  poster: string;
  className?: string;
}

/** Hero 背景影片：靜音循環自動播放；prefers-reduced-motion 時隱藏（顯示底層靜態圖），且 source 帶 media 條件使該情況下不下載影片 */
export default function HeroVideo({ src, poster, className = "" }: HeroVideoProps) {
  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${className}`}
      autoPlay
      muted
      loop
      playsInline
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
