import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function StudentLayout({ children }: LayoutProps<'/student'>) {
  return (
    <PortalPage background="https://assets.groton.org/library.jpg">
      {children}
    </PortalPage>
  );
}
