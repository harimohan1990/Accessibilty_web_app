export function Header() {
  return (
    <header className="site-header" role="banner">
      <nav className="main-nav" role="navigation" aria-label="Main navigation">
        <ul className="nav-list">
          <li>
            <a href="#main-content">Home</a>
          </li>
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <div className="hero">
        <h1>Accessible for All</h1>
        <p className="tagline">A website designed with everyone in mind</p>
      </div>
    </header>
  )
}
