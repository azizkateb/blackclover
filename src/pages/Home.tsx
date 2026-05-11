import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Powers from "@/components/sections/Powers";
import Characters from "@/components/sections/Characters";
import Timeline from "@/components/sections/Timeline";
import BattleShowcase from "@/components/sections/BattleShowcase";
import Quote from "@/components/sections/Quote";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      {!loading && (
        <main className="min-h-screen bg-black text-white selection:bg-primary/30 font-sans">
          <Navbar />
          <Hero />
          <Powers />
          <Characters />
          <Timeline />
          <BattleShowcase />
          <Quote />
          <Footer />
        </main>
      )}
    </>
  );
}
