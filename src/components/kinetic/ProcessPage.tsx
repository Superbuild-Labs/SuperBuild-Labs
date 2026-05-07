import { motion } from "framer-motion";
import { Compass, PenTool, Cpu, Rocket } from "lucide-react";
import { useState } from "react";

const steps = [
  { n: "01", title: "Discover", desc: "We map the terrain — users, market, constraints.", icon: Compass, color: "bg-brand-blue" },
  { n: "02", title: "Design", desc: "Interfaces drafted as systems, not screens.", icon: PenTool, color: "bg-brand-orange" },
  { n: "03", title: "Engineer", desc: "Type-safe, observable, ready to scale.", icon: Cpu, color: "bg-brand-ink" },
  { n: "04", title: "Launch", desc: "Ship, measure, iterate. Repeat.", icon: Rocket, color: "bg-foreground" },
];

export const ProcessPage = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="px-4 sm:px-6 md:px-12 pt-36 sm:pt-32 pb-32 sm:pb-48 max-w-[1500px] mx-auto">
      <div className="eyebrow mb-8">02 / HOW WE WORK</div>
      <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-[9rem] lg:text-[11rem] leading-[0.9] text-balance tracking-[-0.05em]">
        A method, not a guess.
      </h1>
      <p className="text-base sm:text-xl md:text-2xl text-muted-foreground mt-6 sm:mt-8 max-w-2xl">
        Four phases. Each one a deliberate step from rough idea to shipped product.
      </p>

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 sm:gap-12 mt-12 sm:mt-20">
        <div className="flex flex-col gap-3">
          {steps.map((s, i) => {
            const isActive = active === i;
            return (
              <motion.button
                key={s.n}
                onClick={() => setActive(i)}
                onHoverStart={() => setActive(i)}
                whileHover={{ x: 6 }}
                className={`text-left rounded-[1.5rem] p-6 border transition-colors ${
                  isActive ? "bg-card border-foreground/20 shadow-card" : "bg-transparent border-border"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-muted-foreground">{s.n}</span>
                  <h3 className="font-display font-bold text-3xl">{s.title}</h3>
                </div>
                <p className="text-muted-foreground mt-2 ml-10">{s.desc}</p>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className={`${steps[active].color} text-white rounded-[2rem] p-7 sm:p-10 min-h-[300px] sm:min-h-[460px] flex flex-col justify-between shadow-float relative overflow-hidden`}
        >
          <div className="font-mono text-xs tracking-[0.2em] text-white/80">{steps[active].n} / PHASE</div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="self-center w-40 h-40 rounded-full bg-white flex items-center justify-center text-foreground"
          >
            {(() => {
              const I = steps[active].icon;
              return <I className="w-16 h-16" strokeWidth={1.4} />;
            })()}
          </motion.div>

          <div>
            <h2 className="font-display font-bold text-5xl">{steps[active].title}</h2>
            <p className="text-white/85 mt-3 max-w-md">{steps[active].desc}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
