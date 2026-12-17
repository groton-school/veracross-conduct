import type { VCBehavior } from '@/Actions/getBehavior';
import { exists } from '@/lib/exists';

type Props = { incident: VCBehavior };

export function Incident({ incident }: Props) {
  return (
    <tr key={incident.id}>
      <td>
        {new Date(incident.incident_date).toLocaleDateString('us-en', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        })}
      </td>
      <td>
        {incident.incident_type.description}
        {exists(incident.class_name) ? `: ${incident.class_name}` : null}
      </td>
      <td>{incident.behavior_points}</td>
    </tr>
  );
}
