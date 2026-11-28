import { useMemo } from 'react';
import { useFormSubmit } from '@/hooks/useFormSubmit.js';
import { Field, Honeypot } from '@/components/form/Field.jsx';
import { FormStatus } from '@/components/form/FormStatus.jsx';
import { Button } from '@/components/ui/Button.jsx';

/** "Leave a comment" form under blog posts; comments are held for moderation. */
export function CommentForm({ slug }) {
  const extra = useMemo(() => ({ slug }), [slug]);
  const { onSubmit, status, message, errors, submitting } = useFormSubmit('/api/comments', { extra });

  return (
    <section aria-labelledby="comment-title" className="rounded-[2rem] bg-white/50 p-6 ring-1 ring-ink/8 md:p-10">
      <h2 id="comment-title" className="text-2xl font-medium">Leave a comment</h2>
      <p className="mt-2 text-sm text-ink/60">Your email address will not be published. Required fields are marked *</p>
      <form onSubmit={onSubmit} noValidate className="relative mt-8 grid gap-4 sm:grid-cols-3">
        <Field name="comment" label="Comment" required multiline error={errors.comment} className="sm:col-span-3" />
        <Field name="name" label="Name" required autoComplete="name" error={errors.name} />
        <Field name="email" type="email" label="Email" required autoComplete="email" error={errors.email} />
        <Field name="website" type="url" label="Website" autoComplete="url" error={errors.website} />
        <Honeypot />
        <div className="flex flex-col gap-4 sm:col-span-3 sm:flex-row sm:items-center">
          <Button type="submit" disabled={submitting}>{submitting ? 'Posting…' : 'Post Comment'}</Button>
          <div className="flex-1">
            <FormStatus status={status} message={message} />
          </div>
        </div>
      </form>
    </section>
  );
}
