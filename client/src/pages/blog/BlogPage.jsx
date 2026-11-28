import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { posts } from '@shared/content/blog/index.js';
import { ROUTES } from '@shared/routes.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { PostListItem } from './components/PostListItem.jsx';
import { BlogSidebar } from './components/BlogSidebar.jsx';
import { Pagination } from './components/Pagination.jsx';

const PER_PAGE = 10;

const matches = (post, q) =>
  [post.title, post.excerpt, ...post.tags, ...post.categories].join(' ').toLowerCase().includes(q.toLowerCase());

export default function BlogPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const filtered = useMemo(() => (query ? posts.filter((p) => matches(p, query)) : posts), [query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), pages);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const onSearch = (value) => setParams(value ? { q: value } : {}, { replace: true, preventScrollReset: true });
  const hrefFor = (n) => `${ROUTES.blog}?${new URLSearchParams({ ...(query && { q: query }), ...(n > 1 && { page: String(n) }) })}`.replace(/\?$/, '');

  return (
    <>
      <PageHero title="Blog" crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
      <section className="pb-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {visible.length === 0 && (
              <p className="rounded-[2rem] bg-white/45 p-10 text-center text-ink/65 ring-1 ring-ink/8">
                No posts match “{query}”.
              </p>
            )}
            {visible.map((post, i) => (
              <Reveal key={post.slug} delay={Math.min(i, 3) * 90}>
                <PostListItem post={post} priority={i === 0} />
              </Reveal>
            ))}
            <div className="pt-6">
              <Pagination page={page} pages={pages} hrefFor={hrefFor} />
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <BlogSidebar query={query} onSearch={onSearch} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
