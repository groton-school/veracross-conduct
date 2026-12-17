import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { Advisor } from '@/Components/Advisor';
import { unauthorized } from 'next/navigation';

export const instant = false;

export default async function Page() {
  const id = await getCurrentUserId();
  if (id) {
    return <Advisor id={id} />;
  }
  unauthorized();
}
