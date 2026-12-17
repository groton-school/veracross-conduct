import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';
import { Props } from './Props';
import { TermLists } from './TermLists';

export function Behavior(props: Props) {
  return (
    <Suspense fallback={<Spinner />}>
      <TermLists {...props} />
    </Suspense>
  );
}
