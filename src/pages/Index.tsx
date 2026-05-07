import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar, type Section } from "@/components/kinetic/Navbar";
import { CTABar } from "@/components/kinetic/CTABar";
import { IndexPage } from "@/components/kinetic/IndexPage";
import { WorkPage } from "@/components/kinetic/WorkPage";
import { ProcessPage } from "@/components/kinetic/ProcessPage";
import { LabPage } from "@/components/kinetic/LabPage";

const Index = () => {
  const [section, setSection] = useState<Section>("index");

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar active={section} onChange={setSection} />

      <AnimatePresence mode="wait">
        <motion.div
          key={section}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }}
        >
          {section === "index" && (
            <IndexPage onNavigateToWork={() => setSection("work")} />
          )}
          {section === "work" && <WorkPage />}
          {section === "process" && <ProcessPage />}
          {section === "lab" && <LabPage />}
        </motion.div>
      </AnimatePresence>

      <CTABar />
    </main>
  );
};

export default Index;
