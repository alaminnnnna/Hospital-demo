"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buzz } from "../theme";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Care" },
  { href: "/visit", label: "Visit" },
  { href: "/doctor", label: "Dentist" },
  { href: "/book", label: "Book" },
  { href: "/about", label: "About" },
];

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="tab-bar" aria-label="Mobile">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          data-active={pathname === tab.href}
          aria-current={pathname === tab.href ? "page" : undefined}
          onClick={() => buzz(8)}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
