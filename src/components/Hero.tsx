import { ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Email', href: 'mailto:ogunbaja24@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/nobelium24' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ogunba-joseph-2a2265195/' },
  { label: 'CV', href: '/Joseph_Ogunba_CV.pdf' },
];

export default function Hero() {
  return (
    <section id="top" className="pt-24 pb-14 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_0.45fr] lg:gap-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Backend engineer · Ibadan, Nigeria
            </p>

            <h1 className="mt-6 max-w-3xl text-[2.6rem] leading-[0.98] text-ink sm:text-6xl lg:text-7xl">
              Backend systems for money, access, and scientific data.
            </h1>

            <p className="mt-7 max-w-2xl text-[15px] leading-7 text-quiet">
              I have four years of experience building production APIs in Go, Node.js, and
              PostgreSQL. I work at Kurio Labs, my startup, where I design and build FiYiFit,
              Tickus, and Univa. I also hold a B.Sc in Chemistry and am completing an MS in IT (AI).
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {link.label}
                  {link.href.startsWith('http') && <ArrowUpRight size={11} />}
                </a>
              ))}
            </div>
          </div>

          <aside className="border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-quiet">Currently</p>
            <p className="mt-3 text-sm leading-6 text-ink">
              Building FiYiFit, Tickus, and Univa at{' '}
              <a
                href="https://kuriolabsltd.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                Kurio Labs
              </a>
              . Available for part-time remote work in AI evaluation, scientific coding, and
              backend engineering.
            </p>

            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">Based</dt>
                <dd className="mt-0.5 text-ink">Ibadan, Nigeria (UTC+1)</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">Availability</dt>
                <dd className="mt-0.5 text-ink">At least seven hours per week</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">Focus</dt>
                <dd className="mt-0.5 text-ink">Backend, AI evaluation, scientific software</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
