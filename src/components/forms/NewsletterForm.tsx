import { useState, type FormEvent } from 'react';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail, isRequired } from '../../lib/validation';
import { FormField, formInputClass, formInputClassLight } from '../ui/FormField';

interface NewsletterFormProps {
  variant?: 'light' | 'dark';
  onSuccess?: () => void;
}

export function NewsletterForm({ variant = 'dark', onSuccess }: NewsletterFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const isLight = variant === 'light';
  const labelClass = isLight ? 'label-caps-light' : 'label-caps';
  const inputClass = isLight ? formInputClassLight : formInputClass;

  function validate() {
    const next: Record<string, string> = {};
    if (!isRequired(firstName)) next.firstName = 'First name is required';
    if (!isRequired(lastName)) next.lastName = 'Last name is required';
    if (!isValidEmail(email)) next.email = 'Enter a valid email address';
    if (!consent) next.consent = 'You must agree to receive communications';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    saveSubmission('newsletter', {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      consent: true,
    });

    setStatus('success');
    onSuccess?.();
  }

  if (status === 'success') {
    return (
      <p className={`font-serif text-lg ${isLight ? 'text-white' : ''}`}>
        Thank you — you are subscribed to the Fractional Group newsletter.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="First Name" id="newsletter-first" error={errors.firstName} required>
          <input
            id="newsletter-first"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={inputClass}
            autoComplete="given-name"
          />
        </FormField>
        <FormField label="Last Name" id="newsletter-last" error={errors.lastName} required>
          <input
            id="newsletter-last"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={inputClass}
            autoComplete="family-name"
          />
        </FormField>
      </div>
      <FormField label="Email" id="newsletter-email" error={errors.email} required>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          autoComplete="email"
        />
      </FormField>
      <div>
        <label className={`flex items-start gap-3 ${isLight ? 'text-white/90' : 'text-neutral-700'}`}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1"
          />
          <span className={`font-sans text-[11px] leading-relaxed ${labelClass}`}>
            I agree to receive news and updates from Fractional Group. Unsubscribe anytime.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 font-sans text-xs text-red-400">{errors.consent}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className={`ghost-btn w-full sm:w-auto ${isLight ? 'ghost-btn-light' : 'ghost-btn-dark'}`}
      >
        {status === 'submitting' ? 'Signing up…' : 'Sign Up'}
      </button>
    </form>
  );
}
