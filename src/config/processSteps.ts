import type { LucideIcon } from "lucide-react";
import { Compass, PenTool, Cpu, Rocket } from "lucide-react";

export interface ProcessStep {
  n: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
  textColor: string;
  circleClass: string;
  iconColor: string;
}

export const steps: ProcessStep[] = [
  { 
    n: "01", 
    title: "Discover", 
    desc: "We map the terrain — users, market, constraints.", 
    icon: Compass, 
    color: "bg-brand-blue",
    textColor: "text-white",
    circleClass: "bg-white",
    iconColor: "text-brand-blue"
  },
  { 
    n: "02", 
    title: "Design", 
    desc: "Interfaces drafted as systems, not screens.", 
    icon: PenTool, 
    color: "bg-brand-orange",
    textColor: "text-white",
    circleClass: "bg-white",
    iconColor: "text-brand-orange"
  },
  { 
    n: "03", 
    title: "Engineer", 
    desc: "Type-safe, observable, ready to scale.", 
    icon: Cpu, 
    color: "bg-brand-ink",
    textColor: "text-white dark:text-primary-foreground",
    circleClass: "bg-white dark:bg-muted",
    iconColor: "text-brand-ink dark:text-brand-orange"
  },
  { 
    n: "04", 
    title: "Launch", 
    desc: "Ship, measure, iterate. Repeat.", 
    icon: Rocket, 
    color: "bg-foreground",
    textColor: "text-white dark:text-primary-foreground",
    circleClass: "bg-white dark:bg-muted",
    iconColor: "text-brand-ink dark:text-brand-blue"
  },
];
