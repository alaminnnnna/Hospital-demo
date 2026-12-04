"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buzz, useTheme } from "../theme";

const links = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Treatments" },
  { href: "/visit", label: "Visit" },
  { href: "/doctor", label: "Dentist" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const { openPicker } = useTheme();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Lumen Dental home" onClick={() => buzz(8)}>
          Lumen Dental
        </Link>
        <nav className="main-nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              data-active={pathname === link.href}
              onClick={() => buzz(8)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="palette-button" onClick={openPicker} aria-label="Change colour theme">
            <span className="palette-dot" aria-hidden="true" />
            Colour
          </button>
          <Link className="btn btn-primary btn-small" href="/book" onClick={() => buzz(10)}>
            Book a visit
          </Link>
        </div>
      </div>
    </header>
  );
}
