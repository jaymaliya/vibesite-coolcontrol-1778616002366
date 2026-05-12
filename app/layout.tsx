import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CoolControl - Smart Cooling, Effortless Control',
  description: 'Experience next-gen smart cooling remotes that transform how you control temperature. Precision, style, and innovation in your hands.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}