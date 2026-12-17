import { VCStudent } from '@/Actions/getStudent';

export function name(student: VCStudent) {
  return `${student.preferred_name || student.first_name} ${student.last_name} ’${student.graduation_year % 100}`;
}
