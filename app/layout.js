import { Big_Shoulders, Atkinson_Hyperlegible, Permanent_Marker } from 'next/font/google';
import './globals.css';
import './board.css';
import { Analytics } from '@vercel/analytics/next';
import Motion from '../components/Motion';

const display = Big_Shoulders({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--f-display', display: 'swap', adjustFontFallback: false });
const body = Atkinson_Hyperlegible({ subsets: ['latin'], weight: ['400', '700'], variable: '--f-body', display: 'swap' });
const marker = Permanent_Marker({ subsets: ['latin'], weight: '400', variable: '--f-marker', display: 'swap' });

export const metadata = {
  title: 'ChessVathiyar: chess, made simple',
  description: 'Rathish Ravi (FIDE 1670), chess teacher, creator and entrepreneur. Chess made simple, enjoyable and accessible to everyone.',
  openGraph: {
    title: 'ChessVathiyar: chess, made simple',
    description: 'Chess made simple, enjoyable and accessible to everyone.',
  },
};
export const viewport = { themeColor: '#0e1a12', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable} ${marker.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Motion />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
