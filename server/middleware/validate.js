const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s()-]{6,19}$/;

const rules = {
  required: (v) => (v ? null : 'This field is required.'),
  email: (v) => (!v || EMAIL.test(v) ? null : 'Please enter a valid email address.'),
  phone: (v) => (!v || PHONE.test(v) ? null : 'Please enter a valid phone number.'),
  max: (n) => (v) => (!v || v.length <= n ? null : `Please keep this under ${n} characters.`),
};

/**
 * Validates and trims a request body against a schema such as
 * `{ name: ['required', rules.max(80)], email: ['required', 'email'] }`.
 * Unknown fields are dropped. Returns `{ data, errors }`.
 */
export function validate(body, schema) {
  const data = {};
  const errors = {};

  for (const [field, checks] of Object.entries(schema)) {
    const raw = body?.[field];
    const value = typeof raw === 'string' ? raw.trim() : '';
    data[field] = value;

    for (const check of checks) {
      const fn = typeof check === 'string' ? rules[check] : check;
      const message = fn(value);
      if (message) {
        errors[field] = message;
        break;
      }
    }
  }

  return { data, errors };
}

export const max = rules.max;

/** Bots fill hidden fields; humans never see them. */
export const isBot = (body) => typeof body?.nickname === 'string' && body.nickname.trim() !== '';
