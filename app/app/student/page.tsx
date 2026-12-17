import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { getStudent } from '@/Actions/getStudent';
import { Student } from '@/Components/Student';
import { notFound, unauthorized } from 'next/navigation';

export const instant = false;

export default async function Page() {
  const id = await getCurrentUserId();
  if (id) {
    const student = await getStudent(id);
    if (student) {
      return <Student student={student} />;
    }
    notFound();
  }
  unauthorized();
}
