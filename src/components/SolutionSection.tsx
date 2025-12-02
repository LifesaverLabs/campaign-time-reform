import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Baby, Percent, Calendar } from "lucide-react";

export function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solution" className="section-padding bg-background" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            <Lightbulb size={16} />
            The Solution
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            The Gestation Season & 10% Rule
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Simple, humane guardrails that respect both free speech and the public's need 
            for focused leaders.
          </p>
        </motion.div>

        {/* Core Metaphor */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="relative p-8 md:p-12 rounded-2xl bg-primary text-primary-foreground overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
              <Baby className="w-full h-full" strokeWidth={0.5} />
            </div>
            <div className="relative z-10">
              <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold leading-relaxed mb-6">
                "It shouldn't take longer to run for office than it takes to bring a child into the world."
              </blockquote>
              <p className="text-primary-foreground/80 text-lg">
                The 40-week gestation period—the time it takes a woman to carry a pregnancy to term—becomes 
                our biological metaphor for the maximum duration of a presidential campaign.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Two Pillars */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card-elevated"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-xl bg-accent/10">
                <Percent className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  The 10% Rule
                </h3>
                <p className="text-muted-foreground">For all offices</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              No one should need to burn more than about <strong className="text-foreground">10% of a term</strong> on 
              active campaigning for that term or the next.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>4-year term = ~4.8 months maximum</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>2-year term = ~2.4 months maximum</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">→</span>
                <span>6-year term = ~7.2 months maximum</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card-elevated"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-xl bg-accent/10">
                <Calendar className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  40-Week Gestation Season
                </h3>
                <p className="text-muted-foreground">For the highest offices</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For the President and highest 4-year offices, we round up and "snap" to a biological metaphor: 
              <strong className="text-foreground"> a maximum of 40 weeks</strong> (about 9 months + 1 week).
            </p>
            <div className="p-4 rounded-lg bg-secondary/50 border-l-4 border-accent">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Example:</strong> Florida's 2026 gubernatorial race. 
                The last day to qualify is June 12, 2026. From then until November 2026 is about 
                4 months and 22 days—roughly 9.86% of a 4-year term.
              </p>
            </div>
          </motion.div>
        </div>

        {/* State Implementation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-muted-foreground">
            States can implement similar caps based on their term lengths and filing calendars. 
            Registration deadlines and ballot access rules can be tuned so that active, official 
            campaigning only begins within a tightly bounded window.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
