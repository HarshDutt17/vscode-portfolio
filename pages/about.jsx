import { about, achievements, certifications, education, skills, profile } from '../data/portfolio';
import { ArrowUpRight, BadgeIcon, GradCapIcon, TrophyIcon, DownloadIcon } from '../components/Icons';
import styles from '../styles/Page.module.css';

export default function AboutPage() {
  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">about.md</p>
        <h1 className={styles.title}>A little about me</h1>
      </header>

      <section className={styles.prose}>
        {about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <div>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <DownloadIcon />
            Download resume
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Skills</h2>
        <div>
          {skills.map((s) => (
            <div key={s.group} className={styles.skillRow}>
              <span className={styles.skillGroup}>{s.group}</span>
              <div className={styles.chips}>
                {s.items.map((i) => (
                  <span key={i} className="chip">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Achievements</h2>
        <div className={styles.grid2}>
          {achievements.map((a) => (
            <div key={a.detail} className={`card ${styles.iconCard}`}>
              <span className={styles.iconBox}>
                <TrophyIcon size={18} />
              </span>
              <div className={styles.cardBody}>
                <span className={styles.cardTitle}>{a.title}</span>
                <span className={styles.subtle}>{a.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {certifications.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionHead}>Certifications</h2>
          <ul className={`card ${styles.certList}`}>
            {certifications.map((c) => {
              const Tag = c.url ? 'a' : 'div';
              const linkProps = c.url ? { href: c.url, target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <li key={c.name}>
                  <Tag className={styles.cert} {...linkProps}>
                    <BadgeIcon size={16} className={styles.certIcon} />
                    <span className={styles.cardBody}>
                      <span className={styles.certName}>{c.name}</span>
                      <span className={styles.subtle}>
                        {c.issuer}
                        {c.date ? ` · ${c.date}` : ''}
                      </span>
                    </span>
                    {c.url && <ArrowUpRight size={14} className={styles.trailing} />}
                  </Tag>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Education</h2>
        <div className={`card ${styles.iconCard}`}>
          <span className={styles.iconBox}>
            <GradCapIcon size={18} />
          </span>
          <div className={styles.cardBody}>
            <span className={styles.cardTitle}>{education.school}</span>
            <span className={styles.muted}>{education.degree}</span>
            <span className={styles.subtle}>
              {education.grade} · {education.location} · {education.end}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { title: 'About' } };
}
