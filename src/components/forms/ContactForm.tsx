import { useState, type FormEvent } from 'react';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail, isRequired } from '../../lib/validation';
import { CustomSelect } from '../ui/CustomSelect';
import { FormField, formInputClass, formInputClassLight } from '../ui/FormField';

const SUBJECT_OPTIONS = [
  { value: 'general', label: 'General enquiry' },
  { value: 'press', label: 'Press' },
  { value: 'project', label: 'New project' },
] as const;

interface ContactFormProps {
  variant?: 'light' | 'dark';
  defaultSubject?: string;
}

export function ContactForm({ variant = 'dark', defaultSubject = 'general' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const isLight = variant === 'light';
  const inputClass = isLight ? formInputClassLight : formInputClass;

  function validate() {
    const next: Record<string, string> = {};
    if (!isRequired(name)) next.name = 'Required';
    if (!isValidEmail(email)) next.email = 'Valid email required';
    if (!isRequired(message)) next.message = 'Please enter a message';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    saveSubmission('contact', {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject,
      message: message.trim(),
    });
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <p className={`font-serif text-base ${isLight ? 'text-white' : 'text-neutral-700'}`}>
        Message sent. We typically respond within two working days.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField label="Name" id="contact-name" error={errors.name} required>
        <input
          id="contact-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </FormField>
      <FormField label="Email" id="contact-email" error={errors.email} required>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </FormField>
      <FormField label="Subject" id="contact-subject">
        <CustomSelect
          id="contact-subject"
          value={subject}
          onChange={setSubject}
          options={[...SUBJECT_OPTIONS]}
          variant={isLight ? 'light' : 'dark'}
        />
      </FormField>
      <FormField label="Message" id="contact-message" error={errors.message} required>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </FormField>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className={`ghost-btn text-[10px] ${isLight ? 'ghost-btn-light' : 'ghost-btn-dark'}`}
      >
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
