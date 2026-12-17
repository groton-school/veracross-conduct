import { getStudent } from '@/Actions/getStudent';
import { notFound } from 'next/navigation';
import { Props } from './Props';
import { StudentSummary } from './StudentSummary';

export async function StudentLoader({ id, ...props }: Props) {
  if (!id) {
    throw new Error();
  }
  const student = await getStudent(id);
  if (student) {
    return <StudentSummary student={student} {...props} />;
  }
  notFound();
}
