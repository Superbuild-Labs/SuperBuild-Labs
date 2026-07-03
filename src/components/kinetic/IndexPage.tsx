import { motion } from "framer-motion";
import { CardStack } from "./CardStack";
import { Tag } from "./Tag";
import { ArrowUpRight } from "lucide-react";
import handloomImg from "@/assets/work-handloom.webp";
import vibesImg from "@/assets/work-vibes.webp";
import kalanjaliImg from "@/assets/work-kalanjali.webp";
import streetkultImg from "@/assets/work-streetkult.webp";
import eleveImg from "@/assets/work-eleve.webp";

const featuredWorks = [
  {
    n: "01",
    title: "The Loom",
    desc: "Heirloom textile commerce — a curation of master-woven Indian fabrics.",
    tags: ["Branding", "Design", "Engineering"],
    color: "bg-brand-blue",
    text: "text-white",
    img: handloomImg,
    url: "https://handloom-one.vercel.app/",
  },
  {
    n: "02",
    title: "VIBES",
    desc: "Gen Z fashion. Indian Soul. Streetwear, statement pieces, party fits for 18–25.",
    tags: ["Branding", "Design"],
    color: "bg-brand-ink",
    text: "text-white",
    img: vibesImg,
    url: "https://gen-stylz.vercel.app/",
  },
  {
    n: "03",
    title: "Kalanjali",
    desc: "Handwoven heirloom couture — sarees, lehengas and slow-stitched kurtas.",
    tags: ["Strategy", "Design", "Engineering"],
    color: "bg-brand-orange",
    text: "text-white",
    img: kalanjaliImg,
    url: "https://botique-8m8e.vercel.app/",
  },
];

export const IndexPage = ({ onNavigateToWork }: { onNavigateToWork?: () => void }) => {
  return (
    <section className="px-4 sm:px-6 md:px-12 pt-36 sm:pt-32 pb-32 sm:pb-40">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-20 items-center max-w-[1500px] mx-auto min-h-[calc(100vh-8rem)]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow mb-6 sm:mb-10">
            DESIGN &amp; DEV AGENCY
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6 }}
            className="font-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[10.5rem] leading-[0.88] text-balance tracking-[-0.05em]"
          >
            We build the tools of the new economy.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 sm:gap-3 mt-8 sm:mt-10"
          >
            {["Next.js", "Three.js", "Framer Motion", "Stripe Integration"].map((t) => (
              <motion.div key={t} whileHover={{ y: -3 }}>
                <Tag>{t}</Tag>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <CardStack />
        </motion.div>
      </div>

      {/* Selected works — using actual WorkPage data */}
      <div className="max-w-[1500px] mx-auto mt-24 sm:mt-36 md:mt-48">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div className="eyebrow">02 / SELECTED WORKS</div>
          {onNavigateToWork && (
            <button
              onClick={onNavigateToWork}
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              See All Projects →
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredWorks.map((p, i) => (
            <motion.a
              key={p.n}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-[2rem] overflow-hidden shadow-card cursor-pointer group block"
            >
              {/* Image area */}
              <div className={`${p.color} ${p.text} relative aspect-[4/3] overflow-hidden`}>
                <motion.img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  whileHover={{ scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {/* Tags overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-card/95 backdrop-blur text-foreground text-[10px] sm:text-xs font-semibold rounded-full px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {/* Arrow button */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/95 backdrop-blur flex items-center justify-center shadow-card -rotate-45 group-hover:rotate-0 transition-transform duration-300">
                  <ArrowUpRight className="w-4 h-4 text-foreground" />
                </div>
              </div>

              {/* Card footer */}
              <div className="p-5 sm:p-6 bg-card">
                <div className="font-mono text-[10px] opacity-50 mb-2">{p.n}</div>
                <h3 className="font-display font-bold text-xl sm:text-2xl">{p.title}</h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
