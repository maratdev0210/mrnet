"use client";

import { Navigation } from "./components/Navigation";
import { Promo } from "./components/Promo";
import { Comp1 } from "./components/WorkPrinciple";
import { Scheme } from "./components/Scheme";
import { Solutions } from "./components/Solutions";
import { Support } from "./components/Support";
import { ActionPrompt } from "./components/ActionPrompt";
import { ServiceForm } from "./components/ServiceForm";
import { useLargeScreen } from "@/lib/hooks/useLargeScreen";
import { MobileFooter } from "./components/mobile/MobileFooter";
import { Footer } from "./components/Footer";

export default function Page() {
  const isLargeScreen = useLargeScreen();
  return (
    <>
      <Navigation />
      <Promo />
      <Comp1 />
      <Scheme />
      <Solutions />
      <Support />
      <section className="xl:flex flex-row gap-4 mt-12">
        <ActionPrompt />
        <ServiceForm />
      </section>
      <footer className="mt-12">
        {isLargeScreen ? <Footer /> : <MobileFooter />}
      </footer>
    </>
  );
}
