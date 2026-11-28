import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn.js';

/** Lazy image that fades in once decoded. Use `priority` for above-the-fold images. */
export function Img({ src, alt = '', priority = false, className, ...rest }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable="false"
      onLoad={() => setLoaded(true)}
      className={cn('transition-opacity duration-700 ease-[var(--ease-soft)]', loaded ? 'opacity-100' : 'opacity-0', className)}
      {...rest}
    />
  );
}
