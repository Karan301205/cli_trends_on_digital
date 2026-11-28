import { cn } from '@/lib/cn.js';
import { formatLongDate } from '@/lib/format.js';
import { Icon } from '@/components/ui/Icon.jsx';

export function PostMeta({ post, className }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink/60', className)}>
      <li className="flex items-center gap-1.5">
        <Icon name="user" size={15} />
        {post.author}
      </li>
      <li className="flex items-center gap-1.5">
        <Icon name="comment" size={15} />
        {post.comments} comments
      </li>
      <li className="flex items-center gap-1.5">
        <Icon name="calendar" size={15} />
        <time dateTime={post.date}>{formatLongDate(post.date)}</time>
      </li>
    </ul>
  );
}
