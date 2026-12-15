'use client';

import type { Incident } from '@/Actions/getIncidents';
import { Placeholder } from 'react-bootstrap';

type Props = {
  incident: Incident;
};

export function Detail({ incident }: Props) {
  return (
    <tr>
      <td>
        {new Date(incident.incident_date).toLocaleDateString('us-en', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        })}
      </td>
      <td>{incident.behavior_points}</td>
      <td>
        {incident.incident_type.description}
        {incident.class_name !== '<None>' ? `: ${incident.class_name}` : ''}
      </td>
    </tr>
  );
}

export function DetailSkeleton() {
  return (
    <tr>
      <td>
        <Placeholder xs={3} /> <Placeholder xs={3} /> <Placeholder xs={1} />
      </td>
      <td>
        <Placeholder xs={1} />
      </td>
      <td>
        {Array.from({ length: 5 }, (_) => (
          <Placeholder xs={4} />
        ))}
      </td>
    </tr>
  );
}
