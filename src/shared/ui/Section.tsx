import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="p-1.5 border-b border-slate-500">
      <h2 className="text-slate-100 mb-0.5">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
