import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn.js';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { useEscape } from '@/hooks/useEscape.js';
import { Icon } from './Icon.jsx';

/** Accessible dialog with a soft fade/scale entrance. */
export function Modal({ open, onClose, label, children, className, closeLabel = 'Close' }) {
  const closeRef = useRef(null);
  useLockBodyScroll(open);
  useEscape(open, onClose);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-[100] grid place-items-center p-4">
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 animate-fade-in cursor-default bg-ink/55 backdrop-blur-sm"
      />
      <div className={cn('relative w-full animate-pop-in', className)}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute -top-3 -right-3 z-10 grid size-10 place-items-center rounded-full bg-mist text-ink shadow-lg transition-transform duration-300 hover:rotate-90"
        >
          <Icon name="close" size={18} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
