import { getAdvisees } from '@/Actions/getAdvisees';
import { Student } from '@/Components/Student';
import { IdProps } from '@/lib/IdProps';
import { name } from '@/lib/name';
import { ascendingOrder } from '@battis/typescript-tricks';
import { StudentCollection } from '../StudentCollection';

export async function Advisees({ id }: IdProps) {
  const advisees = await getAdvisees(id);
  const [
    {
      advisor: { name: advisor = '' }
    }
  ] = advisees;
  return (
    <>
      <h1>{advisor.replace(/,.*$/, '')} Advisory</h1>
      <StudentCollection
        collection={ascendingOrder(advisees)
          .by('last_name')
          .map((student) => ({
            id: student.id,
            title: name(student),
            content: <Student student={student} />
          }))}
      />
    </>
  );
}
