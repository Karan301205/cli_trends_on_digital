import { Modal } from '@/components/ui/Modal.jsx';

/** YouTube player in a dialog. The iframe only loads when opened (keeps pages light). */
export function VideoLightbox({ open, onClose, youtubeId, title = 'Video' }) {
  return (
    <Modal open={open} onClose={onClose} label={title} className="max-w-5xl">
      <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-ink-deep shadow-2xl">
        {open && (
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        )}
      </div>
    </Modal>
  );
}
