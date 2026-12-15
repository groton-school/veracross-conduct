'use client';

import { Placeholder } from 'react-bootstrap';

export function StudentSkeleton() {
  return (
    <Placeholder as={'h1'} animation="glow">
      <Placeholder xs={4} /> <Placeholder xs={5} />
    </Placeholder>
  );
}
