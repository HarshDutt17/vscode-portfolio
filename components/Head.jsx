import NextHead from 'next/head';
import { profile } from '../data/portfolio';

const description = `${profile.name} — ${profile.role} at ${profile.company}. ${profile.tagline}`;

export default function Head({ title }) {
  const fullTitle = title && title !== 'Home' ? `${title} · ${profile.name}` : `${profile.name} — Software Engineer`;
  return (
    <NextHead>
      <title>{fullTitle}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="description" content={description} />
      <meta name="google-site-verification" content="1EDuWP8gubCIUOEDDaYGBUFf7MoueNM6O7qJwYUsAOY" />
      <meta name="theme-color" content="#0b0e14" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={profile.site} />
      <meta property="og:image" content={`${profile.site}/og.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </NextHead>
  );
}
