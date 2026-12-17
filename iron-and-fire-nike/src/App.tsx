import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Classes, Schedule } from "@/components/Training";
import { Membership } from "@/components/Membership";
import { Coaches, Community } from "@/components/People";
import { Cta, Footer } from "@/components/Closing";

export default function App() {
  const [loading, setLoading] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const done = useCallback(() => setLoading(false), []);
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Classes />
        <Schedule />
        <Membership />
        <Coaches />
        <Community />
        <Cta />
      </main>
      <Footer />
    </MotionConfig>
  );
}
