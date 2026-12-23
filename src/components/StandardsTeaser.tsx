import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function StandardsTeaser() {
  return (
    <section id="standards" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="card-elevated mx-auto max-w-4xl md:p-10">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Beyond shorter campaigns</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A shorter season is the start. We also suggest standards for what happens inside it, and for the work that
            follows:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-muted-foreground">
            <li>Ways for wise people working at small scale to be seen and heard.</li>
            <li>An end to judging who is "viable" by looks, sex, orientation, or faith.</li>
            <li>A fast way back up for parents who step away to raise children.</li>
            <li>Campaigns that leave people time to build.</li>
            <li>Debates that solve problems, with fresh questions.</li>
            <li>Live fact checking that everyone can see.</li>
            <li>Honest forecasts of what a policy will change, side effects included.</li>
            <li>Design standards for countries.</li>
          </ul>
          <Button variant="accent" size="lg" className="mt-6" asChild>
            <Link to="/standards">Read the standards</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
