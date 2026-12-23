import { ArrowUpRight } from "lucide-react";
import { ExperienceCardProps } from "../types";

const ExperienceCard = ({ title, company, period, bullets, link }: ExperienceCardProps) => {
  return (
    <div className="grid gap-3 border-t border-line py-6 md:grid-cols-[0.22fr_0.78fr] md:gap-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">{period}</p>
      <div>
        <h3 className="text-lg leading-6 text-ink">
          {title}
          <span className="mx-2 text-line">/</span>
          <span className="text-accent">{company}</span>
        </h3>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-6 text-quiet marker:text-line">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {link && link.startsWith("http") && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            View <ArrowUpRight size={11} />
          </a>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;
