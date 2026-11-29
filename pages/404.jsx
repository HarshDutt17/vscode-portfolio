import Link from 'next/link';
import { ArrowRight } from '../components/Icons';
import styles from '../styles/Page.module.css';

export default function NotFound() {
  return (
    <div className={`${styles.page} stagger`}>
      <header className={styles.header}>
        <p className="eyebrow">404</p>
        <h1 className={styles.title}>File not found</h1>
        <p className="lede">The file you&apos;re looking for doesn&apos;t exist in this workspace.</p>
      </header>
      <div>
        <Link href="/" className="btn btn-primary">
          Back to home.jsx
          <ArrowRight className="nudge" />
        </Link>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { title: 'Not found' } };
}
