import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { ChevronRight } from './Icons';
import { files } from '../data/portfolio';
import styles from '../styles/Shell.module.css';

const settingsFile = { name: 'settings.json', path: '/settings', icon: '/json_icon.svg' };

export default function Tabs() {
  const { pathname } = useRouter();
  const listRef = useRef(null);
  const current = files.find((f) => f.path === pathname) || (pathname === '/settings' ? settingsFile : null);

  // Keep the active tab in view when tabs overflow (mobile).
  useEffect(() => {
    const el = listRef.current?.querySelector('[aria-current="page"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [pathname]);

  return (
    <div className={styles.tabsWrap}>
      <nav className={styles.tabs} ref={listRef} aria-label="Open files">
        {files.map((f) => {
          const active = pathname === f.path;
          return (
            <Link
              key={f.path}
              href={f.path}
              className={`${styles.tab} ${active ? styles.tabActive : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <Image src={f.icon} alt="" width={14} height={14} />
              <span>{f.name}</span>
            </Link>
          );
        })}
      </nav>
      {current && (
        <div className={styles.breadcrumbs} aria-hidden="true">
          <span>portfolio</span>
          <ChevronRight size={12} />
          <Image src={current.icon} alt="" width={12} height={12} />
          <span className={styles.crumbCurrent}>{current.name}</span>
        </div>
      )}
    </div>
  );
}
