import type { Metadata } from "next";
import AiHero from "@/components/sections/ai/AiHero";
import CoreArchitectures from "@/components/sections/ai/CoreArchitectures";
import BenchmarkSection from "@/components/sections/ai/BenchmarkSection";
import ProcessSteps from "@/components/sections/ai/ProcessSteps";
import AiCta from "@/components/sections/ai/AiCta";

export const metadata: Metadata = {
  title: "AI 智慧製造",
  description:
    "數字孿生、物理仿真、LithoDreamer 與 ILT 逆光刻四大核心架構，搭配 21 項 2020–2026 AI 對標基準模型，讓每台先進製程設備都標配 AI。",
};

export default function AiPage() {
  return (
    <>
      <AiHero />
      <CoreArchitectures />
      <BenchmarkSection />
      <ProcessSteps />
      <AiCta />
    </>
  );
}
