import { IdProps } from '@/lib/IdProps';
import { Suspense } from 'react';
import { Advisees } from './Advisees';

export function Advisor(props: IdProps) {
  return (
    <Suspense>
      <Advisees {...props} />
    </Suspense>
  );
}
