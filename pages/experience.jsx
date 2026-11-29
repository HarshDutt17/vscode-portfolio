import { experience } from '../data/portfolio';
import Rich from '../components/Rich';
import styles from '../styles/Page.module.css';

export default function ExperiencePage() {
  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">experience.js</p>
        <h1 className={styles.title}>Where I&apos;ve worked</h1>
        <p className="lede">
          Platform and backend engineering for financial data systems — from credential infrastructure to
          event-driven ingestion pipelines.
        </p>
      </header>

      <div className={styles.timeline}>
        {experience.map((c) => {
          const first = c.roles[c.roles.length - 1].start;
          const last = c.roles[0].end;
          return (
            <article key={`${c.company}-${first}`} className={styles.company}>
              <span className={styles.logo} aria-hidden="true">
                {c.company[0]}
              </span>
              <div className={styles.companyBody}>
                <header className={styles.companyHead}>
                  <h2 className={styles.companyName}>
                    {c.company}
                    {c.note && <span className={styles.companyNote}>{c.note}</span>}
                  </h2>
                  <span className={styles.date}>
                    {c.location} · {first} – {last}
                  </span>
                </header>
                <div className={styles.roles} data-multi={c.roles.length > 1}>
                  {c.roles.map((r) => (
                    <div key={r.title + r.start} className={styles.role}>
                      <div className={styles.roleHead}>
                        <h3 className={styles.roleTitle}>{r.title}</h3>
                        <span className={styles.date}>
                          {r.start} – {r.end}
                        </span>
                      </div>
                      <ul className={styles.points}>
                        {r.points.map((p) => (
                          <li key={p.slice(0, 32)}>
                            <Rich text={p} />
                          </li>
                        ))}
                      </ul>
                      <div className={styles.chips}>
                        {r.stack.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { title: 'Experience' } };
}
