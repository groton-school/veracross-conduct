import { prerender } from '@/lib/prerender';
import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function StudentLayout({ children }: LayoutProps<'/student'>) {
  return (
    <PortalPage
      {...JSON.parse(process.env.STUDENT || prerender)}
      className="p-3"
    >
      {children}
    </PortalPage>
  );
}
