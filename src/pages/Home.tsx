import { PageHeader } from '../components/ui/PageHeader.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { Button } from '../components/ui/Button.tsx';

/**
 * Neutral first-run surface. Replace it with the approved home from the app
 * spec; never keep starter demo copy in a shipped screen.
 */
export default function Home({ appName }: { appName: string }) {
  return (
    <div className="flex flex-col gap-6 py-8">
      <PageHeader
        title={appName}
        description="Your workspace starts here."
        actions={<Button>Create record</Button>}
      />
      <EmptyState
        title="No records yet"
        hint="Build the first screen from the app spec, then this becomes the real home."
      />
    </div>
  );
}
