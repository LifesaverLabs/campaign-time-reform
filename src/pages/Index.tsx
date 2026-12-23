import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { EvidenceSection } from "@/components/EvidenceSection";
import { SolutionSection } from "@/components/SolutionSection";
import { FirstAmendmentSection } from "@/components/FirstAmendmentSection";
import { LateEntrantsSection } from "@/components/LateEntrantsSection";
import { StandardsTeaser } from "@/components/StandardsTeaser";
import { FAQSection } from "@/components/FAQSection";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useScrollToHash } from "@/hooks/use-scroll-to-hash";

const Index = () => {
  useScrollToHash();

  return (
    <>
      <Helmet>
        <title>Save Us From Slog | Bounded Campaign Seasons for America</title>
        <meta 
          name="description" 
          content="Join the nonpartisan movement for bounded campaign seasons. The 40-week Gestation Season and 10% Rule can end endless campaigns and open doors for new civic leaders." 
        />
        <meta property="og:title" content="Save Us From Slog | End the Campaign Treadmill" />
        <meta property="og:description" content="Bounded campaign seasons. More time for real work. A fair shot for concentrated late entrants. #SaveUsFromSlog" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://SaveUsFromSlog.us" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Save Us From Slog" />
        <meta name="twitter:description" content="A nonpartisan push for bounded campaign seasons—no more than 10% of a term. #SaveUsFromSlog" />
        <link rel="canonical" href="https://SaveUsFromSlog.us" />
      </Helmet>
      
      <main className="min-h-screen">
        <Navigation />
        <HeroSection />
        <ProblemSection />
        <EvidenceSection />
        <SolutionSection />
        <FirstAmendmentSection />
        <LateEntrantsSection />
        <StandardsTeaser />
        <FAQSection />
        <GetInvolvedSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
