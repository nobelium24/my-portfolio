import { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (darkMode: boolean) => void;
}

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Header = ({ darkMode, setDarkMode }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <a href="#top" className="font-serif text-base font-semibold text-ink sm:text-lg">
          Ogunba Joseph Adewole
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/Joseph_Ogunba_CV.pdf"
            download
            className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent sm:inline"
          >
            CV
          </a>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 text-quiet transition-colors hover:text-ink"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="p-1.5 text-quiet transition-colors hover:text-ink lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-paper transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-[34rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto max-w-5xl px-5 py-4" aria-label="Mobile navigation">
          <div className="grid">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-line py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-quiet last:border-b-0 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex gap-5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <a href="/Joseph_Ogunba_CV.pdf" download className="text-accent underline underline-offset-4">
              Download CV
            </a>
            <a href="mailto:ogunbaja24@gmail.com" className="text-accent underline underline-offset-4">
              Email
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
