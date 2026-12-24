import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Globe2, Hammer, MessagesSquare, Scale, Scaling, SearchCheck, TrendingUp, UserRoundCheck, type LucideIcon } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { useScrollToHash } from "@/hooks/use-scroll-to-hash";

interface Standard {
  name: string;
  detail: string;
}

interface StandardsGroup {
  id: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  argument: ReactNode[];
  standards: Standard[];
}

const CONTACT = "team@lifesaverlabs.org";

const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-primary underline underline-offset-2 hover:no-underline"
  >
    {children}
  </a>
);

const groups: StandardsGroup[] = [
  {
    id: "scale",
    icon: Scaling,
    title: "Scale matters",
    summary: "Wise people are everywhere, working at small scale. The slog keeps them from being seen at a larger one.",
    argument: [
      "In every country there are people with a gift for sensing the general will and thinking through hard problems. Most of them work at nanoscale, in their own choices and habits, or at microscale, among family, friends, and neighbors. Few ever reach macroscale, where a whole country is shaped, because the slog stands between them and a fair evaluation.",
      <>
        Think of the people who give TED Talks. Many are strikingly wise about a system or a topic, yet the routes into
        office are few and narrow, crowded with lawyers climbing a greasy pole. Even a law professor like Lawrence Lessig
        took on the slog only because there was no other way. In 2015 Lessig{" "}
        <Source href="https://www.democracynow.org/2015/8/24/we_need_to_fix_our_democracy">
          planned to enter the race only if
        </Source>{" "}
        the leading candidates had not put fixing democracy first. People like that should have ways to be understood and
        heard without the slog.
      </>,
      "The small scales matter in their own right too. The habits we choose, and the ones we decline, ripple out through our partners, families, friends, and communities.",
      "There is also a scale beyond the country. Some concerns belong to all of us as human beings, and they need coordination between countries. Decisions there have gone unmade for a long time, and the result is lasting, serious tragedies of the commons. We need a human layer for problems that affect anyone, anywhere.",
      "That layer must not become a different kind of tragedy: a universal law that runs roughshod over domestic cultures that are, on the whole, harmless.",
    ],
    standards: [
      { name: "A path for people who cannot stand the slog", detail: "Create a clear, streamlined way to be evaluated that does not require years of campaigning." },
      { name: "Judge the thinking", detail: "Weigh how someone reasons and what they have built, not how well known or well funded they are." },
      { name: "More ways up", detail: "Open routes into office for people from every field, not mainly from law." },
      { name: "Respect every scale", detail: "Some people are best at nanoscale, some at microscale, milliscale, or macroscale, and some across several. A country needs all of them." },
      { name: "A human layer, with limits", detail: "Coordinate across countries on problems that affect anyone, anywhere, and leave largely harmless domestic cultures alone." },
    ],
  },
  {
    id: "viability",
    icon: UserRoundCheck,
    title: "No more viability profiles",
    summary: "Judge people by how they think and what they build, not by whether they look like past winners.",
    argument: [
      "Horse-race coverage has long carried an unspoken profile of who is viable. It weighs height, looks, charisma, sex, gender, orientation, family name, and faith. None of these tell us how well a person would govern, and none should decide a vote.",
      <>
        Yet they do matter to voters. Snap judgments of candidates' faces{" "}
        <Source href="https://collaborate.princeton.edu/en/publications/psychology-inferences-of-competence-from-faces-predict-election-o/">
          predicted about 69% of the 2004 Senate races
        </Source>
        . Taller presidential candidates{" "}
        <Source href="https://research.vu.nl/en/publications/tall-claims-sense-and-nonsense-about-the-importance-of-height-of-/">
          have won more of the popular vote
        </Source>
        , though they were not clearly more likely to win office. Women are often judged on how young or attractive they
        look, which should be a non-issue.
      </>,
      <>
        Faith has been treated the same way. In 1960 many people{" "}
        <Source href="https://jfklibrary.org/JFK/JFK-in-History/JFK-and-Religion.aspx">
          openly questioned whether a Catholic could be President
        </Source>
        . John F. Kennedy got through, but youth, charisma, and family position may well have helped, and nobody should
        need them to overcome a prejudice. In 2012, attitudes toward Mormons{" "}
        <Source href="https://www.cambridge.org/core/journals/politics-and-religion/article/abs/attitudes-toward-mormons-and-voter-behavior-in-the-2012-presidential-election/DBB90AD6A35130FDC9D96ED78024493B">
          had a small effect on turnout and votes
        </Source>
        , though not enough to decide the election. In 2024, only{" "}
        <Source href="https://news.gallup.com/poll/609344/felonies-old-age-heavily-count-against-candidates.aspx">
          71% of Americans said they would vote for a Muslim, and 60% for an atheist
        </Source>
        . A Baha'i, a Zoroastrian, or a Latter-day Saint should have the same chance as anyone else.
      </>,
      <>
        The profile also feeds itself. In 2020, voters who thought a woman would be harder to elect{" "}
        <Source href="https://news.stanford.edu/stories/2022/02/groupthink-gone-wrong-assumptions-electability-undermine-women-political-candidates">
          often switched to a man, even when they preferred a woman
        </Source>
        . Guessing at other people's prejudice became a way of acting on it.
      </>,
      <>
        Contempt can shrink a candidate just as a profile does. In a 2012 debate Mitt Romney described looking for women
        to serve in the Massachusetts cabinet:{" "}
        <Source href="https://www.presidency.ucsb.edu/documents/presidential-debate-hempstead-new-york">
          "I went to a number of women's groups and said, can you help us find folks? And they brought us whole binders
          full of women."
        </Source>{" "}
        The binders were real, and{" "}
        <Source href="https://www.npr.org/transcripts/523631697">held résumés and cover letters</Source>. The wording was
        clumsy at most, yet{" "}
        <Source href="https://www.bostonglobe.com/news/politics/2012/10/17/binders-women-how-presidential-debate-played-online/NU6cvPafomPseefFtGbNsN/story.html">
          a parody account had more than 12,000 followers before the debate ended
        </Source>
        .
      </>,
      <>
        There were fair questions to ask instead. The women's coalition behind the binders{" "}
        <Source href="https://www.cbsnews.com/news/fact-checking-romneys-binders-full-of-women-claim">
          said it had approached both campaigns before the election
        </Source>
        , so the idea was not Romney's alone. By the same account, women's share of senior appointees rose from about 30%
        before that election to 42% in 2004, then fell to 25% of new appointments from 2004 to 2006. That record deserved
        the airtime. One or two jokes were enough.
      </>,
      "Every child should be able to imagine serving in any of the three branches of government, and to think through its hardest questions: when to rely on influence or education, when force is justified in rare cases, and how to protect everyone's liberties along the way.",
    ],
    standards: [
      { name: "Retire the word \"viable\"", detail: "Ask whether someone would govern well, not whether other people would vote for them." },
      { name: "Vote your own judgment", detail: "Do not pass over the person you prefer because you expect others to be biased." },
      { name: "Leave bodies out of it", detail: "Do not cover or debate a candidate's height, looks, or apparent age." },
      { name: "No test of faith", detail: "The Constitution bars religious tests for office. Voters and the press can hold to the same standard." },
      { name: "A joke or two, then the record", detail: "Question what a candidate did. Do not let a clumsy phrase stand in for it." },
      { name: "Listen before you look", detail: "Publish some answers and plans without names or photos, so that ideas are judged first." },
      { name: "Teach governing early", detail: "Give every child practice in reasoning as a President, a legislator, and a judge." },
    ],
  },
  {
    id: "careers",
    icon: TrendingUp,
    title: "Room to rise, and to return",
    summary: "Let every girl picture herself in charge, and give parents a fast way back up.",
    argument: [
      <>
        The same profile shapes who can picture themselves running a company. In 2026 women lead{" "}
        <Source href="https://fortune.com/2026/06/03/how-many-women-are-fortune-500-ceos/">
          55 of the Fortune 500, or 11%
        </Source>
        . That is a record, and it still leaves a young woman with few examples like Mary Barra of General Motors. Examples
        matter: when some villages in India were led by women for two terms,{" "}
        <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3394179">
          girls there aimed higher and caught up with boys in schooling
        </Source>
        .
      </>,
      <>
        Careers also turn sideways when children arrive. In the United States, women's earnings{" "}
        <Source href="https://www.nber.org/reporter/2022number4/child-penalties-and-gender-inequality">
          fall by about a third relative to men's
        </Source>{" "}
        after a first child, and men's barely change. Coming back is hard for anyone. In one experiment, parents who had
        stayed home{" "}
        <Source href="https://blogs.lse.ac.uk/usappblog/2018/05/15/stay-at-home-parents-face-a-big-job-market-penalty-when-they-try-to-re-enter-the-workforce">
          got about a third as many callbacks
        </Source>{" "}
        as those who had kept working, whether they were mothers or fathers.
      </>,
      <>
        Many families still presume that if someone stays home until a child starts school, it will be the mother. Among
        parents who live with a partner,{" "}
        <Source href="https://www.pewresearch.org/short-reads/2026/12/10/roughly-1-of-us-fathers-living-with-a-partner-are-stay-at-home-dads/">
          only about 5% of those at home are fathers
        </Source>
        . Families should be free to choose either way, and the choice should not cost anyone their future.
      </>,
    ],
    standards: [
      { name: "A faster elevator back", detail: "Give people returning from caregiving a quick route to the level their talent merits, not a restart at the bottom." },
      { name: "Do not punish the gap", detail: "Treat years spent raising young children as time spent on important work, in hiring and in elections." },
      { name: "Presume nothing", detail: "Ask which parent will stay home, if either will. Offer leave to both and expect both to use it." },
      { name: "Show who is possible", detail: "Put leaders of every background in front of students early and often." },
    ],
  },
  {
    id: "campaigns",
    icon: Hammer,
    title: "Campaigns that leave time to build",
    summary: "Keep campaigns short, and let candidates stay put and do the work.",
    argument: [
      "Whether people volunteer for high office, are drafted, or are chosen some other way, getting there should not wear them out. A slog that pulls them away from important work costs the public the very thing it needs from them.",
      "Take the idea that a candidate has to visit every state. Travel can show that someone cares. But if we want the fastest and highest-quality work a person can do, they are better off staying in one place and building for the public good than giving the same speech to one crowd after another.",
      <>
        Money can also keep a problem from being solved. In 1954 the cigarette companies published a promise to smokers,
        and{" "}
        <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1766060">researchers found they did not keep it</Source>.
        The Food and Drug Administration{" "}
        <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2709428">gained authority over tobacco only in 2009</Source>
        . Smoking and secondhand smoke still cause{" "}
        <Source href="https://www.cdc.gov/tobacco/about/index.html">more than 480,000 deaths a year</Source> in the
        United States.
      </>,
      <>
        Studies disagree on how far tobacco donations sway Congress.{" "}
        <Source href="https://doi.org/10.1016/j.amepre.2004.08.014">One</Source> found a link with votes even after
        accounting for party and state, while{" "}
        <Source href="https://ideas.repec.org/a/cup/buspol/v6y2004i03p1-26_00.html">another</Source> found that ideology
        mattered more. The companies also{" "}
        <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3740007">built coalitions around other causes</Source>, such
        as lower taxes and smaller government. When elections turn on issues like those, a deadly problem can wait for
        decades.
      </>,
    ],
    standards: [
      { name: "A short season", detail: "Active campaigning takes no more than about 10% of a term, and never more than 40 weeks." },
      { name: "No travel test", detail: "Nobody is judged by how many states they visit. Taking part remotely counts." },
      {
        name: "Work before show",
        detail: "At least 80% of public time goes to plans, prototypes, budgets, and measurable progress. At most 20% goes to rallies and personality media.",
      },
      {
        name: "Money in the open",
        detail: "Disclose quickly who pays for a campaign, and who pays for the groups that campaign alongside it.",
      },
      { name: "Less repetition", detail: "Find ways to build a movement that do not depend on repeating a stump speech." },
    ],
  },
  {
    id: "debates",
    icon: MessagesSquare,
    title: "Debates that solve problems",
    summary: "Replace rehearsed speeches with live problem solving and fresh questions.",
    argument: [
      "When candidates do meet a crowd, the time should go to solving problems they have not already rehearsed. The crowd supplies the questions, and is encouraged to bring ones the speakers have not heard lately.",
      "The replies matter too. Much of the public response to elected officials is the shortest possible expression of contempt. Everyone is free to answer that way, but it changes little, it lowers the quality of thought, and it puts good people off serving.",
    ],
    standards: [
      {
        name: "Fresh questions",
        detail: "Favor a new angle, a twist on an old problem, or an experience many people share that the speakers have never come across.",
      },
      { name: "Live problem solving", detail: "Speakers work through the question in the room, instead of reciting a position." },
      {
        name: "Critique that engages",
        detail: "Call an idea impractical, foolish, or reckless if it is, and say why. Look for what has merit as well.",
      },
      { name: "Open to everyone", detail: "Offer captions, sign language, plain-language and translated summaries, and ways to join remotely or later." },
    ],
  },
  {
    id: "fact-checking",
    icon: SearchCheck,
    title: "Fact checking everyone can see",
    summary: "Check facts as people speak, and show the crowd the help and the reasoning.",
    argument: [
      "Facts should be checked continuously while people speak. A speaker who makes a mistake, or who needs a statistic to work out where they stand, should be able to ask and get a live answer.",
      "That help should never be hidden. When the whole process of reasoning is shared, an audience can see how a person approaches a complex problem and carry the method into their own lives. Young people could watch and see how practical wisdom works, on old questions as well as new ones.",
    ],
    standards: [
      { name: "Continuous", detail: "Checking runs for the whole event, not in an article the next day." },
      { name: "On request", detail: "Any speaker can ask for a fact. Asking is a sign of care, not weakness." },
      { name: "Visible", detail: "The crowd sees each question, each answer, and where the answer came from." },
      { name: "Reasoning in the open", detail: "Speakers show how a fact changed, or did not change, what they think." },
    ],
  },
  {
    id: "equilibrium",
    icon: Scale,
    title: "Delta equilibriums",
    summary: "Press on a system and it readjusts, usually in part and in several ways at once.",
    argument: [
      <>
        In chemistry,{" "}
        <Source href="https://en.wikipedia.org/wiki/Le_Chatelier%27s_principle">Le Chatelier's principle</Source> says
        that when a system in balance is disturbed, it shifts in a way that partly offsets the change, and settles into a
        new balance. A country is not a chemical reaction, but the comparison is useful when we debate policy.
      </>,
      "People often argue as if pressing one lever will make one thing happen, at full force. What usually happens is more elastic. Many behaviors each move a little. Some move in the intended direction, some are side effects, and the outcomes come in different proportions.",
      "So be wary of Chicken Little arguments, where a single action is sure to bring the whole system down. The truth is usually more complex than that.",
    ],
    standards: [
      { name: "Say how much", detail: "Estimate the size of an effect and how sure you are, not only its direction." },
      { name: "Name the side effects", detail: "List who else will change what they do, and how." },
      { name: "Show the range", detail: "Give several possible outcomes and how likely each one is, instead of a single certain future." },
      { name: "Test, measure, adjust", detail: "Start small where possible, see how the system readjusts, and correct course." },
    ],
  },
  {
    id: "countries",
    icon: Globe2,
    title: "Design standards for countries",
    summary: "Redesign how a country runs with the care we expect of any critical system.",
    argument: [
      "Changing how a country works is high-force design. It moves a whole community's culture at once, so it deserves open plans, real tests, and clear responsibility before anyone takes office.",
      "It also needs people with deep expertise, who know which standard is missing and can tell the story of why it matters. They should be given the freedom to set it, within clear limits.",
    ],
    standards: [
      { name: "Framed in advance", detail: "Reforms are largely drafted before the first day, so time in office goes to refining them and to Congress studying them." },
      { name: "An open trail", detail: "Drafts, pilots, audits, and results are published with dates, so anyone can check them." },
      {
        name: "Shared leadership",
        detail: "Explore executive teams, such as one coordinator and two leads, with published duties and rules for settling conflicts.",
      },
      {
        name: "Designed for the widest community",
        detail: "Plan from the start for shift workers, disabled neighbors, rural and low-income communities, people returning from prison, and speakers of every language.",
      },
      { name: "Open to better ideas", detail: "No one owns these standards. If your version is better, it should win." },
    ],
  },
];

