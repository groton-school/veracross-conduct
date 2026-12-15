import { getIncidents } from '@/Actions/getBehavior';
import { getGradingPeriods } from '@/Actions/getGradingPeriods';
import { getStudent } from '@/Actions/getStudent';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Suspense } from 'react';
import { GradingPeriod, GradingPeriodSkeleton } from './GradingPeriod';
import { StudentSkeleton } from './StudentSkeleton';

type Props = { id: number };

export function Student(props: Props) {
  return (
    <>
      <Suspense fallback={<StudentSkeleton />}>
        <StudentLoader {...props} />
      </Suspense>
      <Suspense fallback={<GradingPeriodSkeleton />}>
        <IncidentsLoader {...props} />
      </Suspense>
    </>
  );
}

async function StudentLoader({ id }: Props) {
  const student = await getStudent(id);
  return (
    <h1>
      {student?.preferred_name || student?.first_name} {student?.last_name}
    </h1>
  );
}

async function IncidentsLoader({ id }: Props) {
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
