import { isImpersonator, Role } from '@/Actions/isImpersonator';
import { unauthorized } from 'next/navigation';
import { PropsWithChildren } from 'react';

type Props = {
  role: Role;
} & PropsWithChildren;

export async function Impersonate({ role, children }: Props) {
  if (await isImpersonator(role)) {
    return <>{children}</>;
  }
  unauthorized();
}
