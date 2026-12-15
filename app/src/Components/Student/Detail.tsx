import { getGradingPeriods } from '@/Actions/getGradingPeriods';
import { getIncidents } from '@/Actions/getIncidents';
import { getStudent, Student } from '@/Actions/getStudent';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Suspense } from 'react';
import { GradingPeriod, GradingPeriodSkeleton } from '../GradingPeriod';
import { DetailSkeleton } from './DetailSkeleton';

type Props = { id: number; student?: never } | { id?: never; student: Student };

export function Detail({ id, student }: Props) {
  id = id || student?.id;
  if (!id) {
    return null;
  }
  return (
    <>
      {!!student ? (
        <Name student={student} />
      ) : (
        <Suspense fallback={<DetailSkeleton />}>
          <StudentLoader id={id} />
        </Suspense>
      )}
      <Suspense fallback={<GradingPeriodSkeleton />}>
        <IncidentsLoader id={id} />
      </Suspense>
    </>
  );
}

function Name({ student }: { student: Student }) {
  return (
    <h1>
      {student?.preferred_name || student?.first_name} {student?.last_name} ’
      {student.graduation_year % 100}
    </h1>
  );
}

async function StudentLoader({ id }: { id: number }) {
  const student = await getStudent(id);
  if (!student) {
    return null;
  }
  return <Name student={student} />;
}

async function IncidentsLoader({ id }: { id: number }) {
  const [gradingPeriods, incidents] = await Promise.all([
    getGradingPeriods(),
    getIncidents(id)
  ]);
  return (
    <>
      {ascendingOrder(gradingPeriods.filter((period) => period.major))
        .by('start_date')
        .map((period) => (
          <GradingPeriod
            key={`period-${period.id}`}
            period={period}
            incidents={incidents.filter(
              (incident) =>
                incident.incident_date >= period.start_date &&
                incident.incident_date <= period.end_date
            )}
          />
        ))}
    </>
  );
}
