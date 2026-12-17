import { getChildren } from '@/Actions/getChildren';
import { Student } from '@/Components/Student';
import { Collection } from '@/Components/Student/Collection';
import { IdProps } from '@/lib/IdProps';
import { name } from '@/lib/name';
import { ascendingOrder } from '@battis/typescript-tricks';

export async function Children({ id }: IdProps) {
  const children = await getChildren(id);
  // TODO look up household name
  // Issue URL: https://github.com/groton-school/veracross-demerits/issues/2
  return (
    <>
      <h1>My Children</h1>
      <Collection
        collection={ascendingOrder(children)
          .by('email_1')
          .map((child) => ({
            id: child.id,
            title: name(child),
            content: <Student student={child} />
          }))}
      />
    </>
  );
}
