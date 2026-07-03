import handloomImg from "@/assets/work-handloom.webp";
import vibesImg from "@/assets/work-vibes.webp";
import kalanjaliImg from "@/assets/work-kalanjali.webp";
import streetkultImg from "@/assets/work-streetkult.webp";
import eleveImg from "@/assets/work-eleve.webp";

export interface Project {
  title: string;
  year: number;
  desc: string;
  tags: string[];
  color: string;
  text: string;
  img: string;
  url: string;
}

export const filters = ["All Work", "Branding", "Strategy", "Design", "Engineering"] as const;

export const projects: Project[] = [
  {
    title: "The Loom",
    year: 2025,
    desc: "Heirloom textile commerce — a curation of master-woven Indian fabrics.",
    tags: ["Branding", "Design", "Engineering"],
    color: "bg-brand-blue",
    text: "text-white",
    img: handloomImg,
    url: "https://handloom-one.vercel.app/",
  },
  {
    title: "VIBES",
    year: 2025,
    desc: "Gen Z fashion. Indian Soul. Streetwear, statement pieces, party fits for 18–25.",
    tags: ["Branding", "Design"],
    color: "bg-brand-ink",
    text: "text-white",
    img: vibesImg,
    url: "https://gen-stylz.vercel.app/",
  },
  {
    title: "Kalanjali",
    year: 2025,
    desc: "Handwoven heirloom couture — sarees, lehengas and slow-stitched kurtas.",
    tags: ["Strategy", "Design", "Engineering"],
    color: "bg-brand-orange",
    text: "text-white",
    img: kalanjaliImg,
    url: "https://botique-8m8e.vercel.app/",
  },
  {
    title: "Street_Kult",
    year: 2024,
    desc: "Raw urban essentials. A streetwear drop platform for the underground.",
    tags: ["Branding", "Engineering"],
    color: "bg-foreground",
    text: "text-white",
    img: streetkultImg,
    url: "https://street-kult.vercel.app/",
  },
  {
    title: "ELĒVE",
    year: 2024,
    desc: "Quiet luxury, perfectly minimal. A refined storefront for considered pieces.",
    tags: ["Strategy", "Design"],
    color: "bg-muted",
    text: "text-foreground",
    img: eleveImg,
    url: "https://clothing-store-minimalistic.vercel.app/",
  },
];
