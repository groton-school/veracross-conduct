import { auth } from '@/auth';
import { impersonationSessionProvider } from '@delegated-token/authjs-veracross-impersonation/consumer/impersonationSessionProvider';
import { Bootstrap } from '@groton/nextjs-bootstrap';
import { FullScreenBackground } from '@groton/nextjs-veracross-portal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Groton School - Conduct',
  description: 'Student conduct summary'
};

impersonationSessionProvider(auth);

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          media="screen"
          href={process.env.SCREEN_STYLES || ''}
        />
        <link
          rel="stylesheet"
          media="all"
          href={process.env.ALL_STYLES || ''}
        />
      </head>
      <body {...FullScreenBackground}>
        {children}
        <Bootstrap />
      </body>
    </html>
  );
}
