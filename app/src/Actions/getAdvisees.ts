'use server';

import { Veracross } from '@delegated-token/veracross';
import { VCStudent } from './getStudent';

export async function getAdvisees(advisor_id: number): Promise<VCStudent[]> {
  return await Veracross.Data.Students.list({
    query: { advisor_id },
    header: { 'X-API-Value-Lists': 'include' }
  });
}
