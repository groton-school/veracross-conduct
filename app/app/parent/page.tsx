import { getChildren } from '@/Actions/getChildren';
import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { Collection, Skeleton } from '@/Components/Student/Collection';
import { Suspense } from 'react';

export default function ParentView() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader />
    </Suspense>
  );
}

async function Loader() {
  const id = await getCurrentUserId();
  if (id) {
    const children = await getChildren(id);
    return <Collection collection={children} />;
  }
  return null;
}
