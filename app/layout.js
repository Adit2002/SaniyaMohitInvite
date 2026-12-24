import '@fontsource/great-vibes/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import './globals.css';
import Providers from '../components/Providers';

export const metadata = {
  title: 'Saniya & Mohit • Wedding Invitation',
  description: 'Wedding celebrations of Saniya & Mohit at Harsh Vilas Palace, Mandsaur, 2 Feb 2027.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
