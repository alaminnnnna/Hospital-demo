"use client";

import { themes, useTheme } from "../theme";

export default function ThemePicker() {
  const { theme, pickerOpen, choose, closePicker } = useTheme();
  if (!pickerOpen) return null;

  return (
    <div className="picker-backdrop" role="presentation" onClick={closePicker}>
      <section
        className="picker"
        role="dialog"
        aria-modal="true"
        aria-labelledby="picker-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="picker-kicker">Lumen Dental</p>
        <h2 id="picker-title">Pick a colour. The site opens in it.</h2>
        <p className="picker-note">You can change it any time from the palette button.</p>
        <div className="swatch-grid">
          {themes.map((item) => (
            <button
              key={item.id}
              type="button"
              className="swatch"
              data-active={item.id === theme}
              onClick={() => choose(item.id)}
              aria-pressed={item.id === theme}
            >
              <span className="swatch-dot" style={{ background: item.swatch, color: item.ink }} aria-hidden="true">
                Aa
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <button type="button" className="text-button" onClick={closePicker}>
          Keep current colour
        </button>
      </section>
    </div>
  );
}
