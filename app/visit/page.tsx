import Link from "next/link";
import { images } from "../data";

export default function VisitPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Your visit</p>
          <h1>The practical facts, beside the booking.</h1>
          <p>Address, hours, and arrival steps sit where patients look for them.</p>
        </div>

        <div className="band" style={{ marginBottom: 36 }}>
          <h2>In pain today?</h2>
          <p>Choose the tooth pain visit and the earliest time. The clinic replies before the visit with what to do until then.</p>
          <Link className="btn" href="/book">
            Request a pain visit
          </Link>
        </div>

        <div className="two-col">
          <table className="visit-table">
            <tbody>
              <tr>
                <th scope="row">Address</th>
                <td>24 Green Lane, Dhaka</td>
              </tr>
              <tr>
                <th scope="row">Hours</th>
                <td>Sat-Thu, 9:00-20:00</td>
              </tr>
              <tr>
                <th scope="row">Booking</th>
                <td>Request online, clinic confirms</td>
              </tr>
              <tr>
                <th scope="row">Payment</th>
                <td>At the clinic, after the visit plan is agreed</td>
              </tr>
              <tr>
                <th scope="row">Bring</th>
                <td>Recent X-rays or reports if you have them</td>
              </tr>
            </tbody>
          </table>
          <figure className="photo-frame" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.reception} alt="Reception and waiting area of a dental clinic" loading="lazy" />
            <figcaption className="photo-caption">Reception checks your request when you arrive.</figcaption>
          </figure>
        </div>

        <div className="numbered" style={{ marginTop: 40 }}>
          <div>
            <b>01</b>
            <p>
              <strong>Request.</strong> Pick care, day, and time online.
            </p>
          </div>
          <div>
            <b>02</b>
            <p>
              <strong>Confirmation.</strong> The clinic replies and holds the visit.
            </p>
          </div>
          <div>
            <b>03</b>
            <p>
              <strong>Arrival.</strong> Reception checks the request and seats you.
            </p>
          </div>
          <div>
            <b>04</b>
            <p>
              <strong>Next step.</strong> You leave knowing what happens next and when.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
