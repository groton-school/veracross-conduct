import { VCStudent } from '@/Actions/getStudent';

export type Props =
  { id: number; student?: never } | { id?: never; student: VCStudent };
