import type { ReactNode } from "react";

type Props = { image: string; kicker: string; title: string; children?: ReactNode };

export default function PageHero({ image, kicker, title, children }: Props) {
  return (
    <section className="page-hero">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" />
      <div className="page-hero-copy">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
