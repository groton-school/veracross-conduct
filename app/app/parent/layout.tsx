import { prerender } from '@/lib/prerender';
import { PortalPage } from '@groton/nextjs-veracross-portal';

export default function ParentLayout({ children }: LayoutProps<'/parent'>) {
  return (
    <PortalPage
      {...JSON.parse(process.env.PARENT || prerender)}
      className="p-3"
    >
      {children}
    </PortalPage>
  );
}
