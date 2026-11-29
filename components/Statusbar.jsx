import Link from 'next/link';
import { BranchIcon, MapPinIcon, PaletteIcon, CheckIcon } from './Icons';
import { profile, themes } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import styles from '../styles/Shell.module.css';

export default function Statusbar({ onSearch }) {
  const { theme } = useTheme();
  const themeName = themes.find((t) => t.id === theme)?.name;

  return (
    <footer className={styles.statusbar}>
      <div className={styles.statusGroup}>
        <a
          href="https://github.com/HarshDutt17/vscode-portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.statusItem} ${styles.statusAccent}`}
        >
          <BranchIcon size={12} />
          main
        </a>
        <span className={`${styles.statusItem} ${styles.hideSm}`}>
          <MapPinIcon size={12} />
          {profile.location}
        </span>
      </div>
      <div className={styles.statusGroup}>
        <button className={`${styles.statusItem} ${styles.hideSm}`} onClick={onSearch}>
          Ctrl K to navigate
        </button>
        <Link href="/settings" className={styles.statusItem}>
          <PaletteIcon size={12} />
          {themeName}
        </Link>
        <span className={`${styles.statusItem} ${styles.hideSm}`}>
          <CheckIcon size={12} />
          Next.js
        </span>
      </div>
    </footer>
  );
}
