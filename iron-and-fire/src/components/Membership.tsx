import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { h2, pad } from "./shared";

const plans = [
  { name: "DROP-IN", price: "£20", per: "/session", cta: "BOOK A CLASS", variant: "outlineRed",
    items: ["Single class, no booking required", "All equipment included", "Rx and Scaled options", "Guest friendly"] },
  { name: "MONTHLY", price: "£89", per: "/month", cta: "JOIN NOW", variant: "default", best: true,
    items: ["Unlimited classes", "Open Gym access (Mon–Fri 6am–8pm)", "Progress tracking", "Member community app", "First month money-back guarantee"] },
  { name: "ANNUAL", price: "£79", per: "/month (billed annually)", cta: "JOIN ANNUAL", variant: "outline", save: "SAVE £120/yr",
    items: ["Everything in Monthly", "Competition entry discounts", "Nutrition coaching (4 sessions)", "Priority class booking"] },
] as const;

const chip = "self-start bg-[#d42a1a] px-3 py-1 font-display text-[13px] tracking-[0.12em] text-white";

export function Membership() {
  return (
    <section id="membership" className={`bg-[#0a0a0a] ${pad}`}>
      <h2 className={`${h2} mb-12`}>JOIN IRON & FIRE</h2>
      <div className="flex flex-col gap-6 lg:flex-row">
        {plans.map((p, i) => {
          const best = "best" in p;
          const base = best ? 1.02 : 1;
          return (
            <motion.article key={p.name}
              initial={{ opacity: 0, y: 30, scale: base }}
              whileInView={{ opacity: 1, y: 0, scale: base, transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" } }}
              viewport={{ once: true }}
              whileHover={{ scale: base * 1.02, transition: { duration: 0.2, ease: "easeOut" } }}
              className={`flex flex-1 flex-col bg-[#111] px-8 py-10 ${best ? "border-2 border-[#d42a1a]" : "border border-[#333]"}`}>
              {best && <span className={`${chip} mb-4`}>BEST VALUE</span>}
              <h3 className="font-display text-lg text-[#d42a1a]">{p.name}</h3>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-[72px] leading-none">{p.price}</span>
                <span className="font-light text-[#8c8c8c]">{p.per}</span>
              </p>
              {"save" in p && <span className={`${chip} mt-3`}>{p.save}</span>}
              <hr className="my-6 border-[#333]" />
              <ul className="flex-1 space-y-3 text-[15px] font-light">
                {p.items.map((t) => (
                  <li key={t} className="flex gap-2"><span aria-hidden>—</span>{t}</li>
                ))}
              </ul>
              <Button asChild variant={p.variant} className="mt-8"><a href="#book">{p.cta}</a></Button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
