'use server';

import { Veracross } from '@delegated-token/veracross';
import { Student } from './getStudent';

export async function getAdvisees(advisor_id: number): Promise<Student[]> {
  return await Veracross.Data.Students.list({
    query: { advisor_id },
    header: { 'X-API-Value-Lists': 'include' }
  });
}
