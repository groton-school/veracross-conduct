import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function AdvisorLayout({ children }: LayoutProps<'/advisor'>) {
  return (
    <PortalPage background="https://assets.groton.org/campus.jpg">
      {children}
    </PortalPage>
  );
}
