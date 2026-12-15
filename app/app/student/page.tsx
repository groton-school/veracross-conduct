import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { Detail } from '@/Components/Student/Detail';
import { DetailSkeleton } from '@/Components/Student/DetailSkeleton';
import { Suspense } from 'react';

export default function StudentView() {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Loader />
    </Suspense>
  );
}

async function Loader() {
  const id = await getCurrentUserId();
  if (id) {
    return <Detail id={id} />;
  }
  return null;
}
