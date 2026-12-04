export function SiteHeader() {
  return (
    <header className="site-header floating-header">
      <a className="wordmark" href="/" aria-label="Anshu Kumari — home">
        <img className="header-avatar" src="/images/illustration-guitar.png" alt="" />
          <span>Anshu</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/#work">Projects</a>
        <a href="/about">About</a>
        <a href="/#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        <a className="resume-link" href="/downloads/Anshu_kumari.pdf" download>Resume <span aria-hidden="true">↓</span></a>
      </nav>
    </header>
  );
}
