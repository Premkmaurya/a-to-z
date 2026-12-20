import { useEffect, useRef, useState } from 'react';
import { COVERAGES, DELIVS, STORIES } from '../data/portfolio';
import { buildWhatsAppUrl } from './WhatsAppButton';

export function StoryDetail({
  open,
  storyIdx,
  flyOrigin,
  onSelectStory,
  onBookStyle,
}) {
  const sectionRef = useRef(null);
  const artRef = useRef(null);

  const [coverage, setCoverage] = useState(COVERAGES[0]);
  const [deliv, setDeliv] = useState(DELIVS[0]);
  const [detailsShown, setDetailsShown] = useState(false);
  const [hiddenForFly, setHiddenForFly] = useState(false);
  const [openAcc, setOpenAcc] = useState({});

  const story = STORIES[storyIdx] || STORIES[0];

  useEffect(() => {
    if (!open) {
      setDetailsShown(false);
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sectionRef.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });

    setDetailsShown(false);
    const timer = setTimeout(() => setDetailsShown(true), reduced ? 0 : 1000);

    let anim = null;
    const raf = requestAnimationFrame(() => {
      const art = artRef.current;
      if (!art || !flyOrigin || flyOrigin.width <= 0 || reduced) return;
      const toRect = art.getBoundingClientRect();
      if (toRect.width <= 0) return;

      setHiddenForFly(true);
      const flyer = document.createElement('div');
      flyer.className = 'flyer';
      flyer.style.left = `${toRect.left}px`;
      flyer.style.top = `${toRect.top}px`;
      flyer.style.width = `${toRect.width}px`;
      flyer.style.height = `${toRect.height}px`;
      flyer.style.backgroundImage = `url("${story.img}")`;
      document.body.appendChild(flyer);

      const dx = flyOrigin.left - toRect.left;
      const dy = flyOrigin.top - toRect.top;
      const sx = flyOrigin.width / toRect.width;
      const sy = flyOrigin.height / toRect.height;

      anim = flyer.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          { transform: 'translate(0, 0) scale(1, 1)' },
        ],
        { duration: 300, easing: 'cubic-bezier(.25,.75,.25,1)' }
      );
      anim.onfinish = () => {
        flyer.remove();
        setHiddenForFly(false);
      };
    });

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      if (anim) anim.cancel();
      document.querySelectorAll('.flyer').forEach((f) => f.remove());
      setHiddenForFly(false);
    };
  }, [open, storyIdx, flyOrigin, story.img]);

  const related = [1, 2, 3, 4].map((k) => (storyIdx + k) % STORIES.length);

  return (
    <section id="page" ref={sectionRef} className={open ? 'open' : ''} aria-hidden={!open}>
      <div className="page-wrap">
        <div className="page-left">
          <div
            ref={artRef}
            className={`page-art${hiddenForFly ? ' hidden-for-fly' : ''}`}
            style={{ backgroundImage: `url("${story.img}")` }}
          />
          <div className={`page-meta-row page-details-fade${detailsShown ? ' shown' : ''}`}>
            <span>{story.date}</span>
            <span className="page-meta-room">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              A To Z Moradabad
            </span>
            <a href="https://www.instagram.com/atozfilmphotography/" target="_blank" rel="noopener noreferrer">
              IG ↗
            </a>
          </div>
        </div>

        <div className={`page-right page-details-fade${detailsShown ? ' shown' : ''}`}>
          <div className="page-cat-badge">{story.category}</div>
          <h2 className="page-title">{story.title}</h2>
          <div className="page-artist">A To Z Film &amp; Photography · Moradabad</div>
          <p className="page-desc">{story.desc}</p>
          <div className="page-price">Captured {story.date} · @atozfilmphotography</div>
          <div className="page-tax">Available in Moradabad &amp; destination shoots across India.</div>

          <div className="opt-groups">
            <div>
              <div className="opt-label">
                COVERAGE <span>{coverage}</span>
              </div>
              <div className="opt-chips">
                {COVERAGES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`chip${coverage === c ? ' selected' : ''}`}
                    onClick={() => setCoverage(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="opt-label">
                DELIVERABLES <span>{deliv}</span>
              </div>
              <div className="opt-chips">
                {DELIVS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`chip${deliv === d ? ' selected' : ''}`}
                    onClick={() => setDeliv(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="buy-row">
            <button
              type="button"
              className="book-style-btn"
              onClick={() => onBookStyle(story.category, `Inspired by "${story.title}" (${coverage}, ${deliv})`)}
            >
              BOOK THIS STYLE →
            </button>
          </div>

          <div className="quick-contact-row">
            <a href="tel:+919639222441">Call +91 96392 22441</a>
            <a
              href={buildWhatsAppUrl(
                `Hi A To Z Film & Photography, I'm interested in "${story.title}" (${coverage}, ${deliv}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us ↗
            </a>
            <a href="https://www.instagram.com/atozfilmphotography/" target="_blank" rel="noopener noreferrer">
              DM @atozfilmphotography
            </a>
          </div>

          <div className="accordions">
            {[
              {
                title: 'What’s Included in Coverage',
                body: 'Candid & traditional photography, 4K cinematic highlight film, aerial drone coverage, and custom color grading tailored to your celebration.',
              },
              {
                title: 'Turnaround & Delivery',
                body: 'Sneak-peek reels within 48 hours, full curated online gallery in 2–3 weeks, and handcrafted heirloom photo albums.',
              },
              {
                title: 'Booking & Travel',
                body: 'Based in Moradabad and available for destination weddings, pre-wedding shoots, baby milestones, and commercial product shoots nationwide.',
              },
            ].map((acc, i) => {
              const isOpen = !!openAcc[i];
              return (
                <div key={acc.title} className={`acc-item${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="acc-head"
                    onClick={() => setOpenAcc((prev) => ({ ...prev, [i]: !prev[i] }))}
                  >
                    <span>{acc.title}</span>
                    <span className="acc-plus">+</span>
                  </button>
                  <div className="acc-body" style={{ height: isOpen ? 'auto' : '0px' }}>
                    <div className="acc-body-inner">{acc.body}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`collection-band page-details-fade${detailsShown ? ' shown' : ''}`}>
        <h3 className="collection-heading">MORE FROM @ATOZFILMPHOTOGRAPHY</h3>
        <div className="collection-row">
          {related.map((idx) => {
            const s = STORIES[idx];
            return (
              <div
                key={idx}
                className="card"
                onClick={(e) => {
                  const imgEl = e.currentTarget.querySelector('.card-img');
                  const rect = imgEl.getBoundingClientRect();
                  onSelectStory(idx, { left: rect.left, top: rect.top, width: rect.width, height: rect.height });
                }}
              >
                <div className="card-img" style={{ backgroundImage: `url("${s.img}")` }} />
                <div className="card-title">{s.title}</div>
                <div className="card-artist">
                  {s.category} · {s.date}
                </div>
                <div className="card-price">View Story →</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
