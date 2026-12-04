import Link from "next/link";
import { images, treatments } from "../data";

export default function TreatmentsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Treatments</p>
          <h1>Care with the steps shown.</h1>
          <p>Every treatment lists what is included, how long to allow, and how many visits it usually takes.</p>
        </div>
        <div className="rows">
          {treatments.map((item) => (
            <article className="row" key={item.name}>
              <h3>{item.name}</h3>
              <p>
                {item.detail}
                <br />
                <strong>Includes:</strong> {item.included}. <strong>Visits:</strong> {item.visits}.
              </p>
              <span className="dose">{item.time}</span>
              <Link className="row-link" href="/book">
                Book
              </Link>
            </article>
          ))}
        </div>
        <div className="two-col" style={{ marginTop: 44 }}>
          <figure className="photo-frame" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.care} alt="Dentist examining a patient" loading="lazy" />
            <figcaption className="photo-caption">Care in the treatment room. Demo photograph.</figcaption>
          </figure>
          <div>
            <h2>Not sure which visit fits?</h2>
            <p className="lead">Start with a check-up and clean. The dentist names the next step after seeing the teeth, not before.</p>
            <Link className="btn btn-primary" href="/book">
              Book a check-up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
