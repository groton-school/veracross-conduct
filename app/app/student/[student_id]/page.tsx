import { getStudent } from '@/Actions/getStudent';
import { Behavior } from '@/Components/Behavior';
import { Student } from '@/Components/Student';
import { name } from '@/lib/name';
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
    return (
      <>
        <h1>{name(student)}</h1>
        <Behavior student={student} />
      </>
    );
  }
  notFound();
}
