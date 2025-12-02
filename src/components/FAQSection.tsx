import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Does this ban anyone from speaking early?",
    answer:
      "No. The First Amendment protects your right to speak, publish, and organize politically at any time. This reform changes when campaigns can be officially registered with election authorities—not when people can express their views. You can advocate for ideas, build coalitions, and develop policy positions year-round. What changes is that formal, FEC- or State-registered campaign status is only available during the matching permitted Gestation Season. You can run as an 'unregistered and unsanctioned' candidate on a 1st Amendment false start, but you'll have to say to people you're doing so, and they might not feel obliged to pay attention to your speechmaking and calmunity⁵ plans until you get registered and sanctioned after Gestation formally starts.",
  },
  {
    question: "Could this work at the state level?",
    answer:
      "Yes—and in some ways, state-level implementation may be easier. States already control ballot access rules and filing deadlines. By aligning these with the ≤10% of term principle, states can create bounded campaign windows without federal action. For example, if a state's gubernatorial filing deadline is June 12 for a November election, active campaigning is naturally limited to roughly 5 months.",
  },
  {
    question: "Is this partisan?",
    answer:
      "No. The campaign slog affects candidates and voters across the political spectrum. All minor, medium, and major parties suffer from exhaustion, divided attention among officeholders, and the filtering out of potential candidates who can't afford multi-year campaigns. #SaveUsFromSlog is a nonpartisan, good-government reform that would benefit republican democracy regardless of which party's candidates are running.",
  },
  {
    question: "How does this compare to the British model?",
    answer:
      "The United Kingdom limits formal parliamentary election campaigns to roughly 5 weeks. While the U.S. system is structurally different, Britain's experience proves that serious democratic deliberation can happen in a compressed timeframe. British voters manage to evaluate candidates, attend debates, and make informed choices—all without years of pre-campaign positioning. The 40-week Gestation Season is actually more generous than most parliamentary democracies.",
  },
  {
    question: "What about incumbents who are already in office?",
    answer:
      "This reform particularly helps current officeholders focus on their actual jobs. Under the current system, governors, senators, and representatives often spend half their terms focused on re-election. With bounded campaign seasons, they can dedicate the vast majority of their terms to governing (protecting life, liberty⁵,  property⁵, and the pursuit of happy⁵, satisficing, flourishing calmunity eudaemonia)—and voters can evaluate them on their actual record, not their campaigning skills.",
  },
  {
    question: "Won't rich candidates just campaign unofficially?",
    answer:
      "They can try, but they'd have to label themselves as 'unsanctioned and unregistered candidates.' This creates a significant legitimacy gap and raise questions and attentional resource concerns. More importantly, shorter official seasons level the playing field: a well-prepared late entrant with strong ideas can compete against someone who's been glad-handing at high volume demagogically for two years. The slog currently advantages those with resources for long campaigns; bounded seasons reward substance over campaign grind stamina.",
  },
  {
    question: "What's a 'concentrated late entrant'?",
    answer:
      "A concentrated late entrant is someone who enters a race closer to Election Day—not because they're unprepared, but because they've been busy doing meaningful work: governing, building, researching, teaching, healing, or raising families. They arrive with serious ideas, real experience, and often well-developed 'cities of code and speech' (policy architectures, prototypes, etc.) built outside the campaign context. The current slog locks these people out.",
  },
  {
    question: "Will this make calmunity⁵ campaigns less forbiddingly expensive to enter?",
    answer:
      "We sure hope so—but bounded seasons alone won't fully solve campaign finance. More law is needed to shift the equilibrium of campaign costs: less steric hindrance from incumbent advantages, fewer exhausting fundraising marathons, lower transaction costs, and genuinely affordable paths to running a calmpleat winning campaign. Lawrence Lessig has dedicated much of his career to campaign finance reform and deserves to be launched into office—even briefly—or delegated real authority to reframe these fundamentals. Meanwhile, Lifesaver Labs holds a principled goal of demonstrating that a Precedential Campaign can be run successfully⁵ on only $18,000 USD (inflation-adjusted) in seed funds, supplemented by calmunity⁵ small-dollar donations capped at $36 (inflation-adjusted). The premise: well-framed ideas, promising original plans, authentic public and personal character, and adaptive, good, and true policy premortem collections attract their own organic support—without needing to pay for paid advertising. If bounded seasons reduce the slog, they also reduce the burn rate, making this vision more achievable for all kinds of changemakers.",
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            <HelpCircle size={16} />
            FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Common questions about bounded campaign seasons and how this reform would work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-soft transition-shadow"
              >
                <AccordionTrigger className="text-left font-display text-lg font-semibold text-foreground hover:text-primary py-5 [&[data-state=open]>svg]:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
