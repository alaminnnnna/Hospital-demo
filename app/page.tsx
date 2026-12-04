import Link from "next/link";
import Booking from "./components/Booking";
import { faqs, images, treatments } from "./data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Dental care, without phone tag</p>
            <h1>
              Book the visit.
              <span className="accent-line">Skip the chase.</span>
            </h1>
            <p className="lead">
              Pick care, choose a time, and send the request. The clinic confirms before you travel, so the visit starts calm.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/book">
                Book a visit
              </Link>
              <Link className="btn btn-clear" href="/treatments">
                See treatments
              </Link>
            </div>
            <div className="hero-facts">
              <div className="fact">
                <strong>Same-day pain slots</strong>
                <span>For tooth pain that cannot wait</span>
              </div>
              <div className="fact">
                <strong>Plain prices first</strong>
                <span>Stages and costs before treatment</span>
              </div>
              <div className="fact">
                <strong>Clinic confirms</strong>
                <span>No payment to request a time</span>
              </div>
            </div>
          </div>
          <figure className="hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.hero} alt="Dentist speaking with a patient in a bright treatment room" />
            <figcaption>The treatment room, before the chair. Demo photograph.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Start with the request.</h2>
            <p>Choose care and a time here, then finish your details on the booking page.</p>
          </div>
          <Booking compact />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Care, named plainly.</h2>
            <p>Each visit says what happens, how long to allow, and how many visits it usually takes.</p>
          </div>
          <div className="rows">
            {treatments.slice(0, 4).map((item) => (
              <article className="row" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <span className="dose">{item.time}</span>
                <Link className="row-link" href="/book">
                  Book
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <figure className="photo-frame" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.reception} alt="Reception and waiting area of a dental clinic" loading="lazy" />
            <figcaption className="photo-caption">Reception and waiting area. Demo photograph.</figcaption>
          </figure>
          <div>
            <h2>Rooms set up to slow things down.</h2>
            <p className="lead">Patients see where they will wait, where treatment happens, and how booking works before they call.</p>
            <div className="numbered">
              <div>
                <b>01</b>
                <p>
                  <strong>Request a time online.</strong> No queue on the phone.
                </p>
              </div>
              <div>
                <b>02</b>
                <p>
                  <strong>The clinic replies first.</strong> You know the visit is held before you travel.
                </p>
              </div>
              <div>
                <b>03</b>
                <p>
                  <strong>Reception checks the request.</strong> Arrival takes a minute, not a form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Questions patients ask first.</h2>
            <p className="lead">Short answers, before the booking form.</p>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band">
            <h2>Ready when you are.</h2>
            <p>Pick a time that fits your day. The clinic confirms the visit before you come in.</p>
            <Link className="btn" href="/book">
              Book a visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
