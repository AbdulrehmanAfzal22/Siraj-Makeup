import './globals.css';
import {DataProvider} from './DataProvider';
import StorefrontRuntime from './StorefrontRuntime';
import { Header } from './StorefrontComponents';
import GardenEnd from '../shared/GardenEnd';
import { LanguageProvider } from './i18n';
import WelcomeLoyalty from './LoyaltyPrompt';
import LocalizedSkipLink from './LocalizedSkipLink';

export const metadata = {
  title: "Siraj Makeup | Cosmetics",
  description: "Explore the Siraj Makeup beauty studio and browse the collections.",
  icons: { icon: 'https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/logo.png', shortcut: 'https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/logo.png', apple: 'https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/logo.png' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#fff7f9',
  colorScheme: 'light dark',
};

const themeBootstrap = "(() => {\n  try {\n    const savedTheme = localStorage.getItem('siraj-makeup-theme');\n    if (savedTheme === 'dark' || savedTheme === 'light') {\n      document.documentElement.dataset.theme = savedTheme;\n      if (savedTheme === 'dark') {\n        const themeColor = document.querySelector('meta[name=\"theme-color\"]');\n        if (themeColor) themeColor.content = '#100a0e';\n      }\n    }\n  } catch {}\n})();";
const languageBootstrap = "(() => {\n  try {\n    const locale = localStorage.getItem('siraj-makeup-language');\n    if (locale === 'ar' || locale === 'ml' || locale === 'en') {\n      document.documentElement.lang = locale;\n      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';\n    }\n  } catch {}\n})();";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script dangerouslySetInnerHTML={{ __html: languageBootstrap }} />
      </head>
      <body>
        <LanguageProvider><DataProvider>
          <LocalizedSkipLink />
          <Header />
          {children}
          <GardenEnd />
          <WelcomeLoyalty />
        </DataProvider></LanguageProvider>
        <StorefrontRuntime />
      </body>
    </html>
  );
}
