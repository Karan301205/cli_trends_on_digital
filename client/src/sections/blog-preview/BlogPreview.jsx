import { getPost } from '@shared/content/blog/index.js';
import { ROUTES } from '@shared/routes.js';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { PostCard } from '@/features/blog/PostCard.jsx';

/** Three hand-picked posts with a link to the blog. */
export function BlogPreview({ eyebrow, title, slugs }) {
  const posts = slugs.map(getPost).filter(Boolean);
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <Reveal delay={150} className="shrink-0">
            <Button to={ROUTES.blog} variant="outline">View All Posts</Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 120}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
