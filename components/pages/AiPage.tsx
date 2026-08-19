import AiHero from "@/components/sections/ai/AiHero";
import CoreArchitectures from "@/components/sections/ai/CoreArchitectures";
import BenchmarkSection from "@/components/sections/ai/BenchmarkSection";
import ProcessSteps from "@/components/sections/ai/ProcessSteps";
import AiCta from "@/components/sections/ai/AiCta";
import type { Locale } from "@/lib/i18n";

export default function AiPage({ locale }: { locale: Locale }) {
  return (
    <>
      <AiHero locale={locale} />
      <CoreArchitectures locale={locale} />
      <BenchmarkSection locale={locale} />
      <ProcessSteps locale={locale} />
      <AiCta locale={locale} />
    </>
  );
}
