import { IdProps } from '@/lib/IdProps';
import { Suspense } from 'react';
import { Children } from './Children';

export function Parent(props: IdProps) {
  return (
    <Suspense>
      <Children {...props} />
    </Suspense>
  );
}
