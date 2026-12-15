import { getAdvisees } from '@/Actions/getAdvisees';
import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { Collection, Skeleton } from '@/Components/Student/Collection';
import { Suspense } from 'react';

export default function AdvisorView() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader />
    </Suspense>
  );
}

async function Loader() {
  const id = await getCurrentUserId();
  if (id) {
    const advisees = await getAdvisees(id);
    return <Collection collection={advisees} />;
  }
  return null;
}
