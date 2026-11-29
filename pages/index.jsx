import Link from 'next/link';
import Image from 'next/image';
import { profile, highlights } from '../data/portfolio';
import { ArrowRight, DownloadIcon } from '../components/Icons';
import styles from '../styles/Home.module.css';

const codeStack = ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'AWS'];

export default function HomePage() {
  return (
    <div className={`${styles.home} stagger`}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.status}>
            <span className={styles.pulse} aria-hidden="true" />
            {profile.role} at {profile.company}
          </p>
          <h1 className={styles.title}>
            {profile.name}
            <span className={styles.cursor} aria-hidden="true" />
          </h1>
          <p className={styles.tagline}>{profile.tagline}</p>
          <div className={styles.actions}>
            <Link href="/experience" className="btn btn-primary">
              View experience
              <ArrowRight className="nudge" />
            </Link>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <DownloadIcon />
              Resume
            </a>
          </div>
        </div>
        <div className={styles.avatar}>
          <Image src="/harsh-dutt.jpg" alt={profile.name} width={160} height={160} priority />
        </div>
      </section>

      <section className={styles.stats} aria-label="Highlights">
        {highlights.map((h) => (
          <div key={h.label} className={styles.stat}>
            <span className={styles.statValue}>{h.value}</span>
            <span className={styles.statLabel}>{h.label}</span>
          </div>
        ))}
      </section>

      <section className={`card ${styles.code}`} aria-label="Profile summary as code">
        <div className={styles.codeHeader}>
          <span>harsh.ts</span>
          <span className={styles.codeLang}>TypeScript</span>
        </div>
        <pre className={styles.pre}>
          <code>
            <Line n={1}>
              <K>const</K> engineer = {'{'}
            </Line>
            <Line n={2}>
              {'  '}
              <P>name</P>: <S>&quot;{profile.name}&quot;</S>,
            </Line>
            <Line n={3}>
              {'  '}
              <P>role</P>: <S>&quot;{profile.role}&quot;</S>,
            </Line>
            <Line n={4}>
              {'  '}
              <P>focus</P>: [<S>&quot;distributed systems&quot;</S>, <S>&quot;platform engineering&quot;</S>],
            </Line>
            <Line n={5}>
              {'  '}
              <P>stack</P>: [{codeStack.map((s, i) => (
                <span key={s}>
                  <S>&quot;{s}&quot;</S>
                  {i < codeStack.length - 1 ? ', ' : ''}
                </span>
              ))}],
            </Line>
            <Line n={6}>
              {'  '}
              <P>location</P>: <S>&quot;{profile.location}&quot;</S>,
            </Line>
            <Line n={7}>{'};'}</Line>
          </code>
        </pre>
      </section>

      <section className={styles.explore}>
        <p className="eyebrow">Explore</p>
        <div className={styles.links}>
          {[
            { href: '/about', title: 'About', desc: 'Background, skills and education' },
            { href: '/experience', title: 'Experience', desc: '6 roles across 3 companies since 2022' },
            { href: '/github', title: 'GitHub', desc: 'Repositories and contributions' },
            { href: '/contact', title: 'Contact', desc: 'Email, LinkedIn and more' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={`card card-interactive ${styles.linkCard}`}>
              <span className={styles.linkTitle}>
                {l.title}
                <ArrowRight size={16} />
              </span>
              <span className={styles.linkDesc}>{l.desc}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const Line = ({ n, children }) => (
  <span className={styles.line}>
    <span className={styles.ln} aria-hidden="true">
      {n}
    </span>
    <span>{children}</span>
  </span>
);
const K = ({ children }) => <span className={styles.kw}>{children}</span>;
const P = ({ children }) => <span className={styles.prop}>{children}</span>;
const S = ({ children }) => <span className={styles.str}>{children}</span>;

export async function getStaticProps() {
  return { props: { title: 'Home' } };
}
