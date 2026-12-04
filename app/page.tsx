"use client";

import { useMemo, useState } from "react";

const treatments = [
  { name: "Check-up and clean", detail: "Exam, polish, and the next step in plain words.", time: "45 min" },
  { name: "Tooth pain visit", detail: "Find the cause first. Treat the pain before cosmetic work.", time: "30 min" },
  { name: "Whitening consult", detail: "Shade check, sensitivity check, home plan.", time: "25 min" },
  { name: "Implant consult", detail: "Scan review, stages, and what happens between visits.", time: "40 min" },
];

const times = ["09:30", "11:00", "14:20", "16:40"];

export default function Home() {
  const [treatment, setTreatment] = useState(treatments[0]);
  const [time, setTime] = useState(times[1]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const summary = useMemo(() => `${treatment.name}, ${time}`, [treatment, time]);

  return (
    <main>
      <header className="nav">
        <div className="container nav-inner">
          <a className="wordmark" href="#top" aria-label="Luma Dental home">Luma Dental</a>
          <nav aria-label="Primary">
            <a href="#treatments">Treatments</a>
            <a href="#room">The room</a>
            <a href="#visit">Visit</a>
          </nav>
          <button className="btn btn-primary btn-nav" type="button" onClick={() => setSheetOpen(true)}>Book</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Dental visits without phone tag.</h1>
            <p className="lead">Pick care, choose a time, send the request.</p>
            <div className="hero-actions">
              <button className="btn btn-primary" type="button" onClick={() => setSheetOpen(true)}>Book a visit</button>
              <a className="btn btn-clear" href="#treatments">See treatments</a>
            </div>
          </div>

          <figure className="hero-photo" data-slot="hero" data-alt="Dentist speaking with a patient in the treatment room">
            <img src="https://www.schill.cz/wp-content/uploads/2021/10/doktor-pacient-pecujeme-v-praze-scaled.jpg" width="1708" height="2560" alt="Dentist speaking with a patient in a bright treatment room" fetchPriority="high" />
          </figure>

          <div className="booking-tray plastic" aria-label="Booking request">
            <div className="tray-head">
              <p>Next request</p>
              <strong>{summary}</strong>
            </div>
            <div className="choice-list" aria-label="Choose treatment">
              {treatments.map((item) => (
                <button className="choice" data-active={item.name === treatment.name} key={item.name} type="button" onClick={() => setTreatment(item)}>
                  <span>{item.name}</span>
                  <span className="dose">{item.time}</span>
                </button>
              ))}
            </div>
            <div className="time-list" aria-label="Choose time">
              {times.map((item) => (
                <button className="time-key" data-active={item === time} key={item} type="button" onClick={() => setTime(item)}>
                  {item}
                </button>
              ))}
            </div>
            <button className="btn btn-primary btn-wide" type="button" onClick={() => setSheetOpen(true)}>Request this time</button>
          </div>
        </div>
      </section>

      <section className="section" id="treatments">
        <div className="container">
          <div className="head-block">
            <h2>Care, named plainly.</h2>
            <p className="lead">Each visit says what happens and how long to allow.</p>
          </div>
          <div className="treatment-rows">
            {treatments.map((item) => (
              <article className="treatment-row" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <span className="dose">{item.time}</span>
                <button type="button" onClick={() => { setTreatment(item); setSheetOpen(true); }}>Book</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section room" id="room">
        <div className="container room-grid">
          <figure className="room-photo" data-slot="photo-1" data-alt="Reception and waiting area of the clinic">
            <img src="https://parkdentalcare.in/assets/gallery-images/PD-d2d-1.jpg" width="1492" height="995" alt="Reception and waiting area of a dental clinic" loading="lazy" />
          </figure>
          <div className="room-copy">
            <h2>The room before the chair.</h2>
            <p>Patients see where they will wait, where treatment happens, and how booking works before they call.</p>
            <dl className="facts">
              <div><dt>First step</dt><dd>Request a time online</dd></div>
              <div><dt>Confirmation</dt><dd>Clinic replies before the visit</dd></div>
              <div><dt>At arrival</dt><dd>Reception checks the request</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section" id="visit">
        <div className="container visit-grid">
          <div>
            <h2>Visit details.</h2>
            <p className="lead">The practical facts sit beside the booking, not buried in a footer.</p>
          </div>
          <table className="visit-table">
            <tbody>
              <tr><th scope="row">Address</th><td>24 Green Lane, Dhaka</td></tr>
              <tr><th scope="row">Hours</th><td>Sat-Thu, 9:00-20:00</td></tr>
              <tr><th scope="row">Booking</th><td>Request online, clinic confirms</td></tr>
              <tr><th scope="row">Demo</th><td>Concept by Almoo Studio</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="close-band">
        <div className="container close-inner">
          <h2>Book the visit. Skip the chase.</h2>
          <button className="btn btn-primary" type="button" onClick={() => setSheetOpen(true)}>Book a visit</button>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>Luma Dental demo</p>
          <p data-credits>Photographs are demo stand-ins for the clinic’s own room and care photos.</p>
        </div>
      </footer>

      {sheetOpen && (
        <div className="sheet-backdrop" role="presentation" onClick={() => setSheetOpen(false)}>
          <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" onClick={(event) => event.stopPropagation()}>
            <h2 id="sheet-title">Request appointment</h2>
            <p>{summary}. This demo form does not send yet.</p>
            {sent ? (
              <p className="form-note" role="status">Nothing was sent. Connect the clinic inbox before using this form.</p>
            ) : (
              <form data-endpoint="" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
                <label>
                  Your name
                  <input name="name" autoComplete="name" placeholder="Full name" required />
                </label>
                <label>
                  Phone or WhatsApp
                  <input name="phone" autoComplete="tel" inputMode="tel" placeholder="Phone number" required />
                </label>
                <button className="btn btn-primary btn-wide" type="submit">Send request</button>
              </form>
            )}
            <button className="text-button" type="button" onClick={() => { setSheetOpen(false); setSent(false); }}>Close</button>
          </section>
        </div>
      )}
    </main>
  );
}
