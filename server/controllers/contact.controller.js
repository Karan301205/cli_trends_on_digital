import { validate, max, isBot } from '../middleware/validate.js';
import { saveSubmission } from '../services/store.js';
import { notifyOwner } from '../services/mailer.js';

const schema = {
  name: ['required', max(80)],
  email: ['required', 'email', max(120)],
  phone: ['phone', max(20)],
  subject: [max(150)],
  message: ['required', max(2000)],
  source: [max(40)],
};

export async function submitContact(req, res) {
  if (isBot(req.body)) return res.json({ ok: true, message: 'Thank you! Your message has been sent.' });

  const { data, errors } = validate(req.body, schema);
  if (Object.keys(errors).length) {
    return res.status(422).json({ ok: false, message: 'Please check the highlighted fields.', errors });
  }

  await saveSubmission('contact', { ...data, ip: req.ip });
  await notifyOwner({
    subject: `New enquiry from ${data.name}${data.subject ? ` — ${data.subject}` : ''}`,
    replyTo: data.email,
    fields: { Name: data.name, Email: data.email, Phone: data.phone, Subject: data.subject, Message: data.message, Form: data.source },
  });

  return res.status(201).json({ ok: true, message: 'Thank you! Your message has been sent. We will get back to you shortly.' });
}
