import { cn } from '@/lib/cn.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';

// Post bodies are trusted, pre-cleaned site content (see shared/content/blog/posts):
// only <strong>, <em>, <a>, <code> and <br> survive in the HTML strings.
const Html = ({ as: Tag = 'p', html, className }) => <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;

const isRenderableImage = (src = '') => src.startsWith('/') || src.startsWith('http');

function Block({ block }) {
  switch (block.type) {
    case 'h2':
    case 'h3':
    case 'h4':
      return <Html as={block.type} html={block.html} />;
    case 'p':
      return <Html html={block.html} />;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <Html as="li" key={i} html={item} />
          ))}
        </List>
      );
    }
    case 'quote':
      return (
        <blockquote className="relative rounded-3xl bg-lilac/50 px-8 py-8 text-lg leading-relaxed text-ink md:px-12">
          <Icon name="quote" size={28} className="mb-3 text-ink/40" />
          {block.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </blockquote>
      );
    case 'callout':
      return (
        <aside
          className={cn(
            'rounded-3xl px-7 py-6 ring-1 ring-inset md:px-9 md:py-8',
            block.variant === 'takeaways' ? 'bg-ink text-mist/85 ring-ink [&_strong]:text-mist [&_li::before]:bg-periwinkle' : 'bg-white/70 ring-ink/10',
          )}
        >
          <div className="space-y-4">
            {block.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        </aside>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-3xl ring-1 ring-ink/10">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead className="bg-ink text-mist">
              <tr>
                {block.head.map((cell, i) => (
                  <Html as="th" key={i} html={cell} className="px-5 py-4 font-medium" />
                ))}
              </tr>
            </thead>
            <tbody className="bg-white/50">
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-ink/8">
                  {row.map((cell, c) => (
                    <Html as="td" key={c} html={cell} className="px-5 py-4 align-top" />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'img':
      return isRenderableImage(block.src) ? (
        <figure className="overflow-hidden rounded-3xl bg-lilac/60">
          <Img src={block.src} alt={block.alt} className="w-full object-cover" />
        </figure>
      ) : null;
    case 'hr':
      return <hr className="border-ink/10" />;
    default:
      return null;
  }
}

/** Renders a post body (array of content blocks) with the site's typography. */
export function PostContent({ blocks }) {
  // Consecutive images sit side by side, like the original layout.
  const groups = [];
  blocks.forEach((block) => {
    const last = groups[groups.length - 1];
    if (block.type === 'img' && isRenderableImage(block.src) && last?.type === 'gallery') last.items.push(block);
    else if (block.type === 'img' && isRenderableImage(block.src)) groups.push({ type: 'gallery', items: [block] });
    else groups.push(block);
  });

  return (
    <div className="prose-tod">
      {groups.map((group, i) =>
        group.type === 'gallery' ? (
          <div key={i} className={cn('grid gap-4', group.items.length > 1 && 'sm:grid-cols-2')}>
            {group.items.map((img, j) => (
              <Block key={j} block={img} />
            ))}
          </div>
        ) : (
          <Block key={i} block={group} />
        ),
      )}
    </div>
  );
}
