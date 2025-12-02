import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, MessageSquare, FileCheck, AlertCircle } from "lucide-react";

export function FirstAmendmentSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="first-amendment" className="section-padding bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            <Scale size={16} />
            Constitutional Respect
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How It Respects the First Amendment
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            This reform focuses on <strong>administrative gating</strong>, not speech bans. Your right to speak is
            absolute. When the government recognizes your campaign is not.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Key Distinction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-12"
          >
            <div className="card-elevated border-l-4 border-green-500">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-6 h-6 text-green-600" />
                <h3 className="font-display text-lg font-semibold text-foreground">What Stays Free</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Speaking, publishing, and advocating politically year-round</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Organizing and building coalitions at any time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Developing policy ideas, prototypes, and "cities of code"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Criticizing government and expressing political opinions</span>
                </li>
              </ul>
            </div>

            <div className="card-elevated border-l-4 border-accent">
              <div className="flex items-center gap-3 mb-4">
                <FileCheck className="w-6 h-6 text-accent" />
                <h3 className="font-display text-lg font-semibold text-foreground">What Changes</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">→</span>
                  <span>
                    FEC and matching State equivalents only accept candidate registrations during Gestation Season
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">→</span>
                  <span>
                    Pre-season campaigners must label themselves clearly until Gestation Season as unsanctioned and
                    unregistered
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">→</span>
                  <span>Formal campaign allowance status withheld until the window opens</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">→</span>
                  <span>
                    Public reminded by all of us that early actors and "1st Amendment false starts" are "unsanctioned
                    and unregistered"
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card-elevated"
          >
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">The Administrative Approach</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Filing Windows</h4>
                  <p className="text-muted-foreground">
                    The Federal Election Commission would refuse to accept candidate registrations for President before
                    the 40-week Gestation Season begins. States mirror this for all state elections including US House
                    and Senate seats with their own filing deadlines linked to the significantly more compact 10%
                    gestation window heuristic stricture, or, as decided, the Gestation Limit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Clear Labeling</h4>
                  <p className="text-muted-foreground">
                    Any person or group trying to campaign before the official window must describe themselves in all
                    unofficial or official appearances and materials as an{" "}
                    <strong>"unsanctioned and unregistered" candidate or candidate group.</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Public Awareness</h4>
                  <p className="text-muted-foreground">
                    The People and the press are reminded that these early actors are pressing their luck outside the
                    formal season and should be evaluated as such.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-lg bg-accent/5 border border-accent/20 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">The key insight:</strong> We don't outlaw speech, but we withhold
                legal recognition and formal campaign status until the Gestation Season starts. This shifts norms
                without silencing anyone.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
