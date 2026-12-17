'use server';

import { ArrayElement } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

export type VCBehavior =
  ArrayElement<Veracross.Data.Behavior.ListBehaviorExpandedCollection>;
export type VCBehaviorCollection =
  Veracross.Data.Behavior.ListBehaviorExpandedCollection;

export async function getBehavior(student_id: number) {
  return await Veracross.Data.Behavior.list({
    query: { student_id },
    header: { 'X-API-Value-Lists': 'include' }
  });
}
