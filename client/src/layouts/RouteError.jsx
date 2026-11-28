import { useRouteError } from 'react-router';
import { Button } from '@/components/ui/Button.jsx';

/** Shown if a page fails to load (e.g. a stale chunk right after a new deploy). */
export function RouteError() {
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);

  return (
    <div className="grid min-h-screen place-items-center bg-mist px-6 text-center text-ink">
      <div className="max-w-md">
        <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Trends On Digital</p>
        <h1 className="mt-4 text-3xl font-medium">Something didn’t load properly.</h1>
        <p className="mt-4 text-ink/70">Please refresh the page. If it keeps happening, call us on +916309321421.</p>
        <div className="mt-8 flex justify-center">
          <Button onClick={() => window.location.reload()} icon="refresh">
            Refresh page
          </Button>
        </div>
      </div>
    </div>
  );
}
