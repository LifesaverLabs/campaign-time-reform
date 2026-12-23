import { Twitter, Facebook, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const shareUrl = "https://SaveUsFromSlog.us";
  const shareText = "Let's end the campaign slog. #SaveUsFromSlog";

  const socialLinks = [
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
    <footer className="bg-foreground text-background py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold mb-3">#SaveUsFromSlog</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              A nonpartisan civic idea for bounded campaign seasons. Not an endorsement 
              of any specific candidate or party.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#problem" className="text-background/70 hover:text-accent transition-colors">
                  The Problem
                </a>
              </li>
              <li>
                <a href="/#solution" className="text-background/70 hover:text-accent transition-colors">
                  The Solution
                </a>
              </li>
              <li>
                <a href="/standards" className="text-background/70 hover:text-accent transition-colors">
                  Standards
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-background/70 hover:text-accent transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/#get-involved" className="text-background/70 hover:text-accent transition-colors">
                  Get Involved
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-3">Share the Movement</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-background/10 hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label={`Share on ${link.name}`}
                >
                  <link.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
          <p>© {currentYear} #SaveUsFromSlog. A nonpartisan civic initiative.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-background transition-colors">Contact</a>
            <a href="#" className="hover:text-background transition-colors">Privacy</a>
            <a href="#" className="hover:text-background transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
