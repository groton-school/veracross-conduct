'use server';

import { Veracross } from '@delegated-token/veracross';
import type { Student } from './getStudent';

export async function getChildren(person_id: number): Promise<Student[]> {
  const children = (
    await Veracross.Data.Relationships.list({
      query: { person_id }
    })
  ).filter((child) => child.parent_portal_access);
  return (
    await Promise.all(
      children.map((child) =>
        Veracross.Data.Students.read({
          id: child.id,
          header: { 'X-API-Value-Lists': 'include' }
        })
      )
    )
  ).filter((student) => !!student);
}
