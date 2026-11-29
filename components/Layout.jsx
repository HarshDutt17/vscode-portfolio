import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Titlebar from './Titlebar';
import ActivityBar from './ActivityBar';
import Explorer from './Explorer';
import Tabs from './Tabs';
import Statusbar from './Statusbar';
import CommandPalette from './CommandPalette';
import styles from '../styles/Shell.module.css';

const DESKTOP = '(min-width: 960px)';

export default function Layout({ children }) {
  const router = useRouter();
  const mainRef = useRef(null);
  // null = "auto": CSS decides (docked open on desktop, closed drawer on mobile),
  // which avoids a flash of the drawer before hydration on small screens.
  const [explorerPref, setExplorerOpen] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const explorerOpen = explorerPref ?? isDesktop;

  // Responsive: explorer is docked on desktop, a drawer on smaller screens.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => {
      setIsDesktop(mq.matches);
      setExplorerOpen(null);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Reset scroll and close the drawer on navigation.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
    if (!isDesktop) setExplorerOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.pathname]);

  // Keyboard shortcuts: ⌘/Ctrl+K or ⌘/Ctrl+P → palette, ⌘/Ctrl+B → explorer.
  useEffect(() => {
    const onKey = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      if (key === 'k' || key === 'p') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (key === 'b') {
        e.preventDefault();
        setExplorerOpen((o) => !(o ?? window.matchMedia(DESKTOP).matches));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleExplorer = useCallback(() => setExplorerOpen(!explorerOpen), [explorerOpen]);
  const openPalette = useCallback(() => setPaletteOpen(true), []);

  return (
    <div className={styles.shell}>
      <a href="#main-editor" className={styles.skip}>
        Skip to content
      </a>
      <Titlebar onSearch={openPalette} />
      <div
        className={styles.body}
        data-explorer={explorerPref === null ? 'auto' : explorerPref ? 'open' : 'closed'}
      >
        <ActivityBar explorerOpen={explorerOpen} onToggleExplorer={toggleExplorer} onSearch={openPalette} />
        <Explorer open={explorerOpen} />
        {!isDesktop && explorerOpen && (
          <button className={styles.scrim} aria-label="Close explorer" onClick={toggleExplorer} />
        )}
        <div className={styles.editor}>
          <Tabs />
          <main id="main-editor" ref={mainRef} className={styles.main} tabIndex={-1}>
            <div key={router.pathname} className={styles.page}>
              {children}
            </div>
          </main>
        </div>
      </div>
      <Statusbar onSearch={openPalette} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
