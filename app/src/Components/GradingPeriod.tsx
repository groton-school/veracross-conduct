'use client';

import type { Period } from '@/Actions/getGradingPeriods';
import type { IncidentCollection } from '@/Actions/getIncidents';
import { Placeholder } from 'react-bootstrap';
import { CollectionSkeleton, IncidentGroup } from './Incident/Collection';

type Props = {
  period: Period;
  incidents: IncidentCollection;
};

export function GradingPeriod({ period, incidents }: Props) {
  return (
    <>
      <h2>{period.description}</h2>
      <IncidentGroup incidents={incidents} />
    </>
  );
}

export function GradingPeriodSkeleton() {
  return (
    <Placeholder animation="glow">
      <h2>
        <Placeholder xs={4} />
      </h2>
      <CollectionSkeleton />
    </Placeholder>
  );
}
