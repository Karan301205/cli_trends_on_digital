import { validate, max, isBot } from '../middleware/validate.js';
import { saveSubmission, hasEntry } from '../services/store.js';
import { notifyOwner } from '../services/mailer.js';

export async function subscribeNewsletter(req, res) {
  if (isBot(req.body)) return res.json({ ok: true, message: 'Thanks for subscribing!' });

  const { data, errors } = validate(req.body, { email: ['required', 'email', max(120)] });
  if (errors.email) return res.status(422).json({ ok: false, message: errors.email, errors });

  const email = data.email.toLowerCase();
  const exists = await hasEntry('newsletter', (entry) => entry.email === email);
  if (!exists) {
    await saveSubmission('newsletter', { email });
    await notifyOwner({ subject: 'New newsletter subscriber', fields: { Email: email } });
  }

  return res.status(exists ? 200 : 201).json({
    ok: true,
    message: exists ? 'You are already subscribed — thank you!' : 'Thanks for subscribing!',
  });
}
