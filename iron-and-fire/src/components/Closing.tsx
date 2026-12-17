import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { nav } from "./shared";

export function Cta() {
  return (
    <section id="book" className="bg-[#d42a1a] px-[clamp(24px,6vw,96px)] py-20 text-center">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <h2 className="font-display tracking-[0.04em] text-white">
          <span className="block text-[clamp(48px,7vw,120px)] leading-none">YOUR FREE INTRO.</span>
          <span className="block text-[clamp(36px,5vw,84px)] leading-none">ZERO EXCUSES.</span>
        </h2>
        <p className="mt-6 text-[17px] font-light text-white/80">45 minutes. See the box, meet a coach, and do a workout. No cost, no commitment.</p>
        <Button asChild variant="inverse" size="cta" className="mt-10">
          <a href="mailto:hello@ironandfire.co.uk?subject=Free%20Intro">BOOK FREE INTRO</a>
        </Button>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#222] bg-[#0a0a0a] px-[clamp(24px,6vw,96px)] pb-8 pt-12">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl tracking-[0.06em]">IRON & FIRE CROSSFIT</p>
          <p className="mt-2 text-sm font-light text-[#555]">Est. 2016 · Central Manchester</p>
        </div>
        <nav className="flex flex-col items-start gap-2 text-sm font-light text-[#8c8c8c]">
          {[...nav, "Privacy"].map((n) => (
            <a key={n} href={n === "Privacy" ? "#top" : `#${n.toLowerCase()}`} className="hover:text-white">{n}</a>
          ))}
        </nav>
        <address className="flex flex-col items-start gap-2 text-sm font-light not-italic text-[#8c8c8c]">
          <span>[Box address, Central Manchester]</span>
          <span>[Phone number]</span>
          <a href="mailto:hello@ironandfire.co.uk" className="hover:text-white">hello@ironandfire.co.uk</a>
          <a href="https://instagram.com/ironandfireboxmcr" target="_blank" rel="noreferrer" className="hover:text-white">Instagram @ironandfireboxmcr</a>
        </address>
      </div>
      <p className="mt-10 text-xs font-light text-[#444]">© 2025 Iron & Fire CrossFit</p>
    </footer>
  );
}
