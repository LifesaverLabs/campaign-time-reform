import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { DoorOpen, Code, Stethoscope, GraduationCap, Home, Newspaper, Hammer, Users, Sparkles } from "lucide-react";

const lockedOut = [
  { icon: Hammer, label: "Builders & Engineers" },
  { icon: GraduationCap, label: "Researchers & Teachers" },
  { icon: Stethoscope, label: "Clinicians & Healers" },
  { icon: Home, label: "Caregivers & Parents" },
  { icon: Newspaper, label: "Journalists" },
  { icon: Code, label: "Civic Technologists" },
  { icon: Users, label: "Community Organizers" },
  { icon: Sparkles, label: "Lifelong Learners" },
];

export function LateEntrantsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="late-entrants" className="section-padding bg-background" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            <DoorOpen size={16} />
            Opening Doors
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Concentrated Late Entrants
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Multi-year campaign slogs lock out entire categories of potential leaders—people who have been
            <strong> too busy doing the work</strong> to spend years on a campaign treadmill.
          </p>
        </motion.div>

        {/* Who's Locked Out */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="font-display text-xl font-semibold text-center text-foreground mb-6">
            Who Gets Locked Out by the Slog?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {lockedOut.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="flex flex-col items-center p-4 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-soft transition-all duration-300"
              >
                <item.icon className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm font-medium text-foreground text-center">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* The Journalist Example */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="highlight-box">
            <h4 className="font-display text-lg font-semibold text-foreground mb-3">
              Consider: Ethics-Driven Journalists
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Journalists tend to be exceptionally well-informed on public questions and quite creative, but
              cash-flow-constrained and unable to sacrifice two years of labor time on a hope and a prayer. This applies
              internationally too—in places like Mexico, where ethics-driven journalists, if given an opening to
              campaign under terms they can afford, tend to be extremely brave anticorruption campaigners who could
              probably do an amazing job confronting and dismantling organized crime.
            </p>
          </div>
        </motion.div>

        {/* Cities of Code */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="card-elevated">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">"Cities of Code and Speech"</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Shorter, bounded campaign windows make room for candidates who have been busy
              <strong className="text-foreground"> doing the work</strong>—governing, building, coding, teaching,
              healing—and teams that show up with well-developed policy architectures, prototypes, and simulations built
              largely outside campaign season.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The result is a self-reinforcing duopoly: only those already inside the professional political class, or
              those with structures willing to let them shirk their main job for years, can realistically compete. The
              slog becomes not just a habit but a <strong className="text-foreground">gatekeeping device</strong> that
              blocks "concentrated late entrants" who might otherwise offer better ideas and better work.
            </p>
          </div>
        </motion.div>

        {/* Inspirational Call-out */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <div className="inline-block p-8 md:p-12 rounded-2xl bg-primary text-primary-foreground max-w-3xl">
            <blockquote className="font-display text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed">
              "We want more of the nation's 3,000,000+ very⁵most effective civic minds to be able to enter the arena
              without burning precious years on a campaign treadmill, and greatly expand our count of very⁵most creative
              and effective civics."
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
