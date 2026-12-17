import { Suspense } from 'react';
import { Props } from './Props';
import { StudentLoader } from './StudentLoader';
import { StudentSummary } from './StudentSummary';

export function Student({ id, student, ...props }: Props) {
  return (
    <>
      {student ? (
        <StudentSummary student={student} {...props} />
      ) : (
        <Suspense>
          <StudentLoader id={id} {...props} />{' '}
        </Suspense>
      )}
    </>
  );
}
