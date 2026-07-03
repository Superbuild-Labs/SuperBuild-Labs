import { motion, AnimatePresence, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { useState } from "react";
import { Globe, Layers, Sparkles, Code2, X, Heart } from "lucide-react";

const cards = [
  { 
    id: 1, 
    label: "01 / STRATEGY", 
    title: "Product Vision", 
    desc: 'Defining the "What" before the "How".', 
    color: "bg-brand-orange", 
    accentTop: "bg-brand-blue", 
    icon: Globe,
    textColor: "text-white",
    labelColor: "text-white/80",
    circleClass: "bg-white",
    iconClass: "text-brand-blue",
    btnClass: "bg-white/20 hover:bg-white/30 text-white"
  },
  { 
    id: 2, 
    label: "02 / DESIGN", 
    title: "Systems Thinking", 
    desc: "Interfaces engineered for clarity.", 
    color: "bg-brand-ink", 
    accentTop: "bg-brand-orange", 
    icon: Layers,
    textColor: "text-white dark:text-primary-foreground",
    labelColor: "text-white/80 dark:text-primary-foreground/75",
    circleClass: "bg-white dark:bg-muted",
    iconClass: "text-brand-orange",
    btnClass: "bg-white/20 dark:bg-muted hover:bg-white/30 dark:hover:bg-muted/80 text-white dark:text-primary-foreground"
  },
  { 
    id: 3, 
    label: "03 / MOTION", 
    title: "Kinetic Detail", 
    desc: "Choreographed micro-interactions.", 
    color: "bg-brand-blue", 
    accentTop: "bg-brand-ink", 
    icon: Sparkles,
    textColor: "text-white",
    labelColor: "text-white/80",
    circleClass: "bg-white",
    iconClass: "text-brand-ink dark:text-brand-blue",
    btnClass: "bg-white/20 hover:bg-white/30 text-white"
  },
  { 
    id: 4, 
    label: "04 / BUILD", 
    title: "Production Code", 
    desc: "Type-safe. Performant. Shipped.", 
    color: "bg-foreground", 
    accentTop: "bg-brand-orange", 
    icon: Code2,
    textColor: "text-white dark:text-primary-foreground",
    labelColor: "text-white/80 dark:text-primary-foreground/75",
    circleClass: "bg-white dark:bg-muted",
    iconClass: "text-brand-blue",
    btnClass: "bg-white/20 dark:bg-muted hover:bg-white/30 dark:hover:bg-muted/80 text-white dark:text-primary-foreground"
  },
];

const SWIPE_THRESHOLD = 80;

function DraggableCard({
  card,
  onSwipe,
  onLike,
  isLiked,
}: {
  card: (typeof cards)[0];
  onSwipe: (dir: "left" | "right") => void;
  onLike: () => void;
  isLiked: boolean;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-14, 0, 14]);
  // Subtle overlay tint: red on left drag, green on right drag
  const leftOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [0.25, 0]);
  const rightOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 0.25]);

  const Icon = card.icon;

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      onSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      className={`absolute inset-0 ${card.color} rounded-[2rem] p-8 flex flex-col shadow-float overflow-hidden cursor-grab active:cursor-grabbing select-none`}
    >
      {/* Accent stripe */}
      <div className={`absolute top-0 inset-x-8 h-1.5 rounded-b ${card.accentTop}`} />

      {/* Drag hint overlays */}
      <motion.div style={{ opacity: leftOpacity }} className="absolute inset-0 bg-red-500 rounded-[2rem] pointer-events-none z-20" />
      <motion.div style={{ opacity: rightOpacity }} className="absolute inset-0 bg-green-400 rounded-[2rem] pointer-events-none z-20" />

      <div className={`font-mono text-[11px] tracking-[0.2em] ${card.labelColor} relative z-10`}>{card.label}</div>

      <div className="flex-1 flex items-center justify-center relative z-10">
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`w-32 h-32 rounded-full ${card.circleClass} flex items-center justify-center`}
        >
          <Icon
            className={`w-12 h-12 ${card.iconClass}`}
            strokeWidth={1.5}
          />
        </motion.div>
      </div>

      <div className={`${card.textColor} relative z-10`}>
        <h3 className="font-display text-3xl font-bold">{card.title}</h3>
        <p className="opacity-85 mt-1">{card.desc}</p>
      </div>

      {/* Action buttons */}
      <div className="absolute bottom-6 right-6 flex gap-2 z-10">
        <button
          onClick={(e) => { e.stopPropagation(); onSwipe("left"); }}
          className={`w-11 h-11 rounded-full ${card.btnClass} backdrop-blur flex items-center justify-center transition`}
        >
          <X className="w-4 h-4" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onLike(); onSwipe("right"); }}
          className={`w-11 h-11 rounded-full ${card.btnClass} backdrop-blur flex items-center justify-center transition`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
        </button>
      </div>
    </motion.div>
  );
}

export const CardStack = () => {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<number[]>([]);
  const [exitX, setExitX] = useState<number>(0);

  const card = cards[index];
  const isLiked = liked.includes(card.id);

  const handleSwipe = (dir: "left" | "right") => {
    setExitX(dir === "left" ? -500 : 500);
    setTimeout(() => {
      setIndex((i) => (i + 1) % cards.length);
      setExitX(0);
    }, 10);
  };

  const handleLike = () => {
    setLiked((l) => (l.includes(card.id) ? l.filter((x) => x !== card.id) : [...l, card.id]));
  };

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[420px] aspect-[4/5] mx-auto">
      {/* Stacked peek cards */}
      <div className={`absolute inset-x-6 -top-3 h-6 rounded-t-3xl ${cards[(index + 1) % cards.length].color} opacity-90`} />
      <div className={`absolute inset-x-10 -top-6 h-6 rounded-t-3xl ${cards[(index + 2) % cards.length].color} opacity-60`} />

      <AnimatePresence mode="wait">
        <motion.div
          key={card.id}
          className="absolute inset-0"
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 24 } }}
          exit={{
            opacity: 0,
            x: exitX,
            rotate: exitX < 0 ? -20 : 20,
            transition: { duration: 0.38, ease: "easeIn" },
          }}
        >
          <DraggableCard
            card={card}
            onSwipe={handleSwipe}
            onLike={handleLike}
            isLiked={isLiked}
          />
        </motion.div>
      </AnimatePresence>

      {/* Swipe hint */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-1.5">
        {cards.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              i === index ? "bg-foreground" : "bg-foreground/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
