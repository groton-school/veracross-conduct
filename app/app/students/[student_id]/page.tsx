import { Student } from '@/Components/Student';
import { Suspense } from 'react';

type Props = PageProps<'/students/[student_id]'>;

export default function Page(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ params }: Props) {
  const { student_id } = await params;
  return <Student id={parseInt(student_id)} />;
}
