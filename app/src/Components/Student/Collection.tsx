'use client';

import type { Student } from '@/Actions/getStudent';
import { ascendingOrder } from '@battis/typescript-tricks';
import { useState } from 'react';
import { Placeholder, Tab, Tabs } from 'react-bootstrap';
import { Detail } from './Detail';
import { DetailSkeleton } from './DetailSkeleton';

type Props = { collection: Student[] };

export function Collection({ collection }: Props) {
  ascendingOrder(collection).by('last_name');
  const [key, setKey] = useState<string>(`student-${collection[0].id}`);
  return (
    <Tabs activeKey={key} onSelect={(k) => setKey(k || '')}>
      {collection.map((student) => (
        <Tab
          eventKey={`student-${student.id}`}
          title={`${student.preferred_name || student.first_name} ${student.last_name} ’${student.graduation_year % 100}`}
        >
          <Detail student={student} />
        </Tab>
      ))}
    </Tabs>
  );
}

export function Skeleton() {
  return (
    <Placeholder as={Tabs} animation="glow">
      <Tab title={<Placeholder xs={4} />}>
        <DetailSkeleton />
      </Tab>
    </Placeholder>
  );
}
