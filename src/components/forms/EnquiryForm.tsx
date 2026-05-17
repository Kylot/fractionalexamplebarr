import { useState, type FormEvent } from 'react';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail, isRequired } from '../../lib/validation';
import { CustomSelect } from '../ui/CustomSelect';
import { FormField, formInputClass } from '../ui/FormField';

const PROJECT_TYPE_OPTIONS = [
  { value: 'new-build', label: 'New build' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'heritage', label: 'Heritage' },
  { value: 'commercial', label: 'Commercial' },
] as const;

interface EnquiryFormProps {
  source: 'fractional-kitchens' | 'fractional-joinery';
  title: string;
}

export function EnquiryForm({ source, title }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  function validate() {
    const next: Record<string, string> = {};
    if (!isRequired(name)) next.name = 'Required';
    if (!isValidEmail(email)) next.email = 'Valid email required';
    if (!isRequired(details)) next.details = 'Tell us about your project';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    saveSubmission('enquiry', {
      source,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      projectType,
      details: details.trim(),
    });
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <p className="font-serif text-lg text-neutral-700">
        Thank you for your {title} enquiry. A member of our team will contact you shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <FormField label="Name" id={`${source}-name`} error={errors.name} required>
        <input
          id={`${source}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={formInputClass}
        />
      </FormField>
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Email" id={`${source}-email`} error={errors.email} required>
          <input
            id={`${source}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={formInputClass}
          />
        </FormField>
        <FormField label="Phone" id={`${source}-phone`}>
          <input
            id={`${source}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={formInputClass}
          />
        </FormField>
      </div>
      <FormField label="Project Type" id={`${source}-type`}>
        <CustomSelect
          id={`${source}-type`}
          value={projectType}
          onChange={setProjectType}
          options={[...PROJECT_TYPE_OPTIONS]}
        />
      </FormField>
      <FormField label="Project Details" id={`${source}-details`} error={errors.details} required>
        <textarea
          id={`${source}-details`}
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className={formInputClass}
          placeholder="Timeline, location, scope…"
        />
      </FormField>
      <button type="submit" disabled={status === 'submitting'} className="ghost-btn-dark">
        {status === 'submitting' ? 'Sending…' : 'Request Consultation'}
      </button>
    </form>
  );
}
