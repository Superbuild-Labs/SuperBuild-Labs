import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, MessageCircle, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

const ContactDialogContent = () => (
  <DialogContent className="sm:max-w-md bg-background border-border rounded-2xl">
    <DialogHeader>
      <div className="eyebrow mb-3">Get in touch</div>
      <DialogTitle className="font-display text-3xl tracking-[-0.03em]">
        Let's build something.
      </DialogTitle>
      <DialogDescription className="text-muted-foreground">
        Tell us about your project — we'll get back within 24 hours.
      </DialogDescription>
    </DialogHeader>

    <div className="mt-4 space-y-3">
      <a
        href="mailto:hello@kinetic.studio"
        className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-muted transition-colors group"
      >
        <div className="w-10 h-10 rounded-full bg-brand-ink text-primary-foreground flex items-center justify-center">
          <Mail className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Email</div>
          <div className="font-medium">hello@kinetic.studio</div>
        </div>
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>

      <a
        href="tel:+11234567890"
        className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-muted transition-colors group"
      >
        <div className="w-10 h-10 rounded-full bg-brand-ink text-primary-foreground flex items-center justify-center">
          <Phone className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Call</div>
          <div className="font-medium">+1 (123) 456 7890</div>
        </div>
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>

      <div className="flex items-center gap-3 p-4 rounded-xl border border-border">
        <div className="w-10 h-10 rounded-full bg-brand-ink text-primary-foreground flex items-center justify-center">
          <MapPin className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Studio</div>
          <div className="font-medium">Bangalore · Remote worldwide</div>
        </div>
      </div>
    </div>
  </DialogContent>
);

export const CTABar = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Bottom centered CTA bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 24 }}
        className="fixed bottom-4 sm:bottom-8 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none"
      >
        <div className="pointer-events-auto bg-brand-ink text-primary-foreground rounded-full pl-8 sm:pl-10 pr-2 py-2 flex items-center gap-6 sm:gap-10 shadow-float">
          <span className="text-base sm:text-lg font-medium hidden sm:block">
            Ready to build the future of your product?
          </span>
          <span className="text-sm font-medium sm:hidden">Ready to build?</span>
          <DialogTrigger asChild>
            <button
              aria-label="Start a project — open contact dialog"
              className="group relative overflow-hidden bg-secondary text-secondary-foreground rounded-full px-6 sm:px-8 py-4 sm:py-5 text-xs sm:text-sm font-bold tracking-[0.18em] flex items-center gap-2 border border-white/30 hover:border-white/70 hover:text-primary-foreground hover:bg-white/10 hover:backdrop-blur-xl hover:shadow-[inset_0_1px_0_0_hsl(0_0%_100%/0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink transition-all duration-300"
            >
              <span className="relative z-10">START A PROJECT</span>
              <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </DialogTrigger>
        </div>
      </motion.div>

      {/* Floating contact button — bottom right corner */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 24 }}
        className="fixed right-4 sm:right-7 bottom-20 sm:bottom-8 z-40"
      >
        <DialogTrigger asChild>
          <button
            aria-label="Contact us"
            className="group relative w-14 h-14 rounded-full bg-brand-ink text-primary-foreground flex items-center justify-center shadow-float hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-transform duration-300"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span className="absolute bottom-full mb-3 right-0 px-3 py-1.5 rounded-full bg-brand-ink text-primary-foreground text-xs font-mono uppercase tracking-[0.18em] whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
              Contact us
            </span>
            <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping opacity-60" aria-hidden="true" />
          </button>
        </DialogTrigger>
      </motion.div>

      <ContactDialogContent />
    </Dialog>
  );
};
