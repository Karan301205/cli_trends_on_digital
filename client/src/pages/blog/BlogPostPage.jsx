import { useParams } from 'react-router';
import { posts, getPost } from '@shared/content/blog/index.js';
import { ROUTES } from '@shared/routes.js';
import { Img } from '@/components/ui/Img.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Orbs } from '@/components/ui/Orbs.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { BlogPreview } from '@/sections/blog-preview/BlogPreview.jsx';
import { PostContent } from '@/features/blog/PostContent.jsx';
import { usePostBody } from '@/features/blog/usePostBody.js';
import { CommentForm } from '@/features/comments/CommentForm.jsx';
import NotFoundPage from '@/pages/not-found/NotFoundPage.jsx';
import { PostMeta } from './components/PostMeta.jsx';
import { BlogSidebar } from './components/BlogSidebar.jsx';
import { ShareLinks } from './components/ShareLinks.jsx';

const humanize = (slug) => slug.replace(/-/g, ' ');

function BodySkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-4">
      {[92, 100, 84, 96, 70].map((w, i) => (
        <div key={i} className="h-4 rounded-full bg-lilac" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getPost(slug);
  const body = usePostBody(slug);
  if (!post) return <NotFoundPage />;

  const index = posts.findIndex((p) => p.slug === slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3).map((p) => p.slug);

  return (
    <>
      <article>
        <header className="relative overflow-hidden pt-36 pb-12 md:pt-44">
          <Orbs />
          <div className="container-page relative max-w-5xl">
            <Reveal>
              <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Blog', to: ROUTES.blog }, { label: post.title }]} />
            </Reveal>
            <Reveal delay={80} className="mt-8 flex flex-wrap gap-2">
              {post.categories.map((c) => (
                <Pill key={c} tone="white">{humanize(c)}</Pill>
              ))}
            </Reveal>
            <Reveal as="h1" delay={150} variant="blur" className="mt-6 text-4xl leading-[1.1] font-medium tracking-tight md:text-6xl">
              {post.title}
            </Reveal>
            <Reveal delay={250}>
              <PostMeta post={post} className="mt-8" />
            </Reveal>
          </div>
        </header>

        <Reveal variant="scale" className="container-page">
          <div className="overflow-hidden rounded-[2.5rem] bg-lilac">
            <Img src={post.image} alt={post.imageAlt} priority className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" />
          </div>
        </Reveal>

        <div className="container-page grid gap-14 py-16 lg:grid-cols-12 lg:py-20">
          <div className="min-w-0 lg:col-span-8">
            {body.status === 'ready' ? <PostContent blocks={body.blocks} /> : <BodySkeleton />}

            <div className="mt-14 flex flex-col gap-6 border-y border-ink/10 py-6 md:flex-row md:items-center md:justify-between">
              <ul className="flex flex-wrap items-center gap-2">
                <li className="mr-1 flex items-center gap-2 text-sm text-ink/60">
                  <Icon name="tag" size={16} /> Tags
                </li>
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <SmartLink to={`${ROUTES.blog}?q=${encodeURIComponent(tag)}`} className="inline-block rounded-full bg-white/60 px-3.5 py-1.5 text-[13px] ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-mist">
                      {tag}
                    </SmartLink>
                  </li>
                ))}
              </ul>
              <ShareLinks path={ROUTES.post(post.slug)} />
            </div>

            <nav aria-label="More posts" className="mt-8 grid gap-4 sm:grid-cols-2">
              {[{ post: older, label: 'Previous post', dir: 'left' }, { post: newer, label: 'Next post', dir: 'right' }].map(({ post: p, label, dir }) =>
                p ? (
                  <SmartLink
                    key={label}
                    to={ROUTES.post(p.slug)}
                    className={`group rounded-[1.75rem] bg-white/45 p-6 ring-1 ring-ink/8 transition-colors hover:bg-white/80 ${dir === 'right' ? 'sm:text-right' : ''}`}
                  >
                    <span className={`flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink/50 ${dir === 'right' ? 'sm:justify-end' : ''}`}>
                      {dir === 'left' && <Icon name="arrow-left" size={14} className="transition-transform group-hover:-translate-x-1" />}
                      {label}
                      {dir === 'right' && <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-1" />}
                    </span>
                    <span className="mt-3 line-clamp-2 block font-medium">{p.title}</span>
                  </SmartLink>
                ) : (
                  <span key={label} className="hidden sm:block" />
                ),
              )}
            </nav>

            <div className="mt-14">
              <CommentForm slug={post.slug} />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <BlogSidebar showSearch={false} />
            </div>
          </div>
        </div>
      </article>
      <BlogPreview eyebrow="our blog" title="recently on our blog" slugs={related} />
    </>
  );
}
