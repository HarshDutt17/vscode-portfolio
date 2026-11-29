import Link from 'next/link';
import { useRouter } from 'next/router';
import { FilesIcon, SearchIcon, BriefcaseIcon, GithubIcon, MailIcon, UserIcon, SettingsIcon } from './Icons';
import styles from '../styles/Shell.module.css';

const routes = [
  { Icon: BriefcaseIcon, path: '/experience', label: 'Experience' },
  { Icon: GithubIcon, path: '/github', label: 'GitHub' },
  { Icon: MailIcon, path: '/contact', label: 'Contact' },
];

const bottom = [
  { Icon: UserIcon, path: '/about', label: 'About' },
  { Icon: SettingsIcon, path: '/settings', label: 'Themes' },
];

function Item({ Icon, path, label, active }) {
  return (
    <Link
      href={path}
      className={`${styles.activityItem} ${active ? styles.activityActive : ''}`}
      data-tooltip={label}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
    >
      <Icon size={22} />
    </Link>
  );
}

export default function ActivityBar({ explorerOpen, onToggleExplorer, onSearch }) {
  const { pathname } = useRouter();

  return (
    <nav className={styles.activity} aria-label="Primary">
      <div className={styles.activityGroup}>
        <button
          className={`${styles.activityItem} ${explorerOpen ? styles.activityActive : ''}`}
          onClick={onToggleExplorer}
          data-tooltip="Explorer · Ctrl B"
          aria-label="Toggle explorer"
          aria-expanded={explorerOpen}
        >
          <FilesIcon size={22} />
        </button>
        <button className={styles.activityItem} onClick={onSearch} data-tooltip="Search · Ctrl K" aria-label="Search">
          <SearchIcon size={22} />
        </button>
        {routes.map((r) => (
          <Item key={r.path} {...r} active={pathname === r.path} />
        ))}
      </div>
      <div className={styles.activityGroup}>
        {bottom.map((r) => (
          <Item key={r.path} {...r} active={pathname === r.path} />
        ))}
      </div>
    </nav>
  );
}
