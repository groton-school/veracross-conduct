import { db } from '@/db';
import { impersonationSessionProvider } from '@delegated-token/authjs-veracross-impersonation/consumer/impersonationSessionProvider';
import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross, { VeracrossSession } from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: VeracrossSession['user'];
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Veracross],
  adapter: FirestoreAdapter({
    db,
    basePath: 'app/auth',
    password: process.env.AUTH_ENCRYPT_PASSWORD,
    salt: process.env.AUTH_ENCRYPT_SALT
  }),
  callbacks: {
    session({ session, user }) {
      return { ...session, user: { ...session.user, user, id: undefined } };
    }
  },
  debug: process.env.DEBUG === 'true'
});
