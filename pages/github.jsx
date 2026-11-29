import Image from 'next/image';
import dynamic from 'next/dynamic';
import { profile, themes } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { ArrowUpRight, ForkIcon, StarIcon } from '../components/Icons';
import styles from '../styles/Page.module.css';

// Fetches client-side; skip SSR to avoid hydration mismatches.
const GitHubCalendar = dynamic(() => import('react-github-calendar'), {
  ssr: false,
  loading: () => <div style={{ height: 128 }} />,
});

const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || profile.github;

const calendarTheme = {
  dark: ['#1b212b', '#0e4429', '#006d32', '#26a641', '#39d353'],
  light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
};

export default function GithubPage({ user, repos }) {
  const { theme } = useTheme();
  const light = themes.find((t) => t.id === theme)?.light;

  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">github.json</p>
        <h1 className={styles.title}>Open source</h1>
        <p className="lede">Things I&apos;ve built and experimented with outside of work.</p>
      </header>

      <a
        href={`https://github.com/${USERNAME}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`card card-interactive ${styles.contactCard}`}
      >
        {user?.avatar_url && (
          <Image src={user.avatar_url} alt="" width={44} height={44} className={styles.ghAvatar} />
        )}
        <span className={styles.cardBody}>
          <span className={styles.cardTitle}>{profile.name}</span>
          <span className={`${styles.subtle} ${styles.mono}`}>@{USERNAME}</span>
        </span>
        {user && (
          <span className={styles.ghStats}>
            <span className="chip">{user.public_repos} repos</span>
            <span className="chip">{user.followers} followers</span>
          </span>
        )}
        <ArrowUpRight size={16} className={styles.trailing} style={{ marginLeft: user ? 0 : 'auto' }} />
      </a>

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Repositories</h2>
        {repos.length ? (
          <div className={styles.grid3}>
            {repos.map((r) => (
              <a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card card-interactive ${styles.repo}`}
              >
                <span className={styles.repoName}>
                  <span>{r.name}</span>
                  <ArrowUpRight size={14} className={styles.trailing} />
                </span>
                <span className={styles.repoDesc}>{r.description || 'No description provided.'}</span>
                <span className={styles.repoMeta}>
                  {r.language && (
                    <span>
                      <i className={styles.langDot} />
                      {r.language}
                    </span>
                  )}
                  <span>
                    <StarIcon size={12} />
                    {r.stargazers_count}
                  </span>
                  <span>
                    <ForkIcon size={12} />
                    {r.forks_count}
                  </span>
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className={`card ${styles.empty}`}>
            Repositories couldn&apos;t be loaded right now —{' '}
            <a className={styles.inlineLink} href={`https://github.com/${USERNAME}?tab=repositories`}>
              view them on GitHub
            </a>
            .
          </div>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHead}>Contributions</h2>
        <div className={`card ${styles.calendar}`}>
          <GitHubCalendar
            username={USERNAME}
            colorScheme={light ? 'light' : 'dark'}
            theme={calendarTheme}
            blockSize={11}
            blockMargin={4}
            fontSize={12}
            hideColorLegend
          />
        </div>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_API_KEY) headers.Authorization = `Bearer ${process.env.GITHUB_API_KEY}`;

  const get = async (url) => {
    try {
      const res = await fetch(url, { headers });
      return res.ok ? await res.json() : null;
    } catch {
      return null;
    }
  };

  const [userData, repoData] = await Promise.all([
    get(`https://api.github.com/users/${USERNAME}`),
    get(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`),
  ]);

  const user = userData
    ? {
        name: userData.name,
        avatar_url: userData.avatar_url,
        public_repos: userData.public_repos,
        followers: userData.followers,
      }
    : null;

  const repos = Array.isArray(repoData)
    ? repoData
        .filter((r) => !r.fork && !r.archived)
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
        .slice(0, 9)
        .map(({ id, name, description, html_url, language, stargazers_count, forks_count }) => ({
          id,
          name,
          description,
          html_url,
          language,
          stargazers_count,
          forks_count,
        }))
    : [];

  return {
    props: { title: 'GitHub', user, repos },
    revalidate: 3600,
  };
}
