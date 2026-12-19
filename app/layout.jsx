import './globals.css';
import StorefrontRuntime from './StorefrontRuntime';
import { Header } from './StorefrontComponents';
import GardenEnd from '../shared/GardenEnd';

export const metadata = {
  title: "Siraj Makeup | Cosmetics",
  description: "Explore the Siraj Makeup beauty studio and browse the collections.",
  icons: { icon: '/assets/siraj-makeup-icon.png' },
};

export const viewport = { themeColor: '#fff7f9', colorScheme: 'light dark', viewportFit: 'cover' };

const themeBootstrap = "(() => {\n  try {\n    const savedTheme = localStorage.getItem('siraj-makeup-theme');\n    if (savedTheme === 'dark' || savedTheme === 'light') {\n      document.documentElement.dataset.theme = savedTheme;\n      if (savedTheme === 'dark') {\n        const themeColor = document.querySelector('meta[name=\"theme-color\"]');\n        if (themeColor) themeColor.content = '#1B1216';\n      }\n    }\n  } catch {}\n})();";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <GardenEnd />
        <StorefrontRuntime />
      </body>
    </html>
  );
}
