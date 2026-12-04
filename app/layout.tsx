import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";
import TabBar from "./components/TabBar";
import ThemePicker from "./components/ThemePicker";
import { ThemeProvider } from "./theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumen Dental — Book a visit",
  description: "A calm dental clinic demo by Almoo Studio. Pick care, choose a time, send the request.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="porcelain">
      <head>
        <meta name="theme-color" content="#f6f1e7" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Public+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-grid">
              <div>
                <p className="wordmark">Lumen Dental</p>
                <p className="footer-note">Demo site by Almoo Studio. Photographs are demo stand-ins for the clinic's own rooms.</p>
              </div>
              <nav aria-label="Footer">
                <Link href="/treatments">Treatments</Link>
                <Link href="/visit">Visit</Link>
                <Link href="/doctor">Dentist</Link>
                <Link href="/book">Book a visit</Link>
                <Link href="/about">About this demo</Link>
              </nav>
              <div className="footer-facts">
                <p>24 Green Lane, Dhaka</p>
                <p>Sat-Thu, 9:00-20:00</p>
                <p>Request online, clinic confirms</p>
              </div>
            </div>
          </footer>
          <TabBar />
          <ThemePicker />
        </ThemeProvider>
      </body>
    </html>
  );
}
