import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { getStudent } from '@/Actions/getStudent';
import { Behavior } from '@/Components/Behavior';
import { Student } from '@/Components/Student';
import { name } from '@/lib/name';
import { notFound, unauthorized } from 'next/navigation';

export const instant = false;

export default async function Page() {
  const id = await getCurrentUserId();
  if (id) {
    const student = await getStudent(id);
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
  unauthorized();
}
