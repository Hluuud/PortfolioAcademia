import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav } from "./shared";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  return (
    <header className="sticky top-0 z-50 bg-canvas">
      <div className="flex h-14 items-center justify-between px-xl">
        <a href="#top" className="font-display text-2xl uppercase">Iron & Fire</a>
        <nav className="hidden gap-xl lg:flex">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="group relative py-sm font-medium">
              {n}
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 bg-ink transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <Button asChild size="sm" variant="secondary" className="!hidden lg:!inline-flex">
          <a href="#book">Book free intro</a>
        </Button>
        <button className="p-sm lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col px-xl pb-md lg:hidden">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="border-t border-hairline-soft py-md font-medium">{n}</a>
          ))}
        </nav>
      )}
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-ink" />
    </header>
  );
}
