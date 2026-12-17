import { auth } from '@/auth';

export async function GET() {
  const session = await auth();
  if (session) {
    if (session.user.roles?.includes('Student')) {
      return Response.redirect('/student');
    } else if (session.user.roles?.includes('Faculty')) {
      return Response.redirect('/advisor');
    } else if (session.user.roles?.includes('Parent')) {
      return Response.redirect('/parent');
    }
    return new Response(null, { status: 403 });
  } else {
    return new Response(null, { status: 401 });
  }
}
