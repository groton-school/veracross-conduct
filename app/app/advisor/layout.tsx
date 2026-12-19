import { prerender } from '@/lib/prerender';
import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function AdvisorLayout({ children }: LayoutProps<'/advisor'>) {
  return (
    <PortalPage
      {...JSON.parse(process.env.FACSTAFF || prerender)}
      className="p-3"
    >
      {children}
    </PortalPage>
  );
}
