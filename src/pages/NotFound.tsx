import { Link } from 'react-router';
import { Button } from '../components/ui/Button.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';

export default function NotFound() {
  return (
    <div className="py-10">
      <EmptyState
        title="Page not found"
        hint="The route you opened does not exist."
        action={
          <Link to="/">
            <Button variant="outline" size="sm">Go home</Button>
          </Link>
        }
      />
    </div>
  );
}
