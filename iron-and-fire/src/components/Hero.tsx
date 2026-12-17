import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

const stats = [
  { value: 220, suffix: "+", label: "Members" },
  { value: 3, suffix: "", label: "Daily Classes" },
  { value: 18, suffix: "+", label: "WOD Types" },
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
    }, { threshold: 0.3 });
    io.observe(ref.current!);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [reduced]);

  return (
    <div ref={ref} className="mt-12 grid grid-cols-2 gap-x-10 gap-y-6 md:flex md:flex-wrap">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col">
          <span className="font-display text-[64px] leading-none tabular-nums text-[#d42a1a]">
            {Math.round(s.value * p)}{s.suffix}
          </span>
          <span className="text-[13px] font-light uppercase tracking-[0.06em] text-[#8c8c8c]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

const up = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a]">
      <img src="./images/hero.jpg" alt="CrossFit athlete at maximum exertion with barbell overhead" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 z-[1] bg-[rgba(10,10,10,0.78)] md:bg-transparent md:bg-[linear-gradient(to_right,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.65)_55%,transparent_100%)]" />
      <span aria-hidden className="pointer-events-none absolute right-[-4%] top-1/2 z-[2] hidden -translate-y-1/2 select-none font-display text-[clamp(280px,40vw,560px)] leading-none text-[#3a3a3a] opacity-[0.03] md:block">ELITE</span>
      <div className="relative z-10 w-full py-16 pl-[clamp(24px,6vw,96px)] pr-6 md:w-[56%] md:min-w-[600px] md:pr-0">
        <p className="mb-3 font-display text-[15px] tracking-[0.1em] text-[#d42a1a]">CENTRAL MANCHESTER · EST. 2016</p>
        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="font-display text-[clamp(72px,11vw,170px)] leading-[0.92] tracking-[0.04em]"
        >
          BUILT DIFFERENT.
        </motion.h1>
        <motion.p {...up(0.35)} className="mt-5 max-w-[480px] text-[17px] font-light leading-[1.6] text-[#8c8c8c]">
          CrossFit coaching for people who take their training seriously. 220+ members across 3 daily classes. Central Manchester.
        </motion.p>
        <motion.div {...up(0.5)} className="mt-8 flex flex-col gap-3 md:flex-row">
          <Button asChild size="hero"><a href="#book">Book a Free Intro</a></Button>
          <Button asChild size="hero" variant="outline"><a href="#classes">Our Classes</a></Button>
        </motion.div>
        <Stats />
      </div>
    </section>
  );
}
