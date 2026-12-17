'use server';

import { currentYear } from '@/lib/currentYear';
import { ArrayElement } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import { cacheLife } from 'next/cache';

export type VCGradingPeriod =
  ArrayElement<Veracross.Data.Academics.Config.GradingPeriods.GradingPeriodExpandedCollection>;

export async function getGradingPeriods() {
  'use cache';
  cacheLife('hours');
  return await Veracross.Data.Academics.Config.GradingPeriods.list({
    query: { ...currentYear() },
    header: { 'X-API-Value-Lists': 'include' }
  });
}
