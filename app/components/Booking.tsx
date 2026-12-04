"use client";

import { useMemo, useState } from "react";
import { days, images, times, treatments } from "../data";
import { buzz } from "../theme";

export default function Booking({ compact = false }: { compact?: boolean }) {
  const [treatment, setTreatment] = useState(treatments[0]);
  const [day, setDay] = useState(days[1]);
  const [time, setTime] = useState(times[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const summary = useMemo(
    () => `${treatment.name} · ${day} · ${time} · ${treatment.time}`,
    [treatment, day, time],
  );

  const progress = name.trim() && phone.trim() ? 3 : treatment && time ? 2 : 1;

  async function copySummary() {
    if (!name.trim() || !phone.trim()) {
      setError("Add your name and phone so the clinic can reply.");
      buzz([40, 30, 40]);
      return;
    }
    setError("");
    const text = `Visit request: ${summary}. Name: ${name.trim()}. Phone: ${phone.trim()}.${note.trim() ? ` Note: ${note.trim()}` : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      buzz([12, 40, 12]);
    } catch {
      setCopied(false);
      setError("Copy did not work here. Your summary is shown on the right.");
      buzz([40, 30, 40]);
    }
  }

  return (
    <div className={compact ? "booking booking-compact" : "booking"}>
      <div className="booking-main">
        <div className="progress" aria-label={`Step ${progress} of 3`}>
          <span data-on={progress >= 1} />
          <span data-on={progress >= 2} />
          <span data-on={progress >= 3} />
        </div>

        <fieldset className="step">
          <legend>1. Choose care</legend>
          <div className="choice-list">
            {treatments.map((item) => (
              <button
                key={item.name}
                type="button"
                className="choice"
                data-active={item.name === treatment.name}
                aria-pressed={item.name === treatment.name}
                onClick={() => {
                  setTreatment(item);
                  setCopied(false);
                  buzz(10);
                }}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.detail}</small>
                </span>
                <span className="dose">{item.time}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="step">
          <legend>2. Pick a day and time</legend>
          <div className="chip-row" aria-label="Choose day">
            {days.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                data-active={item === day}
                aria-pressed={item === day}
                onClick={() => {
                  setDay(item);
                  setCopied(false);
                  buzz(8);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="chip-row" aria-label="Choose time">
            {times.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                data-active={item === time}
                aria-pressed={item === time}
                onClick={() => {
                  setTime(item);
                  setCopied(false);
                  buzz(8);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        {!compact && (
          <fieldset className="step">
            <legend>3. Your details</legend>
            <div className="field-grid">
              <label>
                Your name
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Full name" />
              </label>
              <label>
                Phone or WhatsApp
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Phone number"
                />
              </label>
            </div>
            <label>
              Anything the clinic should know? <span className="optional">Optional</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Pain since Tuesday, sensitive to cold..." />
            </label>
          </fieldset>
        )}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <aside className="summary-card" aria-label="Visit summary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images.smile} alt="Dentist smiling in the clinic" loading="lazy" />
        <p className="summary-kicker">Your request</p>
        <h3>{treatment.name}</h3>
        <dl>
          <div>
            <dt>When</dt>
            <dd>
              {day}, {time}
            </dd>
          </div>
          <div>
            <dt>Allow</dt>
            <dd>{treatment.time}</dd>
          </div>
          <div>
            <dt>Visits</dt>
            <dd>{treatment.visits}</dd>
          </div>
          <div>
            <dt>Includes</dt>
            <dd>{treatment.included}</dd>
          </div>
        </dl>
        <p className="summary-line">{summary}</p>
        {!compact && (
          <button type="button" className="btn btn-primary btn-wide" onClick={copySummary}>
            {copied ? "Summary copied" : "Copy request summary"}
          </button>
        )}
        <p className="summary-note">
          {copied
            ? "Copied. In a live clinic site this would go to the clinic inbox."
            : "Demo only: nothing is sent. The clinic confirms before any visit."}
        </p>
      </aside>
    </div>
  );
}
