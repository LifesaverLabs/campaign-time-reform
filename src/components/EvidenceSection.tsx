import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, XCircle } from "lucide-react";

const candidates = [
  { name: "Nikki Haley", date: "Feb 14, 2023", days: 630, years: 1.72, inOffice: false, office: "Former SC Gov" },
  { name: "Vivek Ramaswamy", date: "Feb 21, 2023", days: 623, years: 1.71, inOffice: false, office: "Entrepreneur" },
  { name: "Asa Hutchinson", date: "Apr 2, 2023", days: 583, years: 1.6, inOffice: false, office: "Former AR Gov" },
  { name: "Tim Scott", date: "May 22, 2023", days: 533, years: 1.46, inOffice: true, office: "U.S. Senator (SC)" },
  { name: "Ron DeSantis", date: "May 24, 2023", days: 531, years: 1.45, inOffice: true, office: "Governor of FL" },
  { name: "Chris Christie", date: "Jun 6, 2023", days: 518, years: 1.42, inOffice: false, office: "Former NJ Gov" },
  { name: "Doug Burgum", date: "Jun 7, 2023", days: 517, years: 1.42, inOffice: true, office: "Governor of ND" },
  { name: "Mike Pence", date: "Jun 7, 2023", days: 517, years: 1.42, inOffice: false, office: "Former VP" },
];

const chartData = candidates.map((c) => ({
  name: c.name.split(" ")[1],
  days: c.days,
  weeks: Math.round(c.days / 7),
  inOffice: c.inOffice,
}));

const GESTATION_WEEKS = 40;
const GESTATION_DAYS = 280;

export function EvidenceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="evidence" className="section-padding bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            Evidence
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            The 2024 Republican Primary
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Every candidate who made it onto an RNC primary debate stage had already been in declared status for{" "}
            <strong>well over a year</strong> before Election Day.
          </p>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-elevated mb-12"
        >
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            Campaign Duration vs. 40-Week Gestation Cap
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Days of active campaigning before Election Day (Nov 5, 2024)
          </p>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
                <XAxis
                  type="number"
                  domain={[0, 700]}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  width={80}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-card border border-border rounded-lg p-3 shadow-elevated">
                          <p className="font-semibold text-foreground">{data.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {data.days} days ({data.weeks} weeks)
                          </p>
                          <p className="text-xs text-accent mt-1">
                            {Math.round((data.days / GESTATION_DAYS) * 100)}% longer than gestation cap
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine
                  x={GESTATION_DAYS}
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  label={{
                    value: "40 Weeks",
                    position: "top",
                    fill: "hsl(var(--accent))",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                />
                <Bar dataKey="days" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.inOffice ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-muted-foreground">Not in office</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-destructive" />
              <span className="text-muted-foreground">Serving in office (divided duty)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-accent" style={{ borderStyle: "dashed" }} />
              <span className="text-muted-foreground">40-week gestation cap</span>
            </div>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card-elevated overflow-hidden"
        >
          <h3 className="font-display text-xl font-semibold text-foreground mb-4">Detailed Announcement Timeline</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="font-semibold text-foreground">Candidate</TableHead>
                  <TableHead className="font-semibold text-foreground">Announced</TableHead>
                  <TableHead className="font-semibold text-foreground text-right">Days Before Election</TableHead>
                  <TableHead className="font-semibold text-foreground text-center">In Office?</TableHead>
                  <TableHead className="font-semibold text-foreground">Position</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map((candidate) => (
                  <TableRow key={candidate.name} className="border-border">
                    <TableCell className="font-medium text-foreground">{candidate.name}</TableCell>
                    <TableCell className="text-muted-foreground">{candidate.date}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-semibold text-foreground">{candidate.days}</span>
                      <span className="text-muted-foreground text-sm"> (~{candidate.years} yrs)</span>
                    </TableCell>
                    <TableCell className="text-center">
                      {candidate.inOffice ? (
                        <XCircle className="w-5 h-5 text-destructive inline" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-green-600 inline" />
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{candidate.office}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">The pattern is clear:</strong> Most candidates were either out of
              office but devoting 1.5+ years to chasing single-digit odds, or actively serving while splitting their
              attention between governing and campaigning for well over a year.
            </p>
          </div>

          {/* Phillips Rule Cautionary Note */}
          <div className="mt-8 p-6 bg-accent/10 border-2 border-accent/30 rounded-xl">
            <h4 className="font-display text-lg font-bold text-accent mb-3 flex items-center gap-2">
              ⚠️ The Phillips Rule: No Incumbency Pass on Primary Debate
            </h4>
            <div className="space-y-4 text-sm text-foreground/90">
              <p>
                <strong className="text-foreground">A critical note:</strong> There was no Democratic Primary
                Presidential Debate in 2024. Dean Phillips' honorable challenge was unconscionably blocked from
                face-to-face debate with Joseph Biden by the Biden White House team—and by the public's and the press's
                willingness to accept, accede, or acquiesce to that bully pulpit power dynamic. Phillips was dismissed
                as quixotically "tilting against windmills," without Us All gathering fierce, unremitting, crushing
                pressure on Biden's team and the Democratic Party to comply with Presidential/Precedential primary
                debate norms.
              </p>
              <p>
                Donald Trump did the same in the Republican primary, dodging, weaving, and avoiding direct head-to-head
                debate with any of his primary challengers—holding himself unimpeachable above the democratic process.
              </p>
              <p className="font-semibold text-foreground">
                We must learn from this as a People:{" "}
                <em>No one should ever get an "Incumbency⁵ Pass" on Presidential or Precedential Primary debate.</em>{" "}
                All incumbents must stand to be impeached—or at least impeachable—in open, questioning debate in the
                free marketplace of ideas.
              </p>
              <p>
                Let's call this <strong className="text-accent">The Phillips Rule</strong>: campaign feasibility should
                drop to ze<b>ro</b> by citizen voter embargo if the media systems fail to commit incumbants to a
                sufficient minimal number of fair debates. Debate doesn't need to be hyperadversarial and ad hominem—it
                can be highly collaborative, complimentary, creative, and issue-focused, as demonstrated in the
                predominantly highly principled character of the Vance-Walz 2024 Vice Presidential Debate.
              </p>
              <p className="text-muted-foreground italic">Make the Phillips Rule ironclad. Democracy demands it.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
