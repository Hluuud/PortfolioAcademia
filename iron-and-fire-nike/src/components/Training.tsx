import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "framer-motion";
import { h2, pad } from "./shared";

const wods = ["Strength", "Power Lifting", "Olympic Lifting", "AMRAP", "EMOM", "Chipper", "Hero WODs", "Benchmark WODs", "Gymnastics", "Open Training"];

function Band({ items, dir, className }: { items: string[]; dir: 1 | -1; className: string }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const reduced = useReducedMotion();
  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const boost = Math.min(Math.abs(velocity.get()) / 250, 6);
    base.set(base.get() + dir * (Math.min(delta, 50) / 1000) * 2.5 * (1 + boost));
  });
  const x = useTransform(base, (v) => `${(((v % 50) + 50) % 50) - 50}%`);
  return (
    <div className={`overflow-hidden py-md ${className}`}>
      <motion.ul style={{ x }} className="flex w-max">
        {[...items, ...items].map((w, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-xl pr-xl font-display text-6xl uppercase leading-none md:text-8xl">
            {w}<span aria-hidden className="h-4 w-4 rounded-full bg-current" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function Classes() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = "No mirrors. No machines doing the work for you. A bar, a clock, and a coach who knows your name and what you lifted last Tuesday.".split(" ");
  return (
    <section id="classes" className="overflow-hidden">
      <div className={pad}>
        <p ref={ref} className="max-w-5xl font-display text-5xl uppercase leading-[0.95] md:text-7xl">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
          ))}
        </p>
      </div>
      <div className="-rotate-2 py-section">
        <Band items={wods.slice(0, 5)} dir={-1} className="bg-ink text-on-primary" />
        <Band items={wods.slice(5)} dir={1} className="bg-soft-cloud text-ink" />
      </div>
    </section>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const A = "Available", F = "Full", O = "Open WOD";
const rows = [
  ["6:00am", A, A, F, A, A, O],
  ["12:00pm", A, F, A, A, F, O],
  ["5:30pm", F, A, A, F, A, O],
];
const cell = "relative flex min-h-16 items-center justify-center overflow-hidden text-center text-caption-md";

export function Schedule() {
  return (
    <section id="schedule" className={pad}>
      <h2 className={h2}>This week's schedule</h2>
      <p className="mb-xl mt-sm text-mute">All classes 60 minutes. Scaled and Rx options available.</p>
      <div className="overflow-x-auto">
        <div className="grid min-w-[52rem] grid-cols-7 gap-sm">
          {["Time", ...days].map((d) => (
            <div key={d} className="border-b border-ink py-sm text-center font-medium">{d}</div>
          ))}
          {rows.map(([time, ...slots], r) => [
            <div key={time} className="flex items-center font-display text-3xl">{time}</div>,
            ...slots.map((s, i) => {
              const key = time + i;
              if (s === F) return <div key={key} className={`${cell} cursor-not-allowed text-stone line-through`}>{s}</div>;
              if (s === O) return <div key={key} className={`${cell} bg-ink text-on-primary`}>{s}</div>;
              return (
                <motion.a key={key} href="#book" aria-label={`Book ${days[i]} ${time}`}
                  initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: r * 0.08 + i * 0.05 }}
                  className={`${cell} group bg-soft-cloud`}>
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                  <span className="relative font-medium transition-colors duration-300 group-hover:text-on-primary group-focus-visible:text-on-primary">{s}</span>
                </motion.a>
              );
            }),
          ])}
        </div>
      </div>
    </section>
  );
}
