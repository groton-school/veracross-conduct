import { auth } from '@/auth';
import { impersonationSessionProvider } from '@delegated-token/authjs-veracross-impersonation/consumer/impersonationSessionProvider';
import { Bootstrap } from '@groton/nextjs-bootstrap';
import type { Metadata } from 'next';
import { Container } from 'react-bootstrap';

export const metadata: Metadata = {
  title: 'Demerits',
  description: 'Student behavior summary'
};

impersonationSessionProvider(auth);

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <Container>{children}</Container>
        <Bootstrap />
      </body>
    </html>
  );
}
