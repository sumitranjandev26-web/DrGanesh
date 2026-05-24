import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Ganesh | Classical Homeopathy Clinic',
  description: 'Book online homeopathic consultations with Dr. Ganesh. Safe, natural, and highly effective treatment for chronic diseases.',
  keywords: ['Homeopathy', 'Dr. Ganesh', 'Holistic Healing', 'Online Consultation', 'Chronic Disease', 'Natural Medicine'],
  authors: [{ name: 'Dr. Ganesh' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
