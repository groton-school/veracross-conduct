import { Parent } from '@/Components/Parent';
import { Impersonate } from '@/Components/Utility/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/parent/[parent_id]'>) {
  const { parent_id } = await params;
  return (
    <Impersonate role="families">
      <Parent id={parseInt(parent_id)} />
    </Impersonate>
  );
}
