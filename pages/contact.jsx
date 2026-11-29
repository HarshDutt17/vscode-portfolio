import { useState } from 'react';
import { profile, socials } from '../data/portfolio';
import { ArrowUpRight, CheckIcon, CopyIcon, FileTextIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons';
import styles from '../styles/Page.module.css';

const icons = { email: MailIcon, github: GithubIcon, linkedin: LinkedinIcon, resume: FileTextIcon };
const labels = { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn', resume: 'Resume' };

function CopyButton({ value }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {}
  };
  return (
    <button className={styles.iconButton} onClick={copy} data-done={done} aria-label={done ? 'Copied' : 'Copy email'}>
      {done ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      <span className="visually-hidden" aria-live="polite">
        {done ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}

export default function ContactPage() {
  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">contact.css</p>
        <h1 className={styles.title}>Let&apos;s talk</h1>
        <p className="lede">
          Whether it&apos;s a role, a system design problem or just a hello — my inbox is open. I usually reply within
          a couple of days.
        </p>
      </header>

      <section className={styles.grid2}>
        {socials.map((s) => {
          const Icon = icons[s.key];
          const isEmail = s.key === 'email';
          const body = (
            <>
              <span className={styles.iconBox}>
                <Icon size={18} />
              </span>
              <span className={styles.cardBody}>
                <span className={styles.cardTitle}>{labels[s.key]}</span>
                <span className={styles.contactValue}>{s.label}</span>
              </span>
            </>
          );
          return isEmail ? (
            <div key={s.key} className={`card ${styles.contactCard}`}>
              <a href={s.href} className={styles.cardLink}>
                {body}
              </a>
              <CopyButton value={profile.email} />
            </div>
          ) : (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`card card-interactive ${styles.contactCard}`}
            >
              {body}
              <ArrowUpRight size={16} className={styles.trailing} />
            </a>
          );
        })}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Or, in CSS</h2>
        <pre className={`card ${styles.codeBlock}`}>
          <code>
            <span className={styles.selector}>.socials</span> {'{'}
            {'\n'}
            {socials.map((s) => (
              <span key={s.key}>
                {'  '}
                <span className={styles.property}>{s.key}</span>:{' '}
                <a href={s.href} target={s.key === 'email' ? undefined : '_blank'} rel="noopener noreferrer">
                  {s.label}
                </a>
                ;{'\n'}
              </span>
            ))}
            {'}'}
          </code>
        </pre>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { title: 'Contact' } };
}
