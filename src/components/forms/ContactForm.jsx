import { useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, RotateCcw, Send } from 'lucide-react';
import { CONTACT_SUBJECTS } from '../../constants/content.js';
import { cn } from '../../utils/cn.js';
import Button from '../ui/Button.jsx';

const INITIAL_VALUES = { name: '', email: '', phone: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  // Phone and subject are optional: only validate the phone format when one is given.
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number, or leave this blank.';
  }
  if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

const FIELD_LABEL = 'mb-2 block text-sm font-bold tracking-wide text-forest-900';
const FIELD_INPUT =
  'w-full rounded-2xl border border-sand-300 bg-white px-4 py-3.5 text-forest-950 placeholder:text-body/50 transition-shadow focus:border-forest-500 focus:ring-2 focus:ring-sage-200 focus:outline-none';
const ERROR_TEXT = 'mt-2 flex items-center gap-1.5 text-sm font-semibold text-red-700';

/**
 * Contact / appointment enquiry form with inline validation.
 * This concept site has no backend or email integration configured,
 * so a valid submission is acknowledged honestly, nothing is sent.
 */
export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const set = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setAttempted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const reset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setAttempted(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div role="status" className="rounded-panel border border-sage-300 bg-sage-50 p-8 text-center sm:p-12">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-14 w-14 text-forest-600" strokeWidth={1.4} />
        <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.025em] text-forest-950">Thank you, {values.name.trim().split(' ')[0]}.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed">
          Your details passed validation, but please note: this concept website has no booking system or email
          integration configured yet, so <strong>no message was sent</strong>. To reserve a treatment today, please
          call us instead.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="tel:+15550102030" variant="primary">
            Call +1 (555) 010-2030
          </Button>
          <Button onClick={reset} variant="outline">
            <RotateCcw aria-hidden="true" className="h-4 w-4" /> Send another message
          </Button>
        </div>
      </div>
    );
  }

  const fieldError = (id) =>
    errors[id] ? (
      <p id={`${id}-error`} className={ERROR_TEXT} role="alert">
        <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" /> {errors[id]}
      </p>
    ) : null;

  const ariaProps = (id) => ({
    'aria-invalid': attempted && Boolean(errors[id]) ? true : undefined,
    'aria-describedby': attempted && errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby="form-status">
      <p id="form-status" role="status" aria-live="polite" className="sr-only">
        {attempted && Object.keys(errors).length > 0
          ? `Please correct ${Object.keys(errors).length} field${Object.keys(errors).length === 1 ? '' : 's'} and try again.`
          : ''}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={FIELD_LABEL}>Full name *</label>
          <input
            id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Jordan Ellis"
            value={values.name} onChange={set('name')} className={FIELD_INPUT} {...ariaProps('name')}
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="email" className={FIELD_LABEL}>Email address *</label>
          <input
            id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
            value={values.email} onChange={set('email')} className={FIELD_INPUT} {...ariaProps('email')}
          />
          {fieldError('email')}
        </div>
        <div>
          <label htmlFor="phone" className={FIELD_LABEL}>
            Phone number <span className="font-semibold text-body/60">(optional)</span>
          </label>
          <input
            id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000"
            value={values.phone} onChange={set('phone')} className={FIELD_INPUT} {...ariaProps('phone')}
          />
          {fieldError('phone')}
        </div>
        <div>
          <label htmlFor="subject" className={FIELD_LABEL}>
            Subject <span className="font-semibold text-body/60">(optional)</span>
          </label>
          <div className="relative">
            <select
              id="subject" name="subject" value={values.subject} onChange={set('subject')}
              className={cn(FIELD_INPUT, 'appearance-none pr-11', !values.subject && 'text-body/60')} {...ariaProps('subject')}
            >
              <option value="" disabled>Select a subject (optional)</option>
              {CONTACT_SUBJECTS.map((subject) => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 h-4.5 w-4.5 -translate-y-1/2 text-forest-700"
            />
          </div>
          {fieldError('subject')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={FIELD_LABEL}>Your message *</label>
          <textarea
            id="message" name="message" rows={6} placeholder="Tell us about the treatment you are dreaming of, a preferred date, or anything else we should know…"
            value={values.message} onChange={set('message')} className={cn(FIELD_INPUT, 'resize-y')} {...ariaProps('message')}
          />
          {fieldError('message')}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg" className="shrink-0 whitespace-nowrap">
          <Send aria-hidden="true" className="h-4 w-4 shrink-0" /> Send message
        </Button>
        <p className="text-sm">
          Demo form, messages are validated in your browser only and are not transmitted.
        </p>
      </div>
    </form>
  );
}
