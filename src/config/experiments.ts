export interface Experiment {
  title: string;
  tag: string;
  color: string;
  textColor: string;
  tagColor: string;
  borderColor: string;
}

export const experiments: Experiment[] = [
  { 
    title: "Magnetic Cursor", 
    tag: "Motion", 
    color: "bg-brand-orange",
    textColor: "text-white",
    tagColor: "bg-white/20 text-white",
    borderColor: "border-white/30"
  },
  { 
    title: "WebGL Shader Grid", 
    tag: "Three.js", 
    color: "bg-brand-blue",
    textColor: "text-white",
    tagColor: "bg-white/20 text-white",
    borderColor: "border-white/30"
  },
  { 
    title: "Type-driven UI", 
    tag: "Engineering", 
    color: "bg-brand-ink",
    textColor: "text-white dark:text-primary-foreground",
    tagColor: "bg-white/20 dark:bg-muted text-white dark:text-primary-foreground",
    borderColor: "border-white/30 dark:border-primary-foreground/30"
  },
  { 
    title: "Edge AI Inference", 
    tag: "AI", 
    color: "bg-foreground",
    textColor: "text-white dark:text-primary-foreground",
    tagColor: "bg-white/20 dark:bg-muted text-white dark:text-primary-foreground",
    borderColor: "border-white/30 dark:border-primary-foreground/30"
  },
  { 
    title: "Spring Physics Sheet", 
    tag: "Motion", 
    color: "bg-brand-orange",
    textColor: "text-white",
    tagColor: "bg-white/20 text-white",
    borderColor: "border-white/30"
  },
  { 
    title: "Generative Logos", 
    tag: "Branding", 
    color: "bg-brand-blue",
    textColor: "text-white",
    tagColor: "bg-white/20 text-white",
    borderColor: "border-white/30"
  },
];
