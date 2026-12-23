import { SectionProps } from "../types";

export default function Section({ id, number, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-8 flex items-baseline gap-4">
          <span className="font-mono text-[10px] tracking-[0.16em] text-quiet">{number}</span>
          <h2 className="text-3xl text-ink md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
