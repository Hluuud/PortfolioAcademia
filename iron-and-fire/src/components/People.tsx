import { motion } from "framer-motion";
import { h2, pad } from "./shared";

const coaches = [
  { name: "COACH MIKEY", img: "mikey", title: "Head Coach · L3 CrossFit",
    bio: "Coach Mikey founded Iron & Fire in 2016 after 5 years competing at Regionals level. L3 CrossFit Coach. Specialist in Olympic lifting and strength programming." },
  { name: "COACH RACH", img: "rach", title: "Olympic Lifting Specialist · L2 CrossFit",
    bio: "Coach Rach is a British Olympic Weightlifting Champion and CrossFit L2 trainer. Rach coaches all Olympic lifting sessions and runs the weekly technique clinic." },
  { name: "COACH DAZ", img: "daz", title: "Conditioning & Competition · Masters Athlete",
    bio: "Coach Daz specialises in conditioning and has competed at the CrossFit Open Masters every year since 2018. He runs our Saturday Open WOD and competition prep programme." },
];

export function Coaches() {
  return (
    <section id="coaches" className={`bg-[#0f0f0f] ${pad}`}>
      <h2 className={`${h2} mb-12`}>MEET THE COACHES</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {coaches.map((c) => (
          <motion.article key={c.name}
            initial={{ borderTopWidth: "0px", y: 0 }}
            whileHover={{ borderTopWidth: "4px", y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="border border-[#222] border-t-[#d42a1a] bg-[#111]">
            <img src={`./images/${c.img}.jpg`} alt={`${c.name}, ${c.title}, Iron & Fire CrossFit`} loading="lazy" className="aspect-square w-full object-cover object-center grayscale" />
            <div className="p-6">
              <h3 className="font-display text-[28px] tracking-[0.04em]">{c.name}</h3>
              <p className="text-[13px] font-light tracking-[0.08em] text-[#d42a1a]">{c.title}</p>
              <p className="mt-3 text-sm font-light leading-[1.6] text-[#8c8c8c]">{c.bio}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const events = [
  ["15 MAR", "North West CrossFit Throwdown", "Manchester"],
  ["29 MAR", "Iron & Fire In-House Competition", "Our Box"],
  ["12 APR", "Battle of the Box", "Liverpool"],
];

export function Community() {
  return (
    <section className={`bg-[#0a0a0a] ${pad}`}>
      <h2 className={h2}>JOIN THE COMPETITION.</h2>
      <p className="mb-12 mt-3 font-light text-[#8c8c8c]">Iron & Fire athletes compete at throwdowns, the CrossFit Open, and sanctioned events throughout the year.</p>
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-lg tracking-[0.08em] text-[#d42a1a]">UPCOMING THROWDOWNS</h3>
          {events.map(([date, name, place]) => (
            <div key={name} className="flex items-center justify-between gap-3 border-b border-[#222] py-4">
              <div className="flex items-center">
                <span className="shrink-0 bg-[#d42a1a] px-2 py-1 font-display text-sm text-white">{date}</span>
                <span className="ml-3 text-[15px]">{name}</span>
              </div>
              <span className="text-[13px] font-light text-[#8c8c8c]">{place}</span>
            </div>
          ))}
          <figure className="mt-12 border-l-4 border-[#d42a1a] pl-6">
            <blockquote className="text-lg font-light leading-relaxed">“First time doing CrossFit properly in 4 years of going to commercial gyms. Iron & Fire is a completely different thing.”</blockquote>
            <figcaption className="mt-3 font-display tracking-[0.08em] text-[#8c8c8c]">TOM W.</figcaption>
          </figure>
        </div>
        <img src="./images/competition.jpg" alt="Athlete setting up for a heavy barbell lift" loading="lazy" className="aspect-video w-full object-cover object-center" />
      </div>
    </section>
  );
}
