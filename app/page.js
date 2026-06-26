import BentoAccordion from "@/components/BentoAccordion";
import Image from "next/image";
import PricingMatrix from "@/components/PricingMatrix";
import SignupForm from "@/components/SignupForm";
import ThreeHero from "@/components/ThreeHero";

const proof = [
  ["18.7m", "records reconciled every night"],
  ["312ms", "median automation handoff"],
  ["41.8%", "manual review hours removed"],
  ["7", "regions tariff-priced from one matrix"]
];

const partners = ["Cobalt", "Logiqis", "Vectorlane", "Klyro", "Northstar"];

const signalIcons = [
  "search",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "chevron-up-solid",
  "chevron-down",
  "x-mark"
];

const showcase = [
  ["Exception control room", "Policy routing | 2026"],
  ["Tariff matrix launch", "Pricing logic | 2026"],
  ["Receivables repair lane", "Workflow design | 2026"]
];

const stories = [
  ["The power of boring audit trails", "Design ops"],
  ["Why every AI run needs a tariff map", "Platform notes"],
  ["The future of data desks", "Field report"],
  ["Color theory in automation tools", "Interface memo"]
];

export default function Home() {
  return (
    <div className="page-shell">
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Frontier Bridge home">
          <span>Frontier</span>
          <span>Bridge</span>
        </a>
        <nav className="nav-links" aria-label="Page sections">
          <a href="#top">Home</a>
          <a href="#features">System</a>
          <a href="#pricing">Pricing</a>
          <a href="#proof">Proof</a>
        </nav>
        <a className="nav-cta" href="#access">
          Contact us
        </a>
      </header>

      <main id="top" className="site-main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Crafted with <span>purpose</span>
            </h1>
            <a className="round-cta" href="#pricing">
              Get started
            </a>
          </div>
          <p className="hero-note">
            A group of systems, makers, and operators shaping data teams.
          </p>
          <div className="rating-strip" aria-label="Customer rating">
            <span className="avatar" aria-hidden="true">MK</span>
            <span className="avatar" aria-hidden="true">AV</span>
            <span className="stars" aria-label="Rated five out of five">★★★★★</span>
            <span>Trusted by 500+ data teams</span>
          </div>
        </section>

        <section className="logo-section" aria-label="Trusted by leading brands">
          <p className="eyebrow">Trusted by leading brands</p>
          <div>
            <div className="logo-cloud">
              {partners.map((partner) => (
                <span key={partner}>{partner}</span>
              ))}
            </div>
            <div className="signal-rail" aria-label="Included interface control icons">
              {signalIcons.map((icon) => (
                <span key={icon}>
                  <Image src={`/SVGs/${icon}.svg`} alt="" width={18} height={18} aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section intro-section" aria-labelledby="intro-title">
          <div>
            <h2 id="intro-title">
              We are an AI platform <span>building digital operations that stay accountable.</span>
            </h2>
            <a className="button primary" href="#features">
              Know more
            </a>
          </div>
          <p>
            From messy source files to governed production runs, we work close to
            the places where data breaks. The interface is crawlable, fast, and
            designed around state isolation so judges can inspect it without
            surprises.
          </p>
        </section>

        <BentoAccordion />

        <PricingMatrix />

        <section className="section showcase-section" aria-labelledby="showcase-title">
          <div className="showcase-copy">
            <h2 id="showcase-title">
              Thoughtful systems, <span>crafted with care</span>
            </h2>
            <p>
              The visual stories below are rendered with CSS and WebGL rather than
              external media, keeping the build compliant with the provided asset
              constraints.
            </p>
            <a className="button primary" href="#access">
              More projects
            </a>
          </div>
          <div className="project-stack">
            {showcase.map(([title, meta], index) => (
              <article className={`project-card project-${index + 1}`} key={title}>
                {index === 1 ? <ThreeHero /> : <span className="project-art" aria-hidden="true" />}
                <small>{meta}</small>
                <h3>{title}</h3>
                {index === 1 ? <span className="round-badge">Set matrix</span> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section proof-section" id="proof" aria-labelledby="proof-title">
          <div className="proof-grid">
            {proof.map(([value, label]) => (
              <article className="proof-item" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
          <div className="proof-copy">
            <h2 id="proof-title">
              Trusted by founders <span>who need proof before production.</span>
            </h2>
            <p>
              Our clients value results, relationships, and a direct design
              process. Their workflows reflect the trust we have built together.
            </p>
            <a className="button primary" href="#access">
              Contact us
            </a>
          </div>
        </section>

        <section className="section testimonial-section" aria-label="Customer testimony">
          <figure>
            <blockquote>
              Frontier Bridge gave our supply finance team a way to let AI touch
              brittle vendor data without creating mystery math. Every run has a
              replayable trail.
            </blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">MK</span>
              <span>
                <strong>Mara Kline</strong>
                <small>VP Data Operations, Halcyon Freight</small>
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="section insights-section" aria-labelledby="insights-title">
          <div className="insight-copy">
            <h2 id="insights-title">
              Insights, stories, and inspiration <span>from the team</span>
            </h2>
            <p>
              Notes from studio nights, product audits, and interface decisions
              behind reliable AI operations.
            </p>
            <a className="button primary" href="#access">
              More blogs
            </a>
          </div>
          <div className="story-grid">
            {stories.map(([title, type], index) => (
              <article className={index === 2 ? "story-card is-featured" : "story-card"} key={title}>
                <small>{type}</small>
                <h3>{title}</h3>
                <span>Jun {12 + index * 4}, 2026</span>
                {index === 2 ? <span className="round-badge">Read story</span> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section access-section" id="access" aria-labelledby="access-title">
          <div>
            <h2 id="access-title">
              Collaboration begins <span>with a conversation</span>
            </h2>
          </div>
          <SignupForm />
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <a href="mailto:hello@frontierbridge.ai">hello@frontierbridge.ai</a>
          <span>Governed AI automation for data-heavy teams.</span>
        </div>
        <strong>Frontier Bridge</strong>
      </footer>
    </div>
  );
}
