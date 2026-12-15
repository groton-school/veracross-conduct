import { auth } from '@/auth';
import { Detail } from '@/Components/Student/Detail';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

type Props = PageProps<'/students/[student_id]'>;

export default function Page(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ params }: Props) {
  const session = await auth();
  if (session) {
    if (
      session?.user.roles?.includes('Staff') ||
      session?.user.roles?.includes('Faculty')
    ) {
      const { student_id } = await params;
      return <Detail id={parseInt(student_id)} />;
    }
  }
  redirect('/');
}
