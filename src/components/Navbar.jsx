export function Navbar({
  isOverlayOpen,
  introDone,
  onBackToGallery,
  onOpenPortfolio,
  onOpenBooking,
}) {
  const animCls = `nav-item-anim${introDone ? ' shown' : ''}`;

  return (
    <header className={`nav${isOverlayOpen ? ' is-page' : ''}`} id="nav">
      <a
        href="#"
        className={`nav-logo ${animCls}`}
        onClick={(e) => {
          e.preventDefault();
          onBackToGallery();
        }}
      >
        <img src="/assets/profile.jpg" alt="A To Z Film & Photography" className="nav-avatar" />
        <span>A To Z Film &amp; Photography</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        <a href="#" className={animCls} onClick={(e) => { e.preventDefault(); onBackToGallery(); }}>3D Hall</a>
        <a href="#" className={animCls} onClick={(e) => { e.preventDefault(); onOpenPortfolio('sec-portfolio'); }}>Portfolio</a>
        <a href="#" className={animCls} onClick={(e) => { e.preventDefault(); onOpenPortfolio('sec-services'); }}>Services</a>
        <a href="#" className={animCls} onClick={(e) => { e.preventDefault(); onOpenPortfolio('sec-process'); }}>Process</a>
      </nav>

      <div className="nav-right">
        <a
          href="https://www.instagram.com/atozfilmphotography/"
          target="_blank"
          rel="noopener noreferrer"
          className={`nav-ig-btn ${animCls}`}
        >
          @atozfilmphotography
        </a>
        <button type="button" className={`nav-cta-btn ${animCls}`} onClick={() => onOpenBooking()}>
          Book a Shoot →
        </button>
      </div>
    </header>
  );
}
