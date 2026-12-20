import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'DevPulse — сервис для разработчиков',
  description: 'Статический лендинг на Next.js с CSS-модулями',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
