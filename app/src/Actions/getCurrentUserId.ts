'use server';

import { auth } from '@/auth';

export async function getCurrentUserId() {
  const session = await auth();
  if (session?.user.sub) {
    return parseInt(session.user.sub);
  }
  return null;
}
