import { ArrowUpRight } from 'lucide-react';
import { ProductCardProps } from '../types';

export default function ProductCard({
  name,
  company = 'Kurio Labs',
  tagline,
  description,
  image,
  imageAlt,
  status,
  metrics,
  technologies,
  link,
  linkLabel,
}: ProductCardProps) {
  return (
    <article className="grid gap-6 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{status}</p>
        <h3 className="mt-2 text-3xl text-ink">{name}</h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">
          {company}
        </p>
        <p className="mt-3 text-sm leading-6 text-quiet">{tagline}</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-quiet">
                {metric.label}
              </dt>
              <dd className="mt-0.5 text-sm text-ink">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 font-mono text-[10px] uppercase leading-5 tracking-[0.08em] text-quiet">
          {technologies.join(' · ')}
        </p>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            {linkLabel ?? 'Visit'} <ArrowUpRight size={11} />
          </a>
        )}
      </div>

      <div>
        <img src={image} alt={imageAlt} loading="lazy" className="w-full border border-line" />
        <p className="mt-4 max-w-2xl text-sm leading-6 text-quiet">{description}</p>
      </div>
    </article>
  );
}
