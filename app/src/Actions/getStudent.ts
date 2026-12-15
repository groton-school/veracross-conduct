'use server';

import { Veracross } from '@delegated-token/veracross';
import { cacheLife } from 'next/cache';

export type Student = Veracross.Data.Students.ReadStudent;

export async function getStudent(id: number) {
  'use cache';
  cacheLife('hours');
  return await Veracross.Data.Students.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });
}
