import { motion } from "framer-motion";
import { ease, h2, pad } from "./shared";

const coaches = [
  { name: "Coach Mikey", img: "mikey", title: "Head Coach, L3 CrossFit",
    bio: "Coach Mikey founded Iron & Fire in 2016 after 5 years competing at Regionals level. L3 CrossFit Coach. Specialist in Olympic lifting and strength programming." },
  { name: "Coach Rach", img: "rach", title: "Olympic Lifting Specialist, L2 CrossFit",
    bio: "Coach Rach is a British Olympic Weightlifting Champion and CrossFit L2 trainer. Rach coaches all Olympic lifting sessions and runs the weekly technique clinic." },
  { name: "Coach Daz", img: "daz", title: "Conditioning & Competition, Masters Athlete",
    bio: "Coach Daz specialises in conditioning and has competed at the CrossFit Open Masters every year since 2018. He runs our Saturday Open WOD and competition prep programme." },
];

export function Coaches() {
  return (
    <section id="coaches" className={pad}>
      <h2 className={`${h2} mb-xl`}>Meet the coaches</h2>
      <div className="grid gap-sm md:grid-cols-2 lg:grid-cols-3">
        {coaches.map((c, i) => (
          <article key={c.name} className="group">
            <motion.div className="overflow-hidden bg-soft-cloud" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <motion.img src={`./images/${c.img}.jpg`} alt={`${c.name}, ${c.title}`}
                variants={{ hidden: { scale: 1.35, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
                transition={{ duration: 1.1, delay: i * 0.15, ease }}
                className="aspect-[4/5] w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0" />
            </motion.div>
            <div className="pt-md">
              <h3 className="font-display text-4xl uppercase">{c.name}</h3>
              <p className="font-medium">{c.title}</p>
              <p className="mt-sm text-mute">{c.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const events = [
  ["15 Mar", "North West CrossFit Throwdown", "Manchester"],
  ["29 Mar", "Iron & Fire In-House Competition", "Our Box"],
  ["12 Apr", "Battle of the Box", "Liverpool"],
];

export function Community() {
  return (
    <section className={pad}>
      <h2 className={h2}>Join the competition.</h2>
      <p className="mb-xl mt-sm max-w-xl text-mute">Iron & Fire athletes compete at throwdowns, the CrossFit Open, and sanctioned events throughout the year.</p>
      <ul className="border-t border-ink">
        {events.map(([date, name, place]) => (
          <li key={name} className="group relative grid items-center gap-sm overflow-hidden border-b border-ink px-md py-xl md:grid-cols-[10rem_1fr_auto]">
            <span className="absolute inset-0 -translate-x-full bg-ink transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative font-display text-4xl uppercase transition-colors duration-500 group-hover:text-on-primary">{date}</span>
            <span className="relative text-heading-lg font-medium transition-[color,transform] duration-500 group-hover:text-on-primary md:group-hover:translate-x-4">{name}</span>
            <span className="relative text-caption-md text-mute transition-colors duration-500 group-hover:text-stone">{place}</span>
          </li>
        ))}
      </ul>
      <figure className="mt-section grid items-center gap-xl md:grid-cols-2">
        <img src="./images/competition.jpg" alt="Athlete setting up for a heavy barbell lift" loading="lazy" className="aspect-video w-full object-cover" />
        <div>
          <blockquote className="font-display text-4xl uppercase leading-none md:text-5xl">“First time doing CrossFit properly in 4 years of going to commercial gyms. Iron & Fire is a completely different thing.”</blockquote>
          <figcaption className="mt-md text-mute">Tom W.</figcaption>
        </div>
      </figure>
    </section>
  );
}
