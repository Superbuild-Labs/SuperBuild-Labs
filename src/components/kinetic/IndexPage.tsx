import { motion } from "framer-motion";
import { CardStack } from "./CardStack";
import { Tag } from "./Tag";

export const IndexPage = () => {
  return (
    <section className="px-6 md:px-12 pt-32 pb-40">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center max-w-[1500px] mx-auto">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow mb-10">
            DESIGN &amp; DEV AGENCY
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6 }}
            className="font-display font-bold text-7xl md:text-8xl lg:text-[10.5rem] leading-[0.88] text-balance tracking-[-0.05em]"
          >
            We build the tools of the new economy.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-3 mt-10"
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

      {/* Selected works */}
      <div className="max-w-[1500px] mx-auto mt-48">
        <div className="flex items-center justify-between mb-10">
          <div className="eyebrow">02 / SELECTED WORKS</div>
          <button className="text-sm font-semibold hover:text-accent transition-colors">See All Projects →</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: "01", title: "Aura Financial", desc: "Next-gen banking interface for the European market.", tags: ["Branding", "React"], color: "bg-card text-foreground" },
            { n: "02", title: "Loom AI", desc: "Product strategy and design system for a generative video tool.", tags: ["Strategy", "Design"], color: "bg-card text-foreground" },
            { n: "03", title: "Chronos", desc: "A decentralized time-tracking protocol for remote teams.", tags: ["Web3", "Rust"], color: "bg-brand-orange text-primary-foreground" },
          ].map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={`${p.color} rounded-[2rem] p-8 min-h-[280px] flex flex-col shadow-card cursor-pointer group`}
            >
              <div className="font-mono text-xs opacity-70">{p.n}</div>
              <h3 className="font-display font-bold text-3xl mt-12">{p.title}</h3>
              <p className="opacity-85 mt-3">{p.desc}</p>
              <div className="flex gap-2 mt-6">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs bg-background/30 backdrop-blur border border-border/50 rounded-full px-3 py-1">
                    • {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
