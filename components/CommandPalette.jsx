import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { files, profile, socials, themes } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { ArrowUpRight, CopyIcon, DownloadIcon, PaletteIcon, SearchIcon, SettingsIcon } from './Icons';
import styles from '../styles/Palette.module.css';

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [rendered, setRendered] = useState(open);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const restoreFocus = useRef(null);

  const items = useMemo(() => {
    const open = (href) => window.open(href, '_blank', 'noopener,noreferrer');
    return [
      ...files.map((f) => ({
        group: 'Files',
        label: f.name,
        hint: f.title,
        icon: <Image src={f.icon} alt="" width={16} height={16} />,
        run: () => router.push(f.path),
      })),
      { group: 'Files', label: 'settings.json', hint: 'Themes', icon: <SettingsIcon size={16} />, run: () => router.push('/settings') },
      { group: 'Actions', label: 'Download resume', icon: <DownloadIcon size={16} />, run: () => open(profile.resume) },
      {
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: <CopyIcon size={16} />,
        run: () => navigator.clipboard?.writeText(profile.email),
      },
      ...socials
        .filter((s) => s.key === 'github' || s.key === 'linkedin')
        .map((s) => ({
          group: 'Actions',
          label: `Open ${s.key === 'github' ? 'GitHub' : 'LinkedIn'}`,
          icon: <ArrowUpRight size={16} />,
          run: () => open(s.href),
        })),
      ...themes.map((t) => ({
        group: 'Themes',
        label: `Theme: ${t.name}`,
        hint: t.id === theme ? 'Active' : undefined,
        icon: <PaletteIcon size={16} />,
        run: () => setTheme(t.id),
      })),
    ];
  }, [router, theme, setTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint || ''} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  // Mount/unmount with an exit animation.
  useEffect(() => {
    if (open) {
      restoreFocus.current = document.activeElement;
      setRendered(true);
      setQuery('');
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (rendered) {
      const t = setTimeout(() => setRendered(false), 160);
      restoreFocus.current?.focus?.();
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  if (!rendered) return null;

  const run = (item) => {
    onClose();
    item?.run();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // keep focus trapped in the input
    }
  };

  let lastGroup = null;

  return (
    <div className={styles.overlay} data-state={open ? 'open' : 'closed'} onMouseDown={onClose}>
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={styles.inputRow}>
          <SearchIcon size={16} />
          <input
            ref={inputRef}
            autoFocus
            className={styles.input}
            placeholder="Search files, actions and themes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[index] ? `palette-${index}` : undefined}
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className={styles.kbd}>Esc</kbd>
        </div>
        <ul className={styles.list} id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className={styles.empty}>No results for “{query}”</li>}
          {results.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={`${item.group}-${item.label}`} role="presentation">
                {header && <p className={styles.group}>{header}</p>}
                <div
                  id={`palette-${i}`}
                  role="option"
                  aria-selected={i === index}
                  className={styles.item}
                  onMouseMove={() => i !== index && setIndex(i)}
                  onClick={() => run(item)}
                >
                  <span className={styles.icon}>{item.icon}</span>
                  <span className={styles.label}>{item.label}</span>
                  {item.hint && <span className={styles.hint}>{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className={styles.footer}>
          <span>
            <kbd className={styles.kbd}>↑</kbd>
            <kbd className={styles.kbd}>↓</kbd> navigate
          </span>
          <span>
            <kbd className={styles.kbd}>↵</kbd> select
          </span>
        </div>
      </div>
    </div>
  );
}
