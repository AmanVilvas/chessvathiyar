import './globals.css';
import './home.css';
import './motion.css';
import ScrollReveal from '../components/ScrollReveal';

export const metadata = {
  title: 'ChessVathiyar: chess, made simple',
  description: 'Rathish Ravi (FIDE 1670), chess teacher, creator and entrepreneur. Chess made simple, enjoyable and accessible to everyone.',
  openGraph: {
    title: 'ChessVathiyar: chess, made simple',
    description: 'Chess made simple, enjoyable and accessible to everyone.',
  },
};
export const viewport = { themeColor: '#05080c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
