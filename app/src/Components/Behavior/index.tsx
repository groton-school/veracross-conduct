import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';
import { Collection } from './Collection';
import { Props } from './Props';

export function Behavior(props: Props) {
  return (
    <Suspense fallback={<Spinner />}>
      <Collection {...props} />
    </Suspense>
  );
}
