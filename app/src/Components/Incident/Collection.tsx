'use client';

import { IncidentCollection } from '@/Actions/getIncidents';
import { ascendingOrder } from '@battis/typescript-tricks';
import { Placeholder, Table } from 'react-bootstrap';
import { Detail, DetailSkeleton } from './Detail';

type Props = {
  incidents: IncidentCollection;
};

export function IncidentGroup({ incidents }: Props) {
  return (
    <Table striped hover>
      <thead>
        <tr>
          <th>Date</th>
          <th>Demerits</th>
          <th>Class</th>
        </tr>
      </thead>
      <tbody>
        {ascendingOrder(incidents)
          .by('incident_date')
          .map((incident) => (
            <Detail incident={incident} key={`incident-${incident.id}`} />
          ))}
      </tbody>
      <tfoot>
        <tr>
          <td />
          <th>
            {incidents.reduce(
              (total, incident) => total + incident.behavior_points,
              0
            )}
          </th>
          <td />
        </tr>
      </tfoot>
    </Table>
  );
}

export function CollectionSkeleton() {
  return (
    <Table striped>
      <thead>
        <tr>
          <th>Date</th>
          <th>Demerits</th>
          <th>Class</th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 3 }, (_) => (
          <DetailSkeleton />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td />
          <th>
            <Placeholder xs={3} />
          </th>
          <td />
        </tr>
      </tfoot>
    </Table>
  );
}
