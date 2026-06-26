"use client";

import Image from "next/image";
import { useState } from "react";

const features = [
  {
    title: "Policy aware run planner",
    text: "The planner checks data mutations against internal rules before the automation touches production records.",
    icon: "/SVGs/cog-8-tooth.svg",
    visual: "terminal"
  },
  {
    title: "Tariff and currency mesh",
    text: "Regional modifiers, discounts, and currency displays are mapped through the same configuration object.",
    icon: "/SVGs/chart-pie.svg",
    visual: "stream"
  },
  {
    title: "Exception ownership",
    text: "Every edge case is assigned to the right reviewer with context, impact, and suggested next action.",
    icon: "/SVGs/arrow-trending-up.svg",
    visual: "policy"
  },
  {
    title: "Replayable audit trail",
    text: "Teams can replay a run from source intake to final writeback without scraping logs from separate systems.",
    icon: "/SVGs/link-solid.svg",
    visual: "review"
  }
];

function FeatureVisual({ type }) {
  if (type === "stream") {
    return (
      <div className="stream-rail" aria-hidden="true">
        <span>INR</span>
        <span>USD</span>
        <span>EUR</span>
        <span>20%</span>
        <span>REG</span>
      </div>
    );
  }

  if (type === "policy") {
    return (
      <div className="policy-stack" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (type === "review") {
    return (
      <div className="review-pane" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className="mini-terminal" aria-hidden="true">
      <div className="terminal-line">
        <span>detect.batch</span>
        <span>clean</span>
      </div>
      <div className="terminal-line">
        <span>map.policy</span>
        <span>review</span>
      </div>
      <div className="terminal-pulse" />
    </div>
  );
}

export default function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section feature-section" id="features" aria-labelledby="features-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Bento to accordion</p>
          <h2 id="features-title">A control surface that keeps context while resizing.</h2>
        </div>
        <p>
          Hover or focus a bento tile on desktop, then narrow the viewport. The
          matching accordion panel opens because both layouts share the same
          active index.
        </p>
      </div>

      <div className="bento-grid" aria-label="Desktop feature bento">
        {features.map((feature, index) => (
          <article
            className={`bento-card ${activeIndex === index ? "is-active" : ""}`}
            key={feature.title}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            tabIndex={0}
            style={{ "--i": index }}
          >
            <FeatureVisual type={feature.visual} />
            <div className="feature-copy">
              <Image src={feature.icon} alt="" width={22} height={22} aria-hidden="true" />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="accordion-list" aria-label="Mobile feature accordion">
        {features.map((feature, index) => {
          const open = activeIndex === index;
          return (
            <article className={`accordion-item ${open ? "is-open" : ""}`} key={feature.title}>
              <button
                className="accordion-trigger"
                type="button"
                aria-expanded={open}
                aria-controls={`feature-panel-${index}`}
                onClick={() => setActiveIndex(index)}
              >
                <Image src={feature.icon} alt="" width={22} height={22} aria-hidden="true" />
                <strong>{feature.title}</strong>
                <span aria-hidden="true">{open ? "Close" : "Open"}</span>
              </button>
              <div className="accordion-body" id={`feature-panel-${index}`}>
                <div>
                  <p>{feature.text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
