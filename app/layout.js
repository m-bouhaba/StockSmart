import './globals.css';
import Providers from './providers';

import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'StockSmart',
  description: 'Smart stock management dashboard'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
          }}
        />
      </body>
    </html>
  );
}
