import { LangProvider } from "@/components/LangProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { Hero } from "@/components/Hero";
import { Showcase } from "@/components/Showcase";
import { Journey } from "@/components/Journey";
import { Students } from "@/components/Students";
import { Publish } from "@/components/Publish";
import { Faq, Cta, Footer } from "@/components/Closing";
import { Earnings } from "@/components/Earnings";
import { Compare } from "@/components/Compare";
import { Support } from "@/components/Support";

export default function Home() {
  return (
    <LangProvider>
      <RevealObserver />
      {/* The page sits above the sticky footer, which is uncovered at the end */}
      <div className="relative z-10 bg-bg">
        <Hero />
        <main>
          <Showcase />
          <Earnings />
          <Journey />
          <Students />
          <Publish />
          <Compare />
          <Support />
          <Faq />
          <Cta />
        </main>
      </div>
      <Footer />
    </LangProvider>
  );
}
