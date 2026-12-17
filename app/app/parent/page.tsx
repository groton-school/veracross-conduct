import { getCurrentUserId } from '@/Actions/getCurrentUserId';
import { Parent } from '@/Components/Parent';
import { unauthorized } from 'next/navigation';

export const instant = false;

export default async function Page() {
  const id = await getCurrentUserId();
  if (id) {
    return <Parent id={id} />;
  }
  unauthorized();
}
