import { recentPosts } from '@shared/content/blog/index.js';
import { ROUTES } from '@shared/routes.js';
import { formatLongDate } from '@/lib/format.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';

/** Search, recent posts and recent comments (as on the original blog). */
export function BlogSidebar({ query, onSearch, showSearch = true }) {
  return (
    <aside className="space-y-6">
      {showSearch && (
        <div className="rounded-[2rem] bg-white/45 p-6 ring-1 ring-ink/8">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55">Search</h2>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mt-4">
            <label htmlFor="blog-search" className="sr-only">Search posts</label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search Here"
              className="h-12 w-full rounded-full border border-ink/12 bg-white/60 pr-12 pl-5 text-sm outline-none transition-colors focus:border-ink/40 focus:bg-white"
            />
            <Icon name="search" size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink/50" />
          </form>
        </div>
      )}
      <div className="rounded-[2rem] bg-white/45 p-6 ring-1 ring-ink/8">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55">Recent Posts</h2>
        <ul className="mt-4 divide-y divide-ink/8">
          {recentPosts(5).map((post) => (
            <li key={post.slug}>
              <SmartLink to={ROUTES.post(post.slug)} className="group flex gap-4 py-3.5">
                <img src={post.image} alt="" loading="lazy" decoding="async" className="size-16 shrink-0 rounded-2xl bg-lilac object-cover" />
                <span>
                  <span className="line-clamp-2 text-sm leading-snug font-medium transition-colors group-hover:text-ink/70">{post.title}</span>
                  <span className="mt-1 block text-xs text-ink/50">{formatLongDate(post.date)}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[2rem] bg-white/45 p-6 ring-1 ring-ink/8">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55">Recent Comments</h2>
        <p className="mt-4 text-sm text-ink/55">No comments to show yet.</p>
      </div>
    </aside>
  );
}
