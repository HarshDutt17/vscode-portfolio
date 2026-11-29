import { Html, Head, Main, NextScript } from 'next/document';
import { DEFAULT_THEME, themes } from '../data/portfolio';

const ids = JSON.stringify(themes.map((t) => t.id));
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(${ids}.indexOf(t)<0)t='${DEFAULT_THEME}';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','${DEFAULT_THEME}');}})();`;

export default function Document() {
  return (
    <Html lang="en" data-theme={DEFAULT_THEME}>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
