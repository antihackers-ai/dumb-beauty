import PageHero from "@/components/PageHero";

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/photos/about-team.jpg" kicker="About us" title="Beauty for people with somewhere to be" />
      <div className="page">
        <section className="row-section about-split">
          <div>
            <h2>We started with one question: what if it took less time?</h2>
            <p>
              dumb.beauty began in a shared studio with a whiteboard that said &quot;five minutes, tops.&quot; Every formula we
              sell is tested by people who were already late, and anything that needs a tutorial goes back to the lab.
            </p>
            <p>
              Today we carry five brands, ship to all fifty states, and still refuse to make anything that requires a ring
              light.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/photos/about-lab.jpg" alt="" loading="lazy" />
        </section>
        <section className="row-section stats">
          {[
            ["5", "brands"],
            ["16", "low-effort products"],
            ["60", "day free returns"],
            ["0", "ring lights required"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>
        <p className="muted small about-note">dumb.beauty is a sample store by Antihackers. The company, team and products are made up.</p>
      </div>
    </>
  );
}
