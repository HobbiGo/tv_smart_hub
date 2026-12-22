import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'SMART TV HUB', description: 'Hiburan digital dalam satu tempat.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
