import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Button } from '../Button.tsx';
import {
  ActivityFeed,
  Calendar,
  CheckoutSummary,
  DataTable,
  FeatureGrid,
  Footer,
  Form,
  Hero,
  Kanban,
  MapPanel,
  PricingTable,
  Testimonials,
} from '../Blocks.tsx';

afterEach(cleanup);

describe('section block kit', () => {
  it('renders the composed blocks without runtime errors', () => {
    render(
      <div>
        <Hero title="Better records" description="One clear outcome." primary={<Button>Start</Button>} />
        <DataTable
          columns={[
            { key: 'name', header: 'Name', render: (row: { id: string; name: string }) => row.name },
            { key: 'status', header: 'Status', render: () => 'Open' },
          ]}
          rows={[{ id: '1', name: 'Record' }]}
        />
        <Form fields={[{ name: 'name', label: 'Name' }]} submitLabel="Save" onSubmit={() => {}} />
        <CheckoutSummary items={[{ label: 'Item', amount: '0' }]} total="0" onPay={() => {}} />
        <PricingTable
          plans={[
            { id: 'starter', name: 'Starter', price: '0', features: ['Feature'], cta: <Button>Choose</Button> },
          ]}
          recommended="starter"
        />
        <FeatureGrid items={[{ id: 'one', title: 'Feature', body: 'Outcome' }]} />
        <Testimonials items={[{ id: 'one', quote: 'Quote', name: 'Name' }]} />
        <Calendar monthLabel="Month" days={[{ date: '1', label: '1' }]} />
        <MapPanel title="Map" map={<div>Map</div>} list={<div>List</div>} />
        <Kanban columns={[{ id: 'todo', title: 'Todo', cards: [] }]} />
        <ActivityFeed items={[{ id: 'one', actor: 'Actor', action: 'changed a record', time: 'Now' }]} />
        <Footer brand="Brand" columns={[{ title: 'Product', links: [{ label: 'Home', href: '/' }] }]} />
      </div>,
    );
    expect(screen.getByText('Better records')).toBeDefined();
    expect(screen.getByText('Record')).toBeDefined();
    expect(screen.getByText('Starter')).toBeDefined();
  });
});
