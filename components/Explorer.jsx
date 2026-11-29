import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronRight } from './Icons';
import { files, socials } from '../data/portfolio';
import styles from '../styles/Shell.module.css';

function Section({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={styles.explorerSection}>
      <button className={styles.explorerHeading} onClick={() => setOpen(!open)} aria-expanded={open}>
        <ChevronRight size={14} className={styles.chevron} data-open={open} />
        {title}
      </button>
      <div className={styles.collapse} data-open={open}>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function Explorer({ open }) {
  const { pathname } = useRouter();
  const ref = useRef(null);

  // React 18 has no typed `inert` prop; set it directly so hidden links aren't focusable.
  useEffect(() => {
    if (ref.current) ref.current.inert = !open;
  }, [open]);

  return (
    <aside ref={ref} className={styles.explorer} aria-label="Explorer" aria-hidden={!open}>
      <div className={styles.explorerInner}>
        <p className={styles.explorerTitle}>Explorer</p>
        <Section title="Portfolio">
          {files.map((f) => (
            <Link
              key={f.path}
              href={f.path}
              className={`${styles.file} ${pathname === f.path ? styles.fileActive : ''}`}
              aria-current={pathname === f.path ? 'page' : undefined}
            >
              <Image src={f.icon} alt="" width={16} height={16} />
              <span>{f.name}</span>
            </Link>
          ))}
        </Section>
        <Section title="Links">
          {socials.map((s) => (
            <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.file}>
              <span className={styles.fileDot} />
              <span>{s.key}</span>
            </a>
          ))}
        </Section>
      </div>
    </aside>
  );
}
