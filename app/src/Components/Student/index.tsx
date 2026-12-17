import { Suspense } from 'react';
import { Loader } from './Loader';
import { Props } from './Props';
import { View } from './View';

export function Student({ id, student, ...props }: Props) {
  return (
    <>
      {student ? (
        <View student={student} {...props} />
      ) : (
        <Suspense>
          <Loader id={id} {...props} />{' '}
        </Suspense>
      )}
    </>
  );
}
