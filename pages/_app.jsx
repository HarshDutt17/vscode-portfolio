import { Inter, JetBrains_Mono } from 'next/font/google';
import Layout from '../components/Layout';
import Head from '../components/Head';
import { ThemeProvider } from '../lib/theme';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-jetbrains: ${mono.style.fontFamily};
        }
      `}</style>
      <Head title={pageProps.title} />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}
