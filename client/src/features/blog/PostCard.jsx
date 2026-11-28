import { ROUTES } from '@shared/routes.js';
import { cn } from '@/lib/cn.js';
import { dateParts } from '@/lib/format.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';

/** Blog teaser card. `size="lg"` shows the longer excerpt (blog index). */
export function PostCard({ post, size = 'md', tone = 'ink', className }) {
  const { day, month, year } = dateParts(post.date);
  const dark = tone === 'mist';

  return (
    <article className={cn('group relative flex h-full flex-col', className)}>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-lilac">
        <Img
          src={post.image}
          alt={post.imageAlt}
          className={cn(
            'w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.05]',
            size === 'lg' ? 'aspect-[16/9]' : 'aspect-[4/3]',
          )}
        />
        <div className="absolute top-4 left-4 rounded-2xl bg-mist/90 px-3.5 py-2 text-center leading-none text-ink shadow-sm backdrop-blur-md">
          <span className="block text-xl font-medium">{day}</span>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-ink/60">
            {month} {year}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <h3 className={cn('font-medium leading-snug', size === 'lg' ? 'text-2xl' : 'text-xl', dark ? 'text-mist' : 'text-ink')}>
          <SmartLink to={ROUTES.post(post.slug)} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-700 ease-[var(--ease-premium)] group-hover:bg-[length:100%_1px]">
            <span className="absolute inset-0 z-10" aria-hidden="true" />
            {post.title}
          </SmartLink>
        </h3>
        <p className={cn('mt-3 text-[15px] leading-relaxed', size === 'lg' ? 'line-clamp-3' : 'line-clamp-2', dark ? 'text-mist/65' : 'text-ink/65')}>
          {post.excerpt}
        </p>
        <span className={cn('mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium', dark ? 'text-mist' : 'text-ink')}>
          Read more
          <Icon name="arrow-right" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
