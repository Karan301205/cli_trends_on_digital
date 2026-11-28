import { useMemo } from 'react';
import { useFormSubmit } from '@/hooks/useFormSubmit.js';
import { Field, Honeypot } from '@/components/form/Field.jsx';
import { FormStatus } from '@/components/form/FormStatus.jsx';
import { Button } from '@/components/ui/Button.jsx';

const LABELS = {
  page: { name: 'First name', phone: 'Phone number', email: 'email address', subject: 'Subject', message: 'Type your message' },
  talk: { name: 'Your Name', phone: 'phone', email: 'email address', subject: 'subject', message: 'message' },
};

/**
 * Enquiry form posting to /api/contact.
 * variant="page" uses the Contact page labels; "talk" the "Let's talk" section labels.
 */
export function ContactForm({ variant = 'page', submitLabel = 'send message now', source, tone = 'ink' }) {
  const extra = useMemo(() => ({ source: source ?? variant }), [source, variant]);
  const { onSubmit, status, message, errors, submitting } = useFormSubmit('/api/contact', { extra });
  const labels = LABELS[variant];

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
      <Field name="name" label={labels.name} required autoComplete="name" error={errors.name} tone={tone} />
      <Field name="phone" type="tel" label={labels.phone} autoComplete="tel" error={errors.phone} tone={tone} />
      <Field name="email" type="email" label={labels.email} required autoComplete="email" error={errors.email} tone={tone} />
      <Field name="subject" label={labels.subject} error={errors.subject} tone={tone} />
      <Field name="message" label={labels.message} required multiline error={errors.message} tone={tone} className="sm:col-span-2" />
      <Honeypot />
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" variant={tone === 'mist' ? 'light' : 'primary'} disabled={submitting} icon={submitting ? 'refresh' : 'arrow-up-right'}>
          {submitting ? 'Sending…' : submitLabel}
        </Button>
        <div className="flex-1">
          <FormStatus status={status} message={message} tone={tone} />
        </div>
      </div>
    </form>
  );
}
