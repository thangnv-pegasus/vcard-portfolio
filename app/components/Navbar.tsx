'use client';

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const pages = ['About', 'Resume', 'Portfolio', 'Blog', 'Contact'];

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {pages.map((page) => (
          <li className="navbar-item" key={page}>
            <button
              className={`navbar-link ${
                activePage === page.toLowerCase() ? 'active' : ''
              }`}
              onClick={() => onNavigate(page.toLowerCase())}
              data-nav-link
            >
              {page}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
