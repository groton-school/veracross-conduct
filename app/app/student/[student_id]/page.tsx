import { getStudent } from '@/Actions/getStudent';
import { Student } from '@/Components/Student';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export const instant = false;

type Props = PageProps<'/student/[student_id]'>;

export default async function Page(props: Props) {
  return (
    <Impersonate>
      <Suspense>
        <Loader {...props} />
      </Suspense>
    </Impersonate>
  );
}

async function Loader({ params }: Props) {
  const { student_id } = await params;
  const student = await getStudent(parseInt(student_id));
  if (student) {
    return <Student student={student} />;
  }
  notFound();
}
