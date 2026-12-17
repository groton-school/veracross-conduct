import { Advisor } from '@/Components/Advisor';
import { Impersonate } from '@/Components/Utility/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/advisor/[advisor_id]'>) {
  const { advisor_id } = await params;
  return (
    <Impersonate role="faculty">
      <Advisor id={parseInt(advisor_id)} />
    </Impersonate>
  );
}
