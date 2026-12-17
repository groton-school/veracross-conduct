import { Behavior } from '@/Components/Behavior';
import { name } from '@/lib/name';
import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';
import { Props } from './Props';

export function StudentSummary({ student }: Props) {
  if (!student) {
    throw new Error();
  }
  return (
    <div>
      <h1>{name(student)}</h1>
      <Suspense fallback={<Spinner />}>
        <Behavior student={student} />
      </Suspense>
    </div>
  );
}
