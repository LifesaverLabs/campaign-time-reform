import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Clock, Baby, DoorOpen } from "lucide-react";
import logo from "@/assets/save-us-from-slog-logo-2.webp";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--civic-blue-light)) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, hsl(var(--amber) / 0.3) 0%, transparent 50%)`,
        }} />
      </div>

      {/* Floating Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.15, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute top-1/4 left-[10%] text-primary-foreground"
      >
        <Clock size={80} strokeWidth={1} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.15, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute top-1/3 right-[15%] text-primary-foreground"
      >
        <Baby size={60} strokeWidth={1} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.15, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-1/4 left-[20%] text-primary-foreground"
      >
        <DoorOpen size={70} strokeWidth={1} />
      </motion.div>

      <div className="section-container relative z-10 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <img 
              src={logo} 
              alt="Save Us From Slog - A fist breaking free from an anchor and chains, with a golden phoenix rising" 
              className="w-80 sm:w-[28rem] md:w-[36rem] lg:w-[42rem] mx-auto"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-accent bg-accent/10 rounded-full border border-accent/30">
              A Nonpartisan Civic Reform Initiative
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 tracking-tight text-balance"
          >
            Save Us From the{" "}
            <span className="text-accent">Campaign Slog</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-primary-foreground/80 mb-4 font-body font-medium"
          >
            Bounded campaign seasons. More time for real work.{" "}
            <br className="hidden sm:block" />
            A fair shot for concentrated late entrants.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base md:text-lg text-primary-foreground/60 mb-10 max-w-2xl mx-auto font-body"
          >
            #SaveUsFromSlog is a nonpartisan push to limit official campaign seasons 
            to a humane fraction of each term—so candidates can focus on governing, 
            building, and serving instead of endless campaigning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#solution">Read the Proposal</a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="#get-involved">Share #SaveUsFromSlog</a>
            </Button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            <div className="text-center p-4 rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-1">40</div>
              <div className="text-sm text-primary-foreground/70">Weeks Max Campaign</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-1">10%</div>
              <div className="text-sm text-primary-foreground/70">Of Term Rule</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-1">3M+</div>
              <div className="text-sm text-primary-foreground/70">Potential Civic Minds</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-2.5 bg-primary-foreground/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
