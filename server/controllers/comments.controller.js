import { validate, max, isBot } from '../middleware/validate.js';
import { saveSubmission } from '../services/store.js';
import { notifyOwner } from '../services/mailer.js';
import { getPost } from '../../shared/content/blog/index.js';

const URL_RE = /^https?:\/\/\S+$/i;

const schema = {
  slug: ['required', max(160)],
  comment: ['required', max(3000)],
  name: ['required', max(80)],
  email: ['required', 'email', max(120)],
  website: [(v) => (!v || URL_RE.test(v) ? null : 'Please enter a full URL (https://…).'), max(200)],
};

/** Blog comments are stored for moderation; they are not published automatically. */
export async function submitComment(req, res) {
  if (isBot(req.body)) return res.json({ ok: true, message: 'Thanks! Your comment is awaiting moderation.' });

  const { data, errors } = validate(req.body, schema);
  if (!errors.slug && !getPost(data.slug)) errors.slug = 'Unknown post.';
  if (Object.keys(errors).length) {
    return res.status(422).json({ ok: false, message: 'Please check the highlighted fields.', errors });
  }

  await saveSubmission('comments', { ...data, status: 'pending', ip: req.ip });
  await notifyOwner({
    subject: `New comment on “${getPost(data.slug).title}”`,
    replyTo: data.email,
    fields: { Post: data.slug, Name: data.name, Email: data.email, Website: data.website, Comment: data.comment },
  });

  return res.status(201).json({ ok: true, message: 'Thanks! Your comment is awaiting moderation.' });
}
