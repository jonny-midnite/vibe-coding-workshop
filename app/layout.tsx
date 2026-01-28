import './globals.css';

export const metadata = {
  title: 'Vibe Coding Workshop',
  description: 'A simple Next.js app.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
