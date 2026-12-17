import { auth } from '@/auth';

// TODO: verify actual security role assignments
export type Role =
  'admissions_families' | 'families' | 'program_families' | 'faculty';

export async function isImpersonator(_: Role) {
  const session = await auth();
  return (
    !!session?.user.roles &&
    (session.user.roles.includes('Staff') ||
      session.user.roles.includes('Faculty'))
  );
}
