import { motion } from "framer-motion";
import { h2, pad } from "./shared";

const wods = ["Strength", "Power Lifting", "Olympic Lifting", "AMRAP", "EMOM", "Chipper", "Hero WODs", "Benchmark WODs", "Gymnastics", "Open Training"];

export function Classes() {
  return (
    <section id="classes" className={`bg-[#0a0a0a] ${pad}`}>
      <h2 className={h2}>HOW WE TRAIN</h2>
      <ul className="mt-12 grid grid-cols-2 gap-px border border-[#222] bg-[#222] md:grid-cols-5">
        {wods.map((w) => (
          <li key={w} className="bg-[#0a0a0a] px-4 py-6 font-display text-xl tracking-[0.04em]">{w}</li>
        ))}
      </ul>
    </section>
  );
}

const days = ["Time", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const A = "Available", F = "Full", O = "Open WOD";
const rows = [
  ["6:00am", A, A, F, A, A, O],
  ["12:00pm", A, F, A, A, F, O],
  ["5:30pm", F, A, A, F, A, O],
];
const cell = "flex items-center justify-center border p-[14px] text-center text-sm";

export function Schedule() {
  return (
    <section id="schedule" className={`bg-[#0f0f0f] ${pad}`}>
      <h2 className={`${h2} mb-2`}>THIS WEEK'S SCHEDULE</h2>
      <p className="mb-12 text-[15px] font-light text-[#8c8c8c]">All classes 60 minutes. Scaled and Rx options available.</p>
      <div className="overflow-x-auto">
        <div className="grid min-w-[860px] grid-cols-7 gap-1">
          {days.map((d) => (
            <div key={d} className="py-2 text-center font-display text-[15px] tracking-[0.06em] text-[#d42a1a]">{d}</div>
          ))}
          {rows.map(([time, ...slots]) => [
            <div key={time} className="flex items-center text-sm">{time}</div>,
            ...slots.map((s, i) => {
              const key = time + i;
              if (s === F) return <div key={key} className={`${cell} cursor-not-allowed border-[#222] bg-[#222] font-light text-[#555]`}>{s}</div>;
              if (s === O) return <div key={key} className={`${cell} border-[#d42a1a] bg-[#1a0a00] text-[#d42a1a]`}>{s}</div>;
              return (
                <motion.a key={key} href="#book" whileHover={{ scale: 1.02 }} aria-label={`Book ${days[i + 1]} ${time}`}
                  className={`${cell} cursor-pointer border-[#333] bg-[#1a1a1a] font-light text-white transition-[background-color] duration-100 ease-linear hover:bg-[#d42a1a]`}>
                  {s}
                </motion.a>
              );
            }),
          ])}
        </div>
      </div>
    </section>
  );
}
