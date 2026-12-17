import { Parent } from '@/Components/Parent';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/parent/[parent_id]'>) {
  const { parent_id } = await params;
  return (
    <Impersonate>
      <Parent id={parseInt(parent_id)} />
    </Impersonate>
  );
}
