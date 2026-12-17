import { getStudent } from '@/Actions/getStudent';
import { notFound } from 'next/navigation';
import { Props } from './Props';
import { View } from './View';

export async function Loader({ id, ...props }: Props) {
  if (!id) {
    // FIXME implement proper error handling
    throw new Error();
  }
  const student = await getStudent(id);
  if (student) {
    return <View student={student} {...props} />;
  }
  notFound();
}
