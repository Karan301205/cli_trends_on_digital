import { ROUTES } from '@shared/routes.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { PostMeta } from './PostMeta.jsx';

/** Wide post row used on the blog index. */
export function PostListItem({ post, priority }) {
  return (
    <article className="group relative grid gap-6 rounded-[2rem] bg-white/45 p-3 ring-1 ring-ink/8 transition-all duration-700 ease-[var(--ease-premium)] hover:bg-white/75 hover:shadow-[0_40px_70px_-45px_rgba(66,72,116,0.5)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
      <div className="overflow-hidden rounded-[1.5rem] bg-lilac">
        <Img
          src={post.image}
          alt={post.imageAlt}
          priority={priority}
          className="aspect-[16/10] size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-col p-3 md:py-6 md:pr-6">
        <PostMeta post={post} />
        <h2 className="mt-4 text-2xl leading-snug font-medium">
          <SmartLink to={ROUTES.post(post.slug)} className="after:absolute after:inset-0">
            {post.title}
          </SmartLink>
        </h2>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink/65">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
          Read More
          <span className="grid size-8 place-items-center rounded-full bg-ink text-mist transition-transform duration-500 group-hover:rotate-45">
            <Icon name="arrow-up-right" size={14} />
          </span>
        </span>
      </div>
    </article>
  );
}
