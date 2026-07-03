import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, filters } from "@/config/projects";

export const WorkPage = () => {
  const [active, setActive] = useState("All Work");
  const visible = active === "All Work" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <section className="px-4 sm:px-6 md:px-12 pt-36 sm:pt-32 pb-32 sm:pb-48 max-w-[1500px] mx-auto">
      <div className="eyebrow mb-8">01 / OUR PORTFOLIO</div>
      <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-[9rem] lg:text-[11rem] leading-[0.9] text-balance">
        Proof of work.
      </h1>
      <p className="text-base sm:text-xl md:text-2xl text-muted-foreground mt-6 sm:mt-8 max-w-2xl">
        A selection of recently shipped storefronts — from handloom heirlooms to underground streetwear.
      </p>

      <div className="flex flex-wrap gap-2 sm:gap-3 mt-10 sm:mt-16">
        {filters.map((f) => {
          const isActive = active === f;
          return (
            <motion.button
              key={f}
              onClick={() => setActive(f)}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full text-sm font-semibold border transition-colors ${
                isActive
                  ? "bg-brand-ink text-primary-foreground border-brand-ink"
                  : "bg-card border-border hover:border-foreground/40"
              }`}
            >
              {f}
            </motion.button>
          );
        })}
      </div>

      <motion.div
        className="grid sm:grid-cols-2 gap-5 sm:gap-8 mt-10 sm:mt-16"
        style={{ willChange: "transform, opacity" }}
      >
        {visible.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover="hover"
            className="bg-card rounded-[2.5rem] overflow-hidden shadow-card cursor-pointer group block"
          >
            <div className={`${p.color} ${p.text} relative aspect-[4/3] overflow-hidden`}>
              <motion.img
                src={p.img}
                alt={p.title}
                loading="lazy"
                width={1024}
                height={768}
                variants={{ hover: { scale: 1.06 } }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-card/95 backdrop-blur text-foreground text-xs font-semibold rounded-full px-3 py-1.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <motion.div
                  variants={{ hover: { rotate: 0, scale: 1 } }}
                  initial={{ rotate: -45, scale: 0.9 }}
                  animate={{ rotate: -45, scale: 0.9 }}
                  className="w-12 h-12 rounded-full bg-card/95 backdrop-blur flex items-center justify-center shadow-card"
                >
                  <ArrowUpRight className="w-5 h-5 text-foreground" />
                </motion.div>
              </div>
            </div>
            <div className="p-8 flex items-end justify-between bg-card gap-6">
              <div>
                <h3 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl">{p.title}</h3>
                <p className="text-muted-foreground mt-2 text-base md:text-lg">{p.desc}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {p.year}
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};
