import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section className="section wrap" id={id}><h2>{title}</h2><div>{children}</div></section>;
}
