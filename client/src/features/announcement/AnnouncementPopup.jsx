import { useEffect, useState } from 'react';
import { announcement } from '@shared/content/site.js';
import { Modal } from '@/components/ui/Modal.jsx';
import { Button } from '@/components/ui/Button.jsx';

const STORAGE_KEY = 'tod:announcement-seen';

const seen = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* storage unavailable — popup may show again, which is fine */
  }
};

/** Turns bare URLs in the announcement text into links. */
function Linkified({ text }) {
  return text.split(/(https?:\/\/\S+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all underline decoration-periwinkle underline-offset-4">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** The site-wide announcement popup (opens once per visit after a short delay). */
export function AnnouncementPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!announcement.enabled || seen()) return undefined;
    const id = setTimeout(() => setOpen(true), announcement.delayMs);
    return () => clearTimeout(id);
  }, []);

  const close = () => {
    markSeen();
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={close} label={announcement.title} className="max-w-lg">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-mist md:p-10">
        <div className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-periwinkle/45 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
        <p className="relative text-[11px] uppercase tracking-[0.25em] text-mist/55">Announcement</p>
        <h2 className="relative mt-3 text-3xl leading-tight font-medium">{announcement.title}</h2>
        <p className="relative mt-4 text-[15px] leading-relaxed text-mist/75">
          <Linkified text={announcement.text} />
        </p>
        <Button variant="light" icon="close" className="relative mt-8" onClick={close}>
          {announcement.closeLabel}
        </Button>
      </div>
    </Modal>
  );
}
