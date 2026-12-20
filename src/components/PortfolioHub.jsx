import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, PACKAGES, PROCESS_STEPS, STORIES } from '../data/portfolio';
import { buildWhatsAppUrl } from './WhatsAppButton';

export function PortfolioHub({ open, scrollTarget, onSelectStory, onOpenBooking }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (scrollTarget) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      });
    } else if (sectionRef.current) {
      sectionRef.current.scrollTop = 0;
    }
  }, [open, scrollTarget]);

  const filtered = STORIES.map((s, idx) => ({ ...s, idx })).filter(
    (s) => activeCategory === 'All' || s.category === activeCategory
  );

  return (
    <section id="list" ref={sectionRef} className={open ? 'open' : ''} aria-hidden={!open}>
      <div className="studio-hero">
        <div className="studio-profile">
          <img src="/assets/profile.jpg" alt="A To Z Film & Photography" className="studio-avatar" />
          <div>
            <h2 className="studio-name">A To Z Film &amp; Photography</h2>
            <p className="studio-bio">
              Capturing Timeless Stories in Moradabad — Wedding, Pre-Wedding, Baby, Product, Drone &amp; Cinematic Highlights.
            </p>
            <div className="studio-stats">139 STORIES · 399 FOLLOWERS · 📍 MORADABAD · ☎️ +91 96392 22441</div>
          </div>
        </div>
        <div className="studio-ctas">
          <button type="button" className="btn-primary" onClick={() => onOpenBooking()}>
            Book Your Date →
          </button>
          <a href="tel:+919639222441" className="btn-outline">
            Call 9639222441
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline btn-wa"
          >
            WhatsApp ↗
          </a>
          <a
            href="https://www.instagram.com/atozfilmphotography/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Instagram ↗
          </a>
        </div>
      </div>

      <div className="section-bar" id="sec-portfolio">
        <h2 className="list-heading">SELECTED PORTFOLIO</h2>
        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="list-grid">
        {filtered.map((s) => (
          <div
            key={s.idx}
            className="card"
            onClick={(e) => {
              const imgEl = e.currentTarget.querySelector('.card-img');
              const rect = imgEl.getBoundingClientRect();
              onSelectStory(s.idx, { left: rect.left, top: rect.top, width: rect.width, height: rect.height });
            }}
          >
            <div className="card-img" style={{ backgroundImage: `url("${s.img}")` }} />
            <div className="card-title">{s.title}</div>
            <div className="card-artist">
              {s.category} · {s.date}
            </div>
            <div className="card-price">View Story →</div>
          </div>
        ))}
      </div>

      <div className="hub-section" id="sec-services">
        <div className="section-bar">
          <h2 className="list-heading">PACKAGES &amp; SERVICES</h2>
        </div>
        <div className="packages-grid">
          {PACKAGES.map((pkg) => (
            <div key={pkg.title} className="pkg-card">
              <div className="pkg-tag">{pkg.tag}</div>
              <h3 className="pkg-title">{pkg.title}</h3>
              <div className="pkg-price">{pkg.price}</div>
              <ul className="pkg-list">
                {pkg.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button type="button" className="pkg-cta" onClick={() => onOpenBooking(pkg.title)}>
                Select &amp; Book →
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="hub-section" id="sec-process">
        <div className="section-bar">
          <h2 className="list-heading">HOW WE WORK</h2>
        </div>
        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="process-step">
              <div className="process-num">{step.num}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="cta-banner">
          <div>
            <h3 className="cta-banner-title">READY TO CAPTURE YOUR STORY?</h3>
            <p className="cta-banner-sub">
              Reserve your 2026–2027 wedding, pre-wedding, or commercial shoot with A To Z Film &amp; Photography.
            </p>
          </div>
          <div className="studio-ctas">
            <button type="button" className="btn-primary" onClick={() => onOpenBooking()}>
              Inquire Now →
            </button>
            <a href="tel:+919639222441" className="btn-outline">
              ☎️ +91 96392 22441
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline btn-wa"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
