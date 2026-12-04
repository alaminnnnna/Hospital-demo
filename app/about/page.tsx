"use client";

import { images } from "../data";
import { themes, useTheme } from "../theme";

const services = [
  ["Web design and development", "Clinic pages that load fast and read clearly on a phone."],
  ["Booking flows", "Request forms that end in a confirmed visit, not a lost message."],
  ["Local SEO", "Service pages written for the searches patients actually make."],
  ["Automation", "Confirmations and reminders that run without staff chasing."],
];

const process = ["Discover", "Define", "Design", "Build", "Launch", "Grow"];

export default function AboutPage() {
  const { theme, choose } = useTheme();

  return (
    <section className="section">
      <div className="container">
        <div className="almoo-panel">
          <div>
            <p className="almoo-wordmark">
              almoo<span>.</span>
            </p>
            <h1>Demo site by Almoo Studio</h1>
            <p className="lead">
              Lumen Dental is a demo clinic website. It shows how a practice can present care, hours, and booking in one calm flow.
            </p>
            <p>
              <a className="row-link" href="https://almoo.pro.bd/" target="_blank" rel="noreferrer">
                Visit Almoo Studio
              </a>
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.almoo} alt="Almoo Studio artwork" loading="lazy" />
        </div>

        <div className="two-col" style={{ marginTop: 44 }}>
          <div>
            <h2>What Almoo builds</h2>
            <div className="numbered">
              {services.map(([name, detail], index) => (
                <div key={name}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <p>
                    <strong>{name}.</strong> {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2>How a project runs</h2>
            <div className="numbered">
              {process.map((step, index) => (
                <div key={step}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <p>
                    <strong>{step}.</strong> You receive the next step in writing before work moves on.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 44 }}>
          <h2>Try every colour</h2>
          <p className="lead">The whole site opens in the colour you pick, and your choice stays on this device.</p>
          <div className="swatch-grid">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="swatch"
                data-active={item.id === theme}
                aria-pressed={item.id === theme}
                onClick={() => choose(item.id)}
              >
                <span className="swatch-dot" style={{ background: item.swatch, color: item.ink }} aria-hidden="true">
                  Aa
                </span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
