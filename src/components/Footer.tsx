const links = [
  { href: 'https://github.com/nobelium24', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ogunba-joseph-2a2265195/', label: 'LinkedIn' },
  { href: 'https://medium.com/@nobelium24', label: 'Medium' },
  { href: 'mailto:ogunbaja24@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 font-mono text-[10px] uppercase tracking-[0.1em] text-quiet sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Ogunba Joseph Adewole · Kurio Labs</p>
        <div className="flex flex-wrap gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
