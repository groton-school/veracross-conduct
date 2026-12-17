import type { VCBehaviorCollection } from '@/Actions/getBehavior';
import type { VCGradingPeriod } from '@/Actions/getGradingPeriods';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Table } from 'react-bootstrap';
import { Incident } from './Incident';

type Props = { period: VCGradingPeriod; incidents: VCBehaviorCollection };

export function Term({ period, incidents }: Props) {
  return (
    <>
      <h2>{period.description} Term</h2>
      <Table striped hover>
        <thead>
          <tr>
            <th className="col-sm-2">Date</th>
            <th className="col-sm-8">Obligation</th>
            <th className="col-sm-1">Demerits</th>
          </tr>
        </thead>
        <tbody>
          {ascendingOrder(incidents)
            .by('incident_date')
            .map((incident) => (
              <Incident incident={incident} key={incident.id} />
            ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            <td />
            <th>{incidents.reduce((sum, i) => sum + i.behavior_points, 0)}</th>
          </tr>
        </tfoot>
      </Table>
    </>
  );
}
