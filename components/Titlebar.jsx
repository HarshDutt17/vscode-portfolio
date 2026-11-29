import { SearchIcon, DownloadIcon } from './Icons';
import { profile } from '../data/portfolio';
import styles from '../styles/Shell.module.css';

export default function Titlebar({ onSearch }) {
  return (
    <header className={styles.titlebar}>
      <div className={styles.titlebarSide}>
        <span className={styles.lights} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <button className={styles.searchTrigger} onClick={onSearch} aria-label="Search or jump to a page">
        <SearchIcon size={14} />
        <span className={styles.searchLabel}>harsh-dutt</span>
        <kbd className={styles.kbd}>Ctrl K</kbd>
      </button>
      <div className={`${styles.titlebarSide} ${styles.titlebarEnd}`}>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={styles.titleAction}>
          <DownloadIcon size={14} />
          <span>Resume</span>
        </a>
      </div>
    </header>
  );
}
