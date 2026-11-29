import { themes } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { CheckIcon } from '../components/Icons';
import styles from '../styles/Page.module.css';

function Preview({ swatch: [chrome, editor, accent, text] }) {
  return (
    <span className={styles.preview} aria-hidden="true">
      <span style={{ background: chrome }} />
      <span className={styles.previewLines} style={{ background: chrome, borderLeft: `1px solid ${editor}` }}>
        <i style={{ background: text, opacity: 0.25, width: '70%' }} />
        <i style={{ background: accent, width: '85%' }} />
        <i style={{ background: text, opacity: 0.25, width: '55%' }} />
      </span>
      <span className={styles.previewLines} style={{ background: editor }}>
        <i style={{ background: accent, width: '40%' }} />
        <i style={{ background: text, width: '75%' }} />
        <i style={{ background: text, opacity: 0.5, width: '60%' }} />
        <i style={{ background: text, opacity: 0.5, width: '30%' }} />
      </span>
    </span>
  );
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">settings.json</p>
        <h1 className={styles.title}>Color theme</h1>
        <p className="lede">Pick a theme — your choice is saved in this browser.</p>
      </header>

      <div className={styles.grid3}>
        {themes.map((t) => {
          const active = t.id === theme;
          return (
            <button
              key={t.id}
              className={`card card-interactive ${styles.theme}`}
              aria-pressed={active}
              onClick={() => setTheme(t.id)}
            >
              <Preview swatch={t.swatch} />
              <span className={styles.themeInfo}>
                <span className={styles.cardBody}>
                  <span className={styles.cardTitle}>{t.name}</span>
                  <span className={styles.subtle}>{t.publisher}</span>
                </span>
                {active && (
                  <span className={styles.check}>
                    <CheckIcon size={14} />
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { title: 'Themes' } };
}
