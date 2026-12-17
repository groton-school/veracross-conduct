import { getBehavior } from '@/Actions/getBehavior';
import { getGradingPeriods } from '@/Actions/getGradingPeriods';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Props } from './Props';
import { Term } from './Term';

export async function Collection({ student }: Props) {
  const [gradingPeriods, behaviors] = await Promise.all([
    getGradingPeriods(),
    getBehavior(student.id)
  ]);
  return (
    <>
      {ascendingOrder(gradingPeriods.filter((period) => period.major))
        .by('start_date')
        .map((period) => (
          <Term
            period={period}
            incidents={behaviors.filter(
              (b) =>
                b.incident_date >= period.start_date &&
                b.incident_date <= period.end_date
            )}
            key={period.id}
          />
        ))}
    </>
  );
}
