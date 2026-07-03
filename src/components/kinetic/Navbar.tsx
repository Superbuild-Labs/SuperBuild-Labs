import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export type Section = "index" | "work" | "process" | "lab";

const items: { id: Section; label: string }[] = [
  { id: "index", label: "Index" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "lab", label: "Lab" },
];

export const Navbar = ({ active, onChange }: { active: Section; onChange: (s: Section) => void }) => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);

      if (y > lastY.current && y > 60) {
        // Scrolling down — hide
        setHidden(true);
      } else {
        // Scrolling up — show
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ type: "spring", stiffness: 340, damping: 36 }}
      className={`fixed top-0 inset-x-0 z-40 px-4 sm:px-6 md:px-12 pt-4 pb-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0 transition-colors duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background"
      }`}
    >
      <button onClick={() => onChange("index")} className="text-left shrink-0">
        <div className="font-display font-bold text-xl md:text-2xl tracking-tight">Kinetic</div>
        <div className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.25em] text-muted-foreground mt-0.5">
          SYSTEMS & AESTHETICS
        </div>
      </button>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <nav className="bg-card rounded-full p-1 sm:p-1.5 shadow-card border border-border flex items-center">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChange(item.id)}
                className="relative px-3 sm:px-5 md:px-7 py-2 sm:py-2.5 text-xs sm:text-sm font-medium z-10 transition-colors whitespace-nowrap"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-brand-ink rounded-full -z-10"
                  />
                )}
                <span className={isActive ? "text-primary-foreground" : "text-foreground/80 hover:text-foreground"}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </motion.header>
  );
};
