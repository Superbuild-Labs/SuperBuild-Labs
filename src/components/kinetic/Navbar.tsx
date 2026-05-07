import { motion } from "framer-motion";

export type Section = "index" | "work" | "process" | "lab";

const items: { id: Section; label: string }[] = [
  { id: "index", label: "Index" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "lab", label: "Lab" },
];

export const Navbar = ({ active, onChange }: { active: Section; onChange: (s: Section) => void }) => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 px-6 md:px-12 pt-6 flex items-start justify-between">
      <button onClick={() => onChange("index")} className="text-left">
        <div className="font-display font-bold text-2xl tracking-tight">KINETIC</div>
        <div className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground mt-1">
          SYSTEMS &amp; AESTHETICS
        </div>
      </button>

      <nav className="bg-card/90 backdrop-blur-md rounded-full p-1.5 shadow-card border border-border flex items-center relative">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="relative px-5 md:px-7 py-2.5 text-sm font-medium z-10 transition-colors"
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
    </header>
  );
};
