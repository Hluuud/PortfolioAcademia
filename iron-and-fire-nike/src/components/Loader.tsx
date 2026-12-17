import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ease } from "./shared";

// Loads a barbell from 20 kg to 100 kg, one pair of plates at a time.
const plates = ["h-40 w-5", "h-32 w-4", "h-24 w-4", "h-16 w-3"];

export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setTimeout(n < plates.length ? () => setN(n + 1) : onDone, n < plates.length ? 380 : 500);
    return () => clearTimeout(t);
  }, [n, onDone]);

  const side = (dir: 1 | -1) => (
    <div className={`flex w-28 items-center gap-xs ${dir < 0 ? "flex-row-reverse" : ""}`}>
      {plates.slice(0, n).map((c, i) => (
        <motion.span key={i} className={`${c} bg-on-primary`}
          initial={{ x: dir * 160, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }} />
      ))}
    </div>
  );

  return (
    <motion.div aria-hidden exit={{ y: "-100%" }} transition={{ duration: 0.8, ease }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-section bg-ink text-on-primary">
      <div className="relative flex scale-[0.65] items-center sm:scale-100">
        <span className="absolute inset-x-0 h-2 bg-stone" />
        {side(-1)}<span className="w-40" />{side(1)}
      </div>
      <p className="font-display text-7xl tabular-nums">{20 + n * 20} KG</p>
    </motion.div>
  );
}
