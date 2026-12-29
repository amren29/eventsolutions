"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./welcome.module.css";

const projects = [
  { image: "maxis.jpg", title: "Maxis Kaamatan 2026", path: "project-maxis" },
  { image: "cortina-watch.jpg", title: "Cortina Watch", path: "share/cortina-watch" },
  { image: "risda-2026.jpg", title: "RISDA Sabah 2026", path: "project-risda-2026" },
];

export default function ProjectGallery({ website }: { website: string }) {
  const [active, setActive] = useState(0);
  const current = projects[active];
  function move(direction: number) {
    setActive((index) => (index + direction + projects.length) % projects.length);
  }

  return (
    <section className={styles.gallery} aria-label="Featured projects">
      <div className={styles.backdrop} aria-hidden>
        {projects.map(({ image }, index) => (
          <img
            key={image}
            src={"/welcome/" + image}
            alt=""
            fetchPriority={index === 0 ? "high" : "low"}
            className={index === active ? styles.visible : undefined}
          />
        ))}
      </div>
      <div className={styles.caption} aria-live="polite" aria-atomic="true">
        <span className={styles.count}>
          {String(active + 1).padStart(2, "0")}<span> / {String(projects.length).padStart(2, "0")}</span>
        </span>
        <a href={website + current.path}>
          {current.title} <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}>
          <ArrowLeft size={20} aria-hidden />
        </button>
        <button type="button" aria-label="Next project" onClick={() => move(1)}>
          <ArrowRight size={20} aria-hidden />
        </button>
      </div>
    </section>
  );
}