const openQuestions = [
  "How do we find and fairly evaluate people whose best work has only been seen at small scale?",
  "How serious must a harm be before the human layer should act on it, and who decides?",
  "Who checks the facts, and how do we know the checkers are fair?",
  "How do we find questions a speaker has not heard, without screening out hard ones?",
  "Which of these standards should be law, and which should be promises that candidates make?",
  "How can several people share executive power when the Constitution gives it to one President?",
];

const Standards = () => {
  useScrollToHash();

  return (
    <>
      <Helmet>
        <title>Standards for Campaigns, Debates, and Countries | Save Us From Slog</title>
        <meta
          name="description"
          content="Suggested standards for shorter campaigns, debates that solve problems, live fact checking everyone can see, and the design of countries."
        />
        <link rel="canonical" href="https://SaveUsFromSlog.us/standards" />
      </Helmet>

      <Navigation solid />
      <main className="min-h-screen pt-16">
        <header className="bg-primary text-primary-foreground">
          <div className="section-container py-16 md:py-20">
            <h1 className="max-w-3xl text-balance font-display text-4xl font-bold md:text-5xl">
              Better ways to campaign, debate, and design a country
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80">
              These are suggested standards, nonpartisan and open to revision. They are meant to help good people reach
              office without the slog, and to let everyone see how they think.
            </p>
          </div>
        </header>

        <nav aria-label="On this page" className="section-container pt-10">
          <ul className="grid gap-4 sm:grid-cols-2">
            {groups.map(({ id, icon: Icon, title, summary }) => (
              <li key={id} className="sm:last:odd:col-span-2">
                <a
                  href={`#${id}`}
                  className="flex h-full gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent"
                >
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <span className="block font-display text-lg font-semibold text-foreground">{title}</span>
                    <span className="mt-1 block text-muted-foreground">{summary}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {groups.map(({ id, title, argument, standards }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="section-container scroll-mt-20 py-12">
            <div className="grid gap-8 border-t border-border pt-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <h2 id={`${id}-title`} className="font-display text-3xl font-bold text-foreground">
                  {title}
                </h2>
                {argument.map((paragraph, index) => (
                  <p key={index} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="card-elevated self-start">
                <h3 className="font-display text-xl font-semibold text-foreground">Suggested standards</h3>
                <dl className="mt-4 space-y-4">
                  {standards.map(({ name, detail }) => (
                    <div key={name}>
                      <dt className="font-semibold text-foreground">{name}</dt>
                      <dd className="text-muted-foreground">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        ))}

        <section id="open-questions" aria-labelledby="open-title" className="scroll-mt-20 bg-secondary/50">
          <div className="section-container py-14">
            <h2 id="open-title" className="font-display text-3xl font-bold text-foreground">
              What is still open
            </h2>
            <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-6 text-lg text-muted-foreground">
              {openQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              Have an answer, an objection, or a better standard? Please send it.
            </p>
            <Button variant="accent" size="lg" className="mt-6" asChild>
              <a href={`mailto:${CONTACT}?subject=${encodeURIComponent("Standards for campaigns, debates, and countries")}`}>
                Email {CONTACT}
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Standards;
