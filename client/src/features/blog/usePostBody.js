import { useEffect, useState } from 'react';

// Every post body is a separate JSON chunk, fetched only when that post is opened.
const bodies = import.meta.glob('@shared/content/blog/posts/*.json', { import: 'default' });

const loaderFor = (slug) => bodies[Object.keys(bodies).find((key) => key.endsWith(`/${slug}.json`))];

export function usePostBody(slug) {
  const [state, setState] = useState({ status: 'loading', blocks: [] });

  useEffect(() => {
    let cancelled = false;
    const load = loaderFor(slug);
    if (!load) {
      setState({ status: 'missing', blocks: [] });
      return undefined;
    }
    setState({ status: 'loading', blocks: [] });
    load()
      .then((data) => !cancelled && setState({ status: 'ready', blocks: data.blocks }))
      .catch(() => !cancelled && setState({ status: 'error', blocks: [] }));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return state;
}
