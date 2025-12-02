import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Share2, Download, FileText, Twitter, Facebook, Linkedin, Mail, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export function GetInvolvedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      toast({
        title: "Thanks for signing up!",
        description: "We'll keep you updated on the #SaveUsFromSlog movement.",
      });
    }
  };

  const shareUrl = "https://SaveUsFromSlog.us";
  const shareText = "Let's end the campaign slog. Support bounded campaign seasons—no more than 10% of a term, with a 40-week Gestation Season cap. #SaveUsFromSlog";

  const shareLinks = [
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "Email",
      icon: Mail,
      url: `mailto:?subject=${encodeURIComponent("Save Us From the Campaign Slog")}&body=${encodeURIComponent(shareText + "\n\n" + shareUrl)}`,
    },
  ];

  return (
    <section id="get-involved" className="section-padding bg-primary" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-accent bg-accent/20 rounded-full mb-4">
            <Share2 size={16} />
            Take Action
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Get Involved
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Help spread the word about bounded campaign seasons. Every share, every conversation helps.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="p-8 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
              <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
                Share #SaveUsFromSlog
              </h3>
              <p className="text-primary-foreground/70 mb-6">
                Talk to friends, local officials, and civic groups about bounded campaign seasons.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {shareLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground transition-colors"
                  >
                    <link.icon size={18} />
                    <span className="text-sm font-medium">{link.name}</span>
                  </a>
                ))}
              </div>

              <div className="space-y-3">
                <Button variant="hero-outline" className="w-full justify-start gap-3" asChild>
                  <a href="#" onClick={(e) => { e.preventDefault(); toast({ title: "Coming soon!", description: "The one-page explainer PDF is being finalized." }); }}>
                    <Download size={18} />
                    Download One-Page Explainer (PDF)
                  </a>
                </Button>
                <Button variant="hero-outline" className="w-full justify-start gap-3" asChild>
                  <a href="#evidence">
                    <FileText size={18} />
                    View Data and Sources
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Email Signup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-8 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
              <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
                Stay Updated
              </h3>
              <p className="text-primary-foreground/70 mb-6">
                Sign up for occasional updates on the campaign reform movement. No spam, just substance.
              </p>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent"
                    required
                  />
                  <Button type="submit" variant="hero" className="w-full">
                    Sign Up for Updates
                  </Button>
                </form>
              ) : (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20 text-primary-foreground">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <span className="font-medium">Thanks! We'll be in touch.</span>
                </div>
              )}

              <p className="mt-4 text-xs text-primary-foreground/50">
                We respect your privacy and won't share your information.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
