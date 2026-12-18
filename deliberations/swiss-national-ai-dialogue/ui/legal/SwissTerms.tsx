import type { ReactNode } from "react";

const EFFECTIVE_DATE = "18 December 2026";
const CONTACT_EMAIL = "hello@publicai.ch";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-foreground text-xl font-semibold lg:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="text-muted-foreground text-sm leading-relaxed lg:text-base">
      {children}
    </p>
  );
}

function List({ children }: { children: ReactNode }) {
  return (
    <ul className="text-muted-foreground list-disc space-y-2 pl-6 text-sm leading-relaxed lg:text-base">
      {children}
    </ul>
  );
}

function Email() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-foreground underline underline-offset-2"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

export function SwissTerms() {
  return (
    <main className="mx-auto max-w-[820px] px-4 py-12 lg:px-8 lg:py-16">
      <header className="border-border border-b pb-6">
        <h1 className="text-foreground text-3xl font-bold lg:text-4xl">
          Terms of Use and Privacy Notice
        </h1>
        <p className="text-muted-foreground mt-3 text-sm">
          Under the revised Swiss Data Protection Act (revDSG). Effective{" "}
          {EFFECTIVE_DATE}.
        </p>
      </header>

      <p className="border-primary bg-primary/5 text-foreground mt-8 rounded-md border-l-4 p-4 text-sm leading-relaxed lg:text-base">
        This site sets no tracking cookies and runs no analytics or advertising
        trackers. Its one cookie keeps your place in the dialogue.
      </p>

      <div className="mt-10">
        <Section title="1. Who runs this site">
          <P>
            Public AI Switzerland, Waldeggstrasse 34, 3097 Liebefeld,
            Switzerland, runs this site and is responsible for the personal data
            it processes. You can reach us at <Email />.
          </P>
          <P>
            The site runs the Swiss National AI Dialogue and shows the results
            of its first round (23 July to 23 October 2026). Data from round 1
            is not stored on this site.
          </P>
        </Section>

        <Section title="2. Using the dialogue">
          <List>
            <li>The dialogue is for people aged 18 and over.</li>
            <li>
              You don’t need an account. Your progress is tied to this browser,
              so anyone using the same browser can continue your session.
            </li>
            <li>
              Don’t include personal details about yourself or others, such as
              names, addresses or phone numbers, in what you write.
            </li>
            <li>
              Be respectful and stay within the law. We may remove content that
              is not.
            </li>
            <li>
              The dialogue is not a government project, and taking part does not
              commit you to anything.
            </li>
          </List>
        </Section>

        <Section title="3. What we store">
          <P>When you go through the dialogue, we store:</P>
          <List>
            <li>the canton and language you choose;</li>
            <li>your answers, and what you write to the AI;</li>
            <li>
              your answers to the optional questions at the end, such as your
              age range and how you use AI;
            </li>
            <li>your email address, only if you choose to leave one;</li>
            <li>when each answer was given.</li>
          </List>
          <P>
            We use this data to run the dialogue, keep it secure, and analyse
            what people across Switzerland think about AI. We publish results
            only in aggregate or as short anonymous quotes, shown with your
            canton but never with your email. We don’t sell your data, use it
            for advertising or share it with anyone except the providers below.
            We keep it only as long as these purposes require, then delete it.
            If you leave your email, we use it only to tell you about the
            dialogue and its results.
          </P>
        </Section>

        <Section title="4. The AI and our providers">
          <P>
            When you write to the AI, your messages are sent to Apertus, the
            Swiss open language model, through Public AI’s inference service,
            which generates the reply. The same service checks statements meant
            for public display for harmful content.
          </P>
          <P>
            The site runs on Vercel and the database on Neon, both in their
            Frankfurt data centres (Germany, EU). Vercel and Neon are US
            companies that process the data on our behalf. Vercel keeps standard
            server logs, such as IP address and browser type, for a short time
            for security.
          </P>
        </Section>

        <Section title="5. Cookies and local storage">
          <P>
            One strictly necessary cookie, <code>snad_session</code>, lets you
            pick up the dialogue where you left off. It expires after 30 days.
            Your browser’s local storage remembers your language and which
            closing questions you have answered. Nothing is used to track you
            across sites.
          </P>
        </Section>

        <Section title="6. Your rights">
          <P>
            You can ask to see, correct or delete your data, or withdraw your
            consent, by writing to <Email />. Because there are no accounts,
            tell us roughly when you took part and from which canton, so we can
            find your session.
          </P>
        </Section>

        <Section title="7. Disclaimer and changes">
          <P>
            We prepare the content of this site with care, but cannot guarantee
            that it is complete or up to date. The results are summarised from
            the round 1 paper, which is the authoritative source. We may update
            this notice; the date above shows the latest version. Swiss law
            applies.
          </P>
        </Section>

        <Section title="8. Source code">
          <P>
            This site is open source:{" "}
            <a
              href="https://github.com/forpublicai/swiss-national-ai-dialogue"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-2"
            >
              github.com/forpublicai/swiss-national-ai-dialogue
            </a>
            .
          </P>
        </Section>
      </div>
    </main>
  );
}
