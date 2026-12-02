import { FormEvent, useRef, useState } from 'react';
import { profile } from '../data/site';
import { Reveal } from './Reveal';

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (fields.subject.trim().length < 3) errors.subject = 'Add a short subject.';
  if (fields.message.trim().length < 12) {
    errors.message = 'Please write a message of at least a few words.';
  }
  return errors;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const openedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError('');

    if (honeypot.current?.value) {
      setStatus('error');
      setFormError('This message could not be sent.');
      return;
    }

    if (Date.now() - openedAt.current < 1200) {
      setStatus('error');
      setFormError('Please take a moment to review the form, then send again.');
      return;
    }

    const nextErrors = validate(fields);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      return;
    }

    setStatus('sending');
    const subject = fields.subject.trim();
    const body = `${fields.message.trim()}\n\n—\n${fields.name.trim()}\n${fields.email.trim()}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      window.location.href = href;
      setStatus('success');
      setFields(EMPTY);
    } catch {
      setStatus('error');
      setFormError(`The email app did not open. Write directly to ${profile.email}.`);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-layout">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something exceptional together.</h2>
          <p className="prose">
            Have an idea, a project, or an opportunity in mind? I&apos;d love to hear about it.
          </p>
          <p className="prose">
            Whether you&apos;re looking to build a new digital product, improve an existing website,
            or collaborate on something exciting, let&apos;s connect and turn your vision into reality.
          </p>
          <ul className="contact-links">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
            </li>
            <li>
              <span>Location</span>
              <p>{profile.location}</p>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="hp-field" aria-hidden>
              <label htmlFor="company">Company</label>
              <input id="company" ref={honeypot} name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <Field
              id="name"
              label="Name"
              value={fields.name}
              error={errors.name}
              autoComplete="name"
              onChange={(value) => update('name', value)}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              value={fields.email}
              error={errors.email}
              autoComplete="email"
              onChange={(value) => update('email', value)}
            />
            <Field
              id="subject"
              label="Subject"
              value={fields.subject}
              error={errors.subject}
              onChange={(value) => update('subject', value)}
            />
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                value={fields.message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onChange={(event) => update('message', event.target.value)}
              />
              {errors.message ? (
                <p id="message-error" className="field-error">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Opening email…' : 'Send Message'}
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {status === 'success' ? (
                <p>
                  Your email app should open with this message ready to send. If it does not, write
                  to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              ) : null}
              {formError ? <p className="field-error">{formError}</p> : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = 'text',
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
