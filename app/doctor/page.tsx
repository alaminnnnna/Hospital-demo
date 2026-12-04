import Link from "next/link";
import { images } from "../data";

export default function DoctorPage() {
  return (
    <section className="section">
      <div className="container two-col">
        <div>
          <p className="eyebrow">The dentist</p>
          <h1>Dr. Maya Sen</h1>
          <p className="lead">
            I explain the cause before the treatment, and the stages before the cost. If a tooth can wait, I say so. If it cannot, I show you why.
          </p>
          <div className="numbered">
            <div>
              <b>01</b>
              <p>
                <strong>Plain words first.</strong> No treatment names without what they mean for your tooth.
              </p>
            </div>
            <div>
              <b>02</b>
              <p>
                <strong>Pain before polish.</strong> Relief comes before cosmetic work.
              </p>
            </div>
            <div>
              <b>03</b>
              <p>
                <strong>A plan you can keep.</strong> Visits, stages, and home care in writing.
              </p>
            </div>
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book with Dr. Sen
            </Link>
          </div>
          <p className="photo-caption">Signed, Dr. Maya Sen — demo profile for this Almoo Studio concept.</p>
        </div>
        <figure className="photo-frame" style={{ margin: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.smile} alt="Dentist smiling in the clinic" loading="lazy" />
          <figcaption className="photo-caption">Demo photograph for the dentist profile.</figcaption>
        </figure>
      </div>
    </section>
  );
}
