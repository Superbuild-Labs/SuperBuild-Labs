import { motion } from "framer-motion";
import { useState } from "react";

const experiments = [
  { title: "Magnetic Cursor", tag: "Motion", color: "bg-brand-orange" },
  { title: "WebGL Shader Grid", tag: "Three.js", color: "bg-brand-blue" },
  { title: "Type-driven UI", tag: "Engineering", color: "bg-brand-ink" },
  { title: "Edge AI Inference", tag: "AI", color: "bg-foreground" },
  { title: "Spring Physics Sheet", tag: "Motion", color: "bg-brand-orange" },
  { title: "Generative Logos", tag: "Branding", color: "bg-brand-blue" },
];

export const LabPage = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="px-4 sm:px-6 md:px-12 pt-36 sm:pt-32 pb-32 sm:pb-48 max-w-[1500px] mx-auto">
      <div className="eyebrow mb-8">03 / THE LAB</div>
      <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-[9rem] lg:text-[11rem] leading-[0.9] text-balance tracking-[-0.05em]">
        Experiments in motion.
      </h1>
      <p className="text-base sm:text-xl md:text-2xl text-muted-foreground mt-6 sm:mt-8 max-w-2xl">
        Half-built ideas, prototypes, and creative dead-ends we keep shipping anyway.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mt-10 sm:mt-16">
        {experiments.map((e, i) => {
          const isHovered = hovered === i;
          return (
            <motion.div
              key={e.title}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              animate={{
                scale: hovered === null ? 1 : isHovered ? 1.04 : 0.97,
                opacity: hovered === null || isHovered ? 1 : 0.6,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className={`${e.color} text-white rounded-[1.75rem] p-6 aspect-square flex flex-col justify-between cursor-pointer relative overflow-hidden`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] opacity-80">/ {String(i + 1).padStart(2, "0")}</span>
                <span className="text-xs bg-white/20 backdrop-blur rounded-full px-3 py-1">{e.tag}</span>
              </div>

              <motion.div
                animate={{ rotate: isHovered ? 360 : 0 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full border-2 border-white/30"
              />
              <motion.div
                animate={{ rotate: isHovered ? -360 : 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full border-2 border-white/40"
              />

              <h3 className="font-display font-bold text-2xl relative z-10">{e.title}</h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
