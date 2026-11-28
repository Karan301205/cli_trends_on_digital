import { useCallback, useState } from 'react';
import { postJson } from '@/lib/api.js';

/**
 * Shared submit logic for every form on the site (contact, newsletter, comments).
 * Reads fields from the <form> element, posts them, and exposes status for the UI.
 */
export function useFormSubmit(endpoint, { extra = {}, resetOnSuccess = true } = {}) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const onSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const body = { ...Object.fromEntries(new FormData(form).entries()), ...extra };
      setStatus('submitting');
      setErrors({});
      const result = await postJson(endpoint, body);
      setMessage(result.message);
      setErrors(result.errors);
      setStatus(result.ok ? 'success' : 'error');
      if (result.ok && resetOnSuccess) form.reset();
    },
    [endpoint, extra, resetOnSuccess],
  );

  return { onSubmit, status, message, errors, submitting: status === 'submitting' };
}
