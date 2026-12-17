'use client';

import { ReactNode } from 'react';
import { Col, Nav, Row, Tab } from 'react-bootstrap';

type Props = {
  collection: {
    id: number;
    title: string;
    content: ReactNode;
  }[];
};

export function StudentCollection({ collection }: Props) {
  if (collection.length > 0) {
    return (
      <Tab.Container defaultActiveKey={collection[0].id}>
        <Row>
          <Col sm={2}>
            <Nav variant="pills" className="flex-column">
              {collection.map(({ id, title }) => (
                <Nav.Item key={id}>
                  <Nav.Link eventKey={id}>{title}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          <Col sm={10}>
            <Tab.Content>
              {collection.map(({ id, content }) => (
                <Tab.Pane key={id} eventKey={id}>
                  {content}
                </Tab.Pane>
              ))}
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    );
  }
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <p>This page intentionally left blank.</p>
    </div>
  );
}
