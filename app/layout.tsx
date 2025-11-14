import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Acid-Fast Staining | Beautiful PPT Generator',
  description: 'Generate a stunning PPT on Acid-Fast Staining with custom visuals',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-gradient-to-b from-primary-900 via-slate-900 to-black text-white antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-800/30 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-fuchsia-700/20 via-transparent to-transparent" />
        </div>
        {children}
      </body>
    </html>
  );
}
