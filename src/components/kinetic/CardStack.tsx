import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Globe, Layers, Sparkles, Code2, X, Heart } from "lucide-react";

const cards = [
  { id: 1, label: "01 / STRATEGY", title: "Product Vision", desc: 'Defining the "What" before the "How".', color: "bg-brand-orange", accentTop: "bg-brand-blue", icon: Globe },
  { id: 2, label: "02 / DESIGN", title: "Systems Thinking", desc: "Interfaces engineered for clarity.", color: "bg-brand-ink", accentTop: "bg-brand-orange", icon: Layers },
  { id: 3, label: "03 / MOTION", title: "Kinetic Detail", desc: "Choreographed micro-interactions.", color: "bg-brand-blue", accentTop: "bg-brand-ink", icon: Sparkles },
  { id: 4, label: "04 / BUILD", title: "Production Code", desc: "Type-safe. Performant. Shipped.", color: "bg-foreground", accentTop: "bg-brand-orange", icon: Code2 },
];

export const CardStack = () => {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<number[]>([]);

  const next = () => setIndex((i) => (i + 1) % cards.length);
  const card = cards[index];
  const Icon = card.icon;
  const isLiked = liked.includes(card.id);

  return (
    <div className="relative w-full max-w-[420px] aspect-[4/5] mx-auto">
      {/* stacked peek cards */}
      <div className={`absolute inset-x-6 -top-3 h-6 rounded-t-3xl ${cards[(index + 1) % cards.length].color} opacity-90`} />
      <div className={`absolute inset-x-10 -top-6 h-6 rounded-t-3xl ${cards[(index + 2) % cards.length].color} opacity-60`} />

      <AnimatePresence mode="wait">
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -60, rotate: 4, transition: { duration: 0.35 } }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          whileHover={{ y: -6, rotate: 1 }}
          className={`absolute inset-0 ${card.color} rounded-[2rem] p-8 flex flex-col shadow-float overflow-hidden`}
        >
          <div className={`absolute top-0 inset-x-8 h-1.5 rounded-b ${card.accentTop}`} />

          <div className="font-mono text-[11px] tracking-[0.2em] text-white/80">{card.label}</div>

          <div className="flex-1 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="w-32 h-32 rounded-full bg-white flex items-center justify-center"
            >
              <Icon className="w-12 h-12" style={{ color: `hsl(var(--brand-${card.id === 2 ? "orange" : card.id === 3 ? "ink" : card.id === 4 ? "blue" : "orange"}))` }} strokeWidth={1.5} />
            </motion.div>
          </div>

          <div className="text-white">
            <h3 className="font-display text-3xl font-bold">{card.title}</h3>
            <p className="text-white/85 mt-1">{card.desc}</p>
          </div>

          <div className="absolute bottom-6 right-6 flex gap-2">
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLiked((l) => (l.includes(card.id) ? l.filter((x) => x !== card.id) : [...l, card.id]))}
              className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition"
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-white" : ""}`} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
