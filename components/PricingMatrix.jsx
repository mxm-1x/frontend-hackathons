"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const tiers = [
  {
    id: "pilot",
    name: "Pilot",
    meta: "For one painful workflow",
    baseMonthlyUsd: 880,
    icon: "/SVGs/cube-16-solid.svg",
    features: ["2 automation lanes", "Policy sandbox", "Weekly run review"]
  },
  {
    id: "control",
    name: "Control",
    meta: "For teams replacing manual ops",
    baseMonthlyUsd: 1840,
    icon: "/SVGs/arrow-path.svg",
    featured: true,
    features: ["8 automation lanes", "Reviewer routing", "Tariff-aware pricing matrix", "Audit replay"]
  },
  {
    id: "estate",
    name: "Estate",
    meta: "For multi-region data teams",
    baseMonthlyUsd: 3960,
    icon: "/SVGs/link.svg",
    features: ["Unlimited lanes", "Regional controls", "Dedicated launch engineer", "Private model policy"]
  }
];

const priceMatrix = {
  currencies: {
    INR: { symbol: "₹", rate: 83.4, tariff: 1.08, locale: "en-IN" },
    USD: { symbol: "$", rate: 1, tariff: 1, locale: "en-US" },
    EUR: { symbol: "€", rate: 0.92, tariff: 1.04, locale: "de-DE" }
  },
  billing: {
    monthly: { multiplier: 1 },
    annual: { multiplier: 0.8 }
  }
};

function computePrice(tier, currency, billing) {
  const currencyConfig = priceMatrix.currencies[currency];
  const billingConfig = priceMatrix.billing[billing];
  return Math.round(
    tier.baseMonthlyUsd * currencyConfig.rate * currencyConfig.tariff * billingConfig.multiplier
  );
}

function formatPrice(value, currency) {
  const config = priceMatrix.currencies[currency];
  return `${config.symbol}${new Intl.NumberFormat(config.locale, {
    maximumFractionDigits: 0
  }).format(value)}`;
}

export default function PricingMatrix() {
  const rootRef = useRef(null);
  const billingRef = useRef("monthly");
  const currencyRef = useRef("USD");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const writePrices = () => {
      const billing = billingRef.current;
      const currency = currencyRef.current;

      tiers.forEach((tier) => {
        const priceNode = root.querySelector(`[data-price="${tier.id}"]`);
        if (!priceNode) return;
        priceNode.textContent = formatPrice(computePrice(tier, currency, billing), currency);
      });
    };

    writePrices();
    return undefined;
  }, []);

  const updatePrices = () => {
    const root = rootRef.current;
    if (!root) return;
    const billing = billingRef.current;
    const currency = currencyRef.current;

    tiers.forEach((tier) => {
      const priceNode = root.querySelector(`[data-price="${tier.id}"]`);
      if (!priceNode) return;
      priceNode.textContent = formatPrice(computePrice(tier, currency, billing), currency);
    });
  };

  const setBilling = (billing) => {
    billingRef.current = billing;
    updatePrices();
  };

  const setCurrency = (event) => {
    currencyRef.current = event.target.value;
    updatePrices();
  };

  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-title" ref={rootRef}>
      <div className="pricing-head">
        <div>
          <p className="eyebrow">Matrix pricing</p>
          <h2 id="pricing-title">One pricing engine. Three regions. No parent re-render.</h2>
        </div>
        <div className="pricing-control" aria-label="Pricing controls">
          <div className="billing-select">
            <label htmlFor="billing">Billing</label>
            <select id="billing" defaultValue="monthly" onChange={(event) => setBilling(event.target.value)}>
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
            </select>
          </div>
          <div className="currency-control">
            <label htmlFor="currency">Currency</label>
            <select id="currency" defaultValue="USD" onChange={setCurrency}>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>
      </div>

      <div className="tier-grid">
        {tiers.map((tier) => (
          <article className={`tier ${tier.featured ? "is-featured" : ""}`} key={tier.id}>
            <div className="tier-top">
              <div>
                <span className="tier-meta">{tier.meta}</span>
                <h3>{tier.name}</h3>
              </div>
              <Image src={tier.icon} alt="" width={22} height={22} aria-hidden="true" />
            </div>
            <p>
              Dynamic monthly equivalent calculated from base USD, currency
              conversion, regional tariff, and billing multiplier.
            </p>
            <div>
              <div className="price">
                <strong data-price={tier.id}>$0</strong>
                <span>/mo</span>
              </div>
              <span className="price-note">
                Monthly equivalent. Annual toggle applies the 20% matrix discount.
              </span>
            </div>
            <ul>
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
