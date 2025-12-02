import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Users, Clock, Brain, Heart, DoorClosed } from "lucide-react";

const harms = [
  {
    icon: Brain,
    title: "Divided Attention",
    description: "Current officeholders split focus between governing and campaigning for years.",
  },
  {
    icon: Heart,
    title: "Family Time Lost",
    description: "Years of precious time with families and communities sacrificed to the slog.",
  },
  {
    icon: Users,
    title: "Voter Fatigue",
    description: "Endless campaign cycles breed cynicism and disengagement from civic life.",
  },
  {
    icon: DoorClosed,
    title: "Gatekeeping",
    description: "Multi-year campaigns lock out those who can't pause their lives or careers.",
  },
];

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="problem" className="section-padding bg-background" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-amber-dark bg-amber/10 rounded-full mb-4">
            <AlertTriangle size={16} />
            The Problem
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Parkinson's Law of Campaigns
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Campaign seasons expand to fill all available time—consuming years of candidates' lives 
            and distracting them from the real work of governing and serving.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="card-elevated">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-lg bg-primary/10">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  The Endless Cycle
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  U.S. presidential and gubernatorial campaigns have stretched to <strong>2–4 years</strong>. 
                  This diverts attention from governing, civic projects, research, business, families, 
                  and communities. These are generally high-potential people who could be building things, 
                  governing, serving, researching, inventing, or strengthening their communities. 
                  Instead, they're trapped in a long, repetitive ritual of glad-handing and stump speeches, 
                  giving essentially the same speech on endless repeat.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-muted-foreground leading-relaxed">
                Multiply that divided attention across multiple offices and multiple cycles, 
                and you get a country where the people we most rely on for focused public work 
                are structurally nudged into years of distraction, travel, and repetition. 
                Their families also pay a long, quiet cost in missed time and presence.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {harms.map((harm, index) => (
            <motion.div
              key={harm.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-soft transition-all duration-300">
                <div className="p-3 rounded-lg bg-secondary w-fit mb-4 group-hover:bg-accent/10 transition-colors">
                  <harm.icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {harm.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {harm.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
