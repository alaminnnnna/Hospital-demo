import Booking from "../components/Booking";
import { images } from "../data";

export default function BookPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Book a visit</p>
          <h1>Three steps. No phone tag.</h1>
          <p>Choose care, pick a day and time, then add your details. The clinic confirms before the visit.</p>
        </div>
        <Booking />
        <div className="two-col" style={{ marginTop: 44 }}>
          <figure className="photo-frame" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.hero} alt="Dentist speaking with a patient in a bright treatment room" loading="lazy" />
            <figcaption className="photo-caption">The treatment room. Demo photograph.</figcaption>
          </figure>
          <div>
            <h2>What happens next</h2>
            <div className="numbered">
              <div>
                <b>01</b>
                <p>
                  <strong>You copy the request summary.</strong> In a live clinic site it would go to the clinic inbox.
                </p>
              </div>
              <div>
                <b>02</b>
                <p>
                  <strong>The clinic confirms.</strong> You hear back before you travel.
                </p>
              </div>
              <div>
                <b>03</b>
                <p>
                  <strong>You arrive.</strong> Reception already has your request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
