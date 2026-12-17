import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ease } from "./shared";

const stats = [
  { value: 220, suffix: "+", label: "Members" },
  { value: 3, suffix: "", label: "Daily classes" },
  { value: 18, suffix: "+", label: "WOD types" },
  { value: 94, suffix: "%", label: "Retention" },
];

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return setP(1);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let start: number | null = null;
      const tick = (now: number) => {
        start ??= now;
        const t = Math.min((now - start) / 1800, 1);
        setP(1 - Math.pow(1 - t, 4));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current!);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [reduced]);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-px bg-hairline md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col bg-canvas px-xl py-xl md:px-section">
          <span className="font-display text-6xl leading-none tabular-nums md:text-7xl">{Math.round(s.value * p)}{s.suffix}</span>
          <span className="text-caption-md text-mute">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const reduced = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "28%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.18]);

  return (
    <>
      <section ref={ref} id="top" className="relative flex min-h-[calc(100svh-3.5rem)] items-end overflow-hidden bg-ink text-on-primary">
        <motion.img src="./images/hero.jpg" alt="CrossFit athlete at maximum exertion with barbell overhead" style={{ y, scale }} className="absolute inset-0 h-full w-full object-cover grayscale" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative w-full px-xl pb-section pt-24 md:px-section">
          <h1 className="font-display-campaign text-[clamp(4.5rem,17vw,16rem)] uppercase leading-[0.85]">
            {["Built", "different."].map((word, w) => (
              <span key={word} className="block overflow-hidden" aria-label={word}>
                {[...word].map((c, i) => (
                  <motion.span key={i} aria-hidden className="inline-block"
                    initial={{ y: "105%" }} animate={{ y: ready ? "0%" : "105%" }}
                    transition={{ duration: 0.9, delay: 0.15 + w * 0.18 + i * 0.035, ease }}>
                    {c}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-xl flex flex-col gap-xl md:flex-row md:items-end md:justify-between">
            <p className="max-w-md">CrossFit coaching for people who take their training seriously. 220+ members across 3 daily classes. Central Manchester, since 2016.</p>
            <div className="flex flex-col gap-md sm:flex-row">
              <Button asChild variant="onImage"><a href="#book">Book a free intro</a></Button>
              <Button asChild variant="secondary"><a href="#classes">Our classes</a></Button>
            </div>
          </motion.div>
        </div>
      </section>
      <Stats />
    </>
  );
}
