"use client";

import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { siteContent } from "@/content/profile";

type TiltStyle = CSSProperties & {
  "--tilt-x": string;
  "--tilt-y": string;
};

export default function Home() {
  const featuredProject = siteContent.experience[0];
  const researchRole = siteContent.experience[1];
  const leadershipRole = siteContent.experience[2];
  const linkedInUrl = siteContent.links.find((link) => link.label === "LinkedIn")?.href ?? "#";
  const githubUrl = siteContent.links.find((link) => link.label === "GitHub")?.href ?? "#";
  const sectionIds = useMemo(() => siteContent.nav.map((item) => item.href.slice(1)), []);

  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        threshold: [0.25, 0.5, 0.7],
        rootMargin: "-18% 0px -35% 0px",
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  useEffect(() => {
    const handleScrollProgress = () => {
      const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = totalScrollable > 0 ? window.scrollY / totalScrollable : 0;
      setScrollProgress(Math.max(0, Math.min(1, nextProgress)));
    };

    handleScrollProgress();
    window.addEventListener("scroll", handleScrollProgress, { passive: true });
    window.addEventListener("resize", handleScrollProgress);

    return () => {
      window.removeEventListener("scroll", handleScrollProgress);
      window.removeEventListener("resize", handleScrollProgress);
    };
  }, []);

  const handleHeroMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;
    const tiltX = (0.5 - relativeY) * 8;
    const tiltY = (relativeX - 0.5) * 10;
    setTilt({ x: tiltX, y: tiltY });
  };

  const resetHeroTilt = () => {
    setTilt({ x: 0, y: 0 });
  };

  const heroTiltStyle: TiltStyle = {
    "--tilt-x": `${tilt.x.toFixed(2)}deg`,
    "--tilt-y": `${tilt.y.toFixed(2)}deg`,
  };

  const spotlightMetrics = siteContent.metrics.slice(0, 2);

  return (
    <div className="page-root">
      <div className="ambient-layer" aria-hidden>
        <span className="ambient-blob blob-a" />
        <span className="ambient-blob blob-b" />
        <span className="ambient-grid" />
      </div>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#home">
            Carlos Morett
          </a>
          <nav aria-label="Primary navigation" className="site-nav">
            <ul>
              {siteContent.nav.map((item) => {
                const sectionId = item.href.slice(1);
                const isActive = activeSection === sectionId;

                return (
                  <li key={item.href}>
                    <a className={isActive ? "is-active" : undefined} href={item.href}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="scroll-progress" aria-hidden>
          <span style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>
      </header>

      <main>
        <section id="home" className="section hero">
          <div className="shell hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Research and Entrepreneurship | Mexico City</p>
              <h1>{siteContent.name}</h1>
              <p className="hero-tagline">{siteContent.tagline}</p>
              <p className="hero-intro">
                I build rigorous technical systems that can improve lives at scale, from AI-guided
                water infrastructure to detector-focused physics research.
              </p>
              <div className="hero-ribbon" aria-hidden>
                <span>AI for Water</span>
                <span>Physics Track</span>
                <span>Youth Leadership</span>
              </div>
              <div className="cta-row">
                <a className="button-primary" href="mailto:cmorettld@gmail.com">
                  Email Carlos
                </a>
                <a
                  className="button-secondary"
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="button-secondary"
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="hero-visual reveal delay-1">
              <div className="hero-orbit" aria-hidden>
                <span />
                <span />
                <span />
              </div>

              <div
                className="hero-image-frame interactive-tilt"
                onMouseMove={handleHeroMove}
                onMouseLeave={resetHeroTilt}
                style={heroTiltStyle}
              >
                <Image
                  src="/images/carlos-portrait.png"
                  alt="Portrait of Carlos Morett"
                  width={1696}
                  height={2528}
                  priority
                  sizes="(max-width: 900px) 80vw, 36vw"
                />
              </div>

              <div className="hero-signal-grid reveal delay-2">
                {spotlightMetrics.map((metric) => (
                  <article key={metric.label} className="signal-card">
                    <p className="signal-label">{metric.label}</p>
                    <p className="signal-value">{metric.value}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section tone-soft">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow">About</p>
              <h2>Technical depth with public-impact intent</h2>
            </div>
            <p className="section-copy reveal delay-1">{siteContent.bio}</p>

            <div className="chip-row reveal delay-2">
              <span>Water Infrastructure AI</span>
              <span>Detector and Particle Research</span>
              <span>Youth-led Impact</span>
            </div>

            <div className="trajectory-row reveal delay-2">
              <div>
                <span>2024</span>
                Tlaloc Founded
              </div>
              <div>
                <span>2025</span>
                UNAM Research Role
              </div>
              <div>
                <span>2025+</span>
                Water Parliament Leadership
              </div>
            </div>

            <div className="metric-grid">
              {siteContent.metrics.map((metric, index) => (
                <article
                  key={metric.label}
                  className="metric-card motion-card"
                  style={{ animationDelay: `${180 + index * 100}ms` }}
                >
                  <p className="metric-label">{metric.label}</p>
                  <p className="metric-value">{metric.value}</p>
                  {metric.note ? <p className="metric-note">{metric.note}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow">Work</p>
              <h2>Building at the intersection of AI, infrastructure, and physics</h2>
            </div>

            <div className="work-timeline">
              <article className="work-card feature reveal delay-1">
                <span className="timeline-pin" aria-hidden />
                <div className="work-header">
                  <div>
                    <p className="work-kicker">{featuredProject.org}</p>
                    <h3>{featuredProject.title}</h3>
                    <p className="work-period">{featuredProject.period}</p>
                  </div>
                  <Image src="/images/tlaloc-logo.png" alt="Tlaloc project logo" width={96} height={96} />
                </div>
                <p>{featuredProject.summary}</p>
                <p>
                  The system combines AI and IoT data to recommend near-optimal pump configurations in
                  real time, aiming to reduce leakage, improve distribution fairness, and strengthen
                  urban water resilience.
                </p>
              </article>

              <article className="work-card reveal delay-2">
                <span className="timeline-pin" aria-hidden />
                <p className="work-kicker">{researchRole.org}</p>
                <h3>{researchRole.title}</h3>
                <p className="work-period">{researchRole.period}</p>
                <p>{researchRole.summary}</p>
              </article>

              <article className="work-card reveal delay-3">
                <span className="timeline-pin" aria-hidden />
                <p className="work-kicker">{leadershipRole.org}</p>
                <h3>{leadershipRole.title}</h3>
                <p className="work-period">{leadershipRole.period}</p>
                <p>{leadershipRole.summary}</p>
              </article>
            </div>
          </div>
        </section>

        <section id="impact" className="section tone-soft">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow">Impact</p>
              <h2>Recognition, leadership, and practical outcomes</h2>
            </div>

            <div className="impact-marquee" aria-hidden>
              <div className="impact-marquee-track">
                <span>
                  AI for Water | Youth Leadership | Detector Modeling | Entrepreneurship | Social
                  Impact |
                </span>
                <span>
                  AI for Water | Youth Leadership | Detector Modeling | Entrepreneurship | Social
                  Impact |
                </span>
              </div>
            </div>

            <div className="impact-layout">
              <figure className="impact-image reveal delay-1">
                <Image
                  src="/images/carlos-presentation-un.jpg"
                  alt="Carlos Morett presenting at an international stage with national flags behind him"
                  width={1280}
                  height={853}
                  sizes="(max-width: 900px) 92vw, 48vw"
                />
              </figure>

              <div className="achievement-grid">
                {siteContent.achievements.map((item, index) => (
                  <article
                    key={item.title}
                    className="achievement-card motion-card"
                    style={{ animationDelay: `${220 + index * 120}ms` }}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <p className="compact-note reveal delay-2">
              Acting and modeling remain a secondary creative discipline, with experience across film
              and streaming productions.
            </p>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="shell">
            <div className="contact-card reveal">
              <p className="eyebrow">Contact</p>
              <h2>Open to research, speaking, and mission-driven collaborations</h2>
              <p>
                For opportunities and collaborations, reach me directly via email. You can also explore
                my latest profiles and publications below.
              </p>
              <a className="button-primary" href="mailto:cmorettld@gmail.com">
                cmorettld@gmail.com
              </a>

              <ul className="link-list" aria-label="External profile links">
                {siteContent.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <p className="last-updated">
                Last updated: February 12, 2026 (aligned with CV and LinkedIn updates from late 2025
                to early 2026).
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <p>Carlos Morett | Mexico City</p>
        </div>
      </footer>
    </div>
  );
}
