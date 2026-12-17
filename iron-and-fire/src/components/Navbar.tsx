import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav } from "./shared";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-[#222] bg-[#0a0a0a]"
    >
      <div className="flex h-16 items-center justify-between px-6">
        <a href="#top" className="font-display text-xl tracking-[0.04em]">Iron & Fire CrossFit</a>
        <nav className="hidden gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="text-sm font-light hover:text-[#d42a1a]">{n}</a>
          ))}
        </nav>
        <Button asChild size="nav" className="hidden lg:inline-flex">
          <a href="#book">Book Free Intro</a>
        </Button>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-[#222] px-6 py-2 lg:hidden">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="py-3 font-light">{n}</a>
          ))}
        </nav>
      )}
    </motion.header>
  );
}
