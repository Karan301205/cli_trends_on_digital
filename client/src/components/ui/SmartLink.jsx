import { Link } from 'react-router';
import { prefetchRoute } from '@/app/prefetch.js';

const isExternal = (to) => /^(https?:|mailto:|tel:)/.test(to);

/**
 * One link component for the whole site: router links for internal paths
 * (prefetching the page on hover), plain anchors for external/mail/phone links.
 */
export function SmartLink({ to = '#', children, onMouseEnter, onFocus, ...rest }) {
  if (isExternal(to) || to.startsWith('#')) {
    const external = to.startsWith('http');
    return (
      <a href={to} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  const warm = () => prefetchRoute(to);
  return (
    <Link
      to={to}
      onMouseEnter={(e) => {
        warm();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
