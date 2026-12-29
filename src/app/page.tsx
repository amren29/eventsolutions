import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import ProjectGallery from "./ProjectGallery";
import styles from "./welcome.module.css";

const website = "https://www.proeventexhibitworks.my/";

export const metadata: Metadata = {
  title: "Pro Event Solutions | Visit Pro Event & Exhibit Works",
  description:
    "Find our latest events and exhibition projects in Sabah and request a quotation at proeventexhibitworks.my.",
  icons: { icon: "/welcome/FAVICON.png" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.eventsolutions.my/" },
  openGraph: {
    title: "Pro Event Solutions | Our website has moved",
    description: "See our latest work at Pro Event & Exhibit Works.",
    url: "https://www.eventsolutions.my/",
    images: [{ url: "https://www.eventsolutions.my/welcome/maxis.jpg", alt: "Maxis Kaamatan at KDCA" }],
  },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href={website} className={styles.logo}>
          <img src="/welcome/pro-event.svg" alt="Pro Event & Exhibit Works" width="180" height="41" />
        </a>
        <nav aria-label="Quick links" className={styles.nav}>
          <a href="/products">Products</a>
          <a href={website + "contact"} className={styles.quote}>
            Get a quote <ArrowUpRight aria-hidden size={18} />
          </a>
        </nav>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.label}>Pro Event Solutions</p>
          <h1>Our website<br />has moved<span>.</span></h1>
          <p className={styles.description}>
            Explore our latest events and exhibitions, browse our services and
            request a quote at Pro Event &amp; Exhibit Works.
          </p>
          <a className={styles.visit} href={website}>
            <span>Visit proeventexhibitworks.my</span>
            <ArrowUpRight size={23} strokeWidth={2} aria-hidden />
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <p className={styles.location}><MapPin size={17} aria-hidden /> Kota Kinabalu, Sabah</p>
        <ProjectGallery website={website} />
      </footer>
    </div>
  );
}
