import { getBehavior } from '@/Actions/getBehavior';
import { getGradingPeriods } from '@/Actions/getGradingPeriods';
import { exists } from '@/lib/exists';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Table } from 'react-bootstrap';
import { Props } from './Props';

export async function TermLists({ student }: Props) {
  const [gradingPeriods, behaviors] = await Promise.all([
    getGradingPeriods(),
    getBehavior(student.id)
  ]);
  return (
    <>
      {ascendingOrder(gradingPeriods.filter((period) => period.major))
        .by('start_date')
        .map((period) => {
          const incidents = behaviors.filter(
            (b) =>
              b.incident_date >= period.start_date &&
              b.incident_date <= period.end_date
          );
          const key = `${student.id}-${period.id}`;
          return (
            <>
              <h2>{period.description} Term</h2>
              <Table striped hover key={key}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Obligation</th>
                    <th>Demerits</th>
                  </tr>
                </thead>
                <tbody>
                  {ascendingOrder(incidents)
                    .by('incident_date')
                    .map((incident) => {
                      return (
                        <tr key={`${key}-${incident.id}`}>
                          <td>
                            {new Date(
                              incident.incident_date
                            ).toLocaleDateString('us-en', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td>
                            {incident.incident_type.description}
                            {exists(incident.class_name)
                              ? `: ${incident.class_name}`
                              : null}
                          </td>
                          <td>{incident.behavior_points}</td>
                        </tr>
                      );
                    })}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    <td />
                    <th>
                      {incidents.reduce((sum, i) => sum + i.behavior_points, 0)}
                    </th>
                  </tr>
                </tfoot>
              </Table>
            </>
          );
        })}
    </>
  );
}
