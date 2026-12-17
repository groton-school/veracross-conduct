import { Behavior } from '@/Components/Behavior';
import { name } from '@/lib/name';
import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';
import { Props } from './Props';

export function View({ student }: Props) {
  if (!student) {
    // FIXME implement proper error handling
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
