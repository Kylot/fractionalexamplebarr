import { useState, type FormEvent } from 'react';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail, isRequired } from '../../lib/validation';
import { FormField, formInputClass } from '../ui/FormField';

interface CareerApplicationFormProps {
  roleId: string;
  roleTitle: string;
}

export function CareerApplicationForm({ roleId, roleTitle }: CareerApplicationFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  function validate() {
    const next: Record<string, string> = {};
    if (!isRequired(name)) next.name = 'Required';
    if (!isValidEmail(email)) next.email = 'Valid email required';
    if (!isRequired(phone)) next.phone = 'Required';
    if (!cvFileName) next.cv = 'Please attach your CV';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    saveSubmission('career', {
      roleId,
      roleTitle,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message.trim(),
      cvFileName,
    });
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <p className="font-serif text-lg text-neutral-700">
        Application submitted for {roleTitle}. We will be in touch if your profile matches
        our requirements.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6 border-t border-neutral-200 pt-8" noValidate>
      <p className="label-caps">Apply for this role</p>
      <FormField label="Full Name" id={`apply-name-${roleId}`} error={errors.name} required>
        <input
          id={`apply-name-${roleId}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={formInputClass}
        />
      </FormField>
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Email" id={`apply-email-${roleId}`} error={errors.email} required>
          <input
            id={`apply-email-${roleId}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={formInputClass}
          />
        </FormField>
        <FormField label="Phone" id={`apply-phone-${roleId}`} error={errors.phone} required>
          <input
            id={`apply-phone-${roleId}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={formInputClass}
          />
        </FormField>
      </div>
      <FormField label="Cover Message" id={`apply-msg-${roleId}`}>
        <textarea
          id={`apply-msg-${roleId}`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={formInputClass}
        />
      </FormField>
      <FormField label="CV (PDF)" id={`apply-cv-${roleId}`} error={errors.cv} required>
        <input
          id={`apply-cv-${roleId}`}
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => setCvFileName(e.target.files?.[0]?.name ?? '')}
          className="font-sans text-sm"
        />
      </FormField>
      <button type="submit" disabled={status === 'submitting'} className="ghost-btn-dark">
        {status === 'submitting' ? 'Sending…' : 'Submit Application'}
      </button>
    </form>
  );
}
