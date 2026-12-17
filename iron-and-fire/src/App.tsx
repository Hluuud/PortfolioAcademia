import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Classes, Schedule } from "@/components/Training";
import { Membership } from "@/components/Membership";
import { Coaches, Community } from "@/components/People";
import { Cta, Footer } from "@/components/Closing";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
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
