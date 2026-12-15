import { db } from '@/db';
import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross from '@groton/authjs-veracross-provider';
import type { Authorization } from '@groton/veracross-api';
import NextAuth, { type DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: Authorization.OAuth.Userinfo.UserInfo & DefaultSession['user'];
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
