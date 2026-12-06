import { LangProvider } from "@/components/LangProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import {
  CtaBand,
  DemoBanner,
  Earnings,
  Faq,
  Footer,
  Sell,
  Students,
  Subjects,
  Team,
  Tools,
  WhatIs,
  WhoTeaches,
} from "@/components/landing/Sections";

export default function Home() {
  return (
    <LangProvider>
      <RevealObserver />
      <Header />
      <main>
        <Hero />
        <WhoTeaches />
        <Earnings />
        <DemoBanner />
        <WhatIs />
        <Tools />
        <Sell />
        <Team />
        <Students />
        <Subjects />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </LangProvider>
  );
}
