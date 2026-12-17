'use server';

import { Veracross } from '@delegated-token/veracross';
import { cacheLife } from 'next/cache';

export type VCStudent = Omit<
  Veracross.Data.Students.ReadStudentExpanded,
  // exclude unused and mismatched properties
  'name_prefix' | 'name_suffix' | 'sort_key' | 'current_location' | 'campus'
>;

export async function getStudent(id: number): Promise<VCStudent | undefined> {
  'use cache';
  cacheLife('hours');
  return await Veracross.Data.Students.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });
}
