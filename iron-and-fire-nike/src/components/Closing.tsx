import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { nav } from "./shared";

export function Cta() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 0.55], [reduced ? "0%" : "-35%", "0%"]);
  const right = useTransform(scrollYProgress, [0, 0.55], [reduced ? "0%" : "35%", "0%"]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16 }), y = useSpring(my, { stiffness: 220, damping: 16 });

  return (
    <section ref={ref} id="book" className="overflow-hidden bg-ink px-xl py-24 text-center text-on-primary">
      <h2 className="font-display text-[clamp(3.5rem,12vw,12rem)] uppercase leading-[0.88]">
        <motion.span style={{ x: left }} className="block">Your free intro.</motion.span>
        <motion.span style={{ x: right }} className="block">Zero excuses.</motion.span>
      </h2>
      <p className="mt-xl">45 minutes. See the box, meet a coach, and do a workout. No cost, no commitment.</p>
      <div className="mt-xl inline-block p-xl"
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left - r.width / 2) * 0.35);
          my.set((e.clientY - r.top - r.height / 2) * 0.35);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}>
        <motion.div style={{ x, y }}>
          <Button asChild variant="onImage"><a href="mailto:hello@ironandfire.co.uk?subject=Free%20Intro">Book free intro</a></Button>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas px-xl pb-xl pt-section text-caption-md text-mute md:px-section">
      <div className="grid gap-xl md:grid-cols-3">
        <div>
          <p className="font-display text-2xl uppercase text-ink">Iron & Fire CrossFit</p>
          <p>Est. 2016, Central Manchester</p>
        </div>
        <nav className="flex flex-col items-start gap-sm">
          {[...nav, "Privacy"].map((n) => (
            <a key={n} href={n === "Privacy" ? "#top" : `#${n.toLowerCase()}`}>{n}</a>
          ))}
        </nav>
        <address className="flex flex-col items-start gap-sm not-italic">
          <span>[Box address, Central Manchester]</span>
          <span>[Phone number]</span>
          <a href="mailto:hello@ironandfire.co.uk">hello@ironandfire.co.uk</a>
          <a href="https://instagram.com/ironandfireboxmcr" target="_blank" rel="noreferrer">Instagram @ironandfireboxmcr</a>
        </address>
      </div>
      <p className="mt-section border-t border-hairline pt-md text-utility-xs">© 2025 Iron & Fire CrossFit</p>
    </footer>
  );
}
