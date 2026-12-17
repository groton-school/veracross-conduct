'use server';

import { Veracross } from '@delegated-token/veracross';
import { getStudent, type VCStudent } from './getStudent';

export async function getChildren(person_id: number): Promise<VCStudent[]> {
  const children = (
    await Veracross.Data.Relationships.list({
      query: { person_id }
    })
  ).filter((relationship) => relationship.parent_portal_access);
  return (
    await Promise.allSettled(
      children.map((relationship) => getStudent(relationship.related_person_id))
    )
  )
    .filter((p) => p.status === 'fulfilled')
    .map((p) => p.value)
    .filter((v) => !!v);
}
