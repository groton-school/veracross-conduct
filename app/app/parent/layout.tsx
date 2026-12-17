import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function ParentLayout({ children }: LayoutProps<'/parent'>) {
  return (
    <PortalPage background="https://assets.groton.org/sunset.jpg">
      {children}
    </PortalPage>
  );
}
