"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Hero 底部五大服務關鍵字跑馬燈（DESIGN_SPEC.md §4.1） */
const items = ["採購", "拆裝機運送", "技術導入", "人才培訓", "AI 應用"] as const;

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="mx-8 text-sm tracking-[0.2em] text-muted">
            {item}
          </span>
          <span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="overflow-hidden" aria-hidden>
      <motion.div
        className="flex w-max"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        <Row />
        <Row />
      </motion.div>
    </div>
  );
}
