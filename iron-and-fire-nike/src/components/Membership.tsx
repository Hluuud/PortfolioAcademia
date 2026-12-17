import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { h2, pad } from "./shared";

const WEEKS = 52 / 12;
const plans = [
  { name: "Drop-in", price: 20, per: "/session", cta: "Book a class", unlimited: false,
    items: ["Single class, no booking required", "All equipment included", "Rx and Scaled options", "Guest friendly"] },
  { name: "Monthly", price: 89, per: "/month", cta: "Join now", unlimited: true, badge: "Best value",
    items: ["Unlimited classes", "Open Gym access (Mon–Fri 6am–8pm)", "Progress tracking", "Member community app", "First month money-back guarantee"] },
  { name: "Annual", price: 79, per: "/month, billed annually", cta: "Join annual", unlimited: true, badge: "Save £120/yr",
    items: ["Everything in Monthly", "Competition entry discounts", "Nutrition coaching (4 sessions)", "Priority class booking"] },
];

function Money({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `£${v.toFixed(2)}`);
  useEffect(() => animate(mv, value, { duration: 0.5 }).stop, [mv, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

export function Membership() {
  const [times, setTimes] = useState(3);
  return (
    <section id="membership" className="bg-soft-cloud">
      <div className={pad}>
        <h2 className={h2}>Join Iron & Fire</h2>
        <fieldset className="my-xl">
          <legend className="mb-md">How many times a week will you train? We'll show what each session costs you.</legend>
          <div className="flex flex-wrap gap-sm">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button key={n} onClick={() => setTimes(n)} aria-pressed={times === n}
                className="relative h-11 min-w-14 rounded-lg border border-hairline bg-canvas px-md font-medium">
                {times === n && <motion.span layoutId="chip" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: "spring", stiffness: 450, damping: 32 }} />}
                <span className={`relative transition-colors ${times === n ? "text-on-primary" : ""}`}>{n}×</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-sm lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className="flex flex-col bg-canvas p-xl">
              <div className="flex min-h-8 items-center justify-between">
                <h3 className="text-heading-lg font-medium">{p.name}</h3>
                {p.badge && <span className="rounded-lg border border-hairline px-md py-xs text-caption-sm">{p.badge}</span>}
              </div>
              <p className="mt-md"><span className="font-display text-7xl leading-none">£{p.price}</span> <span className="text-mute">{p.per}</span></p>
              <p className="mt-md border-y border-hairline-soft py-md">
                <span className="block font-display text-5xl leading-none"><Money value={p.unlimited ? p.price / (times * WEEKS) : p.price} /></span>
                <span className="text-caption-md text-mute">per session at {times}× a week</span>
              </p>
              <ul className="mb-xl mt-lg flex-1 space-y-sm">
                {p.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <Button asChild variant={p.name === "Monthly" ? "primary" : "secondary"}><a href="#book">{p.cta}</a></Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
