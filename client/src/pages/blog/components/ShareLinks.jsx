import { site } from '@shared/content/site.js';
import { Icon } from '@/components/ui/Icon.jsx';

export function ShareLinks({ path }) {
  const url = encodeURIComponent(`${typeof window === 'undefined' ? site.url : window.location.origin}${path}`);
  const links = [
    { label: 'Facebook', icon: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: 'Linkedin', icon: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  ];
  return (
    <div className="flex items-center gap-3">
      <span className="flex items-center gap-2 text-sm text-ink/60">
        <Icon name="share" size={16} /> Share
      </span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${l.label}`}
          className="grid size-10 place-items-center rounded-full ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-mist"
        >
          <Icon name={l.icon} size={16} />
        </a>
      ))}
    </div>
  );
}
