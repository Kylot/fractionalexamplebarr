import { useState, type FormEvent } from 'react';
import { PQQ_TRADES } from '../../data/footer';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail, isRequired, minLength } from '../../lib/validation';
import { CustomSelect } from '../ui/CustomSelect';
import { FormField, formInputClass } from '../ui/FormField';

const COMPANY_TYPE_OPTIONS = [
  { value: 'subcontractor', label: 'Subcontractor' },
  { value: 'supplier', label: 'Supplier' },
];

type Step = 1 | 2 | 3;

export function PqqForm() {
  const [step, setStep] = useState<Step>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyType, setCompanyType] = useState<'subcontractor' | 'supplier' | ''>('');
  const [trade, setTrade] = useState('');
  const [companyNumber, setCompanyNumber] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [insuranceExpiry, setInsuranceExpiry] = useState('');
  const [insuranceLimit, setInsuranceLimit] = useState('');
  const [healthSafety, setHealthSafety] = useState('');
  const [references, setReferences] = useState('');
  const [declared, setDeclared] = useState(false);

  function validateStep(current: Step): boolean {
    const next: Record<string, string> = {};
    if (current === 1) {
      if (!isRequired(companyName)) next.companyName = 'Required';
      if (!isRequired(contactName)) next.contactName = 'Required';
      if (!isValidEmail(email)) next.email = 'Valid email required';
      if (!isRequired(phone)) next.phone = 'Required';
      if (!companyType) next.companyType = 'Select a type';
    }
    if (current === 2) {
      if (!trade) next.trade = 'Select a trade';
      if (!isRequired(companyNumber)) next.companyNumber = 'Required';
      if (!isRequired(insuranceExpiry)) next.insuranceExpiry = 'Required';
      if (!isRequired(insuranceLimit)) next.insuranceLimit = 'Required';
    }
    if (current === 3) {
      if (!minLength(healthSafety, 20))
        next.healthSafety = 'Briefly describe your H&S policy (min. 20 characters)';
      if (!minLength(references, 20))
        next.references = 'Provide at least one client reference (min. 20 characters)';
      if (!declared) next.declared = 'You must confirm the declaration';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (validateStep(step)) setStep((s) => Math.min(3, s + 1) as Step);
  }

  function goBack() {
    setStep((s) => Math.max(1, s - 1) as Step);
    setErrors({});
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateStep(3)) return;

    setStatus('submitting');
    saveSubmission('pqq', {
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      companyType,
      trade,
      companyNumber: companyNumber.trim(),
      vatNumber: vatNumber.trim(),
      insuranceExpiry,
      insuranceLimit: insuranceLimit.trim(),
      healthSafety: healthSafety.trim(),
      references: references.trim(),
      declared: true,
    });
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div className="rounded border border-neutral-200 bg-barr-gray p-10 text-center">
        <h3 className="font-display text-2xl">Application received</h3>
        <p className="mt-4 font-serif text-lg leading-relaxed text-neutral-700">
          Thank you. Our procurement team will review your PQQ within 10 working days and
          contact you at {email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <div className="flex gap-2">
        {([1, 2, 3] as Step[]).map((n) => (
          <div
            key={n}
            className={`h-1 flex-1 ${step >= n ? 'bg-black' : 'bg-neutral-200'}`}
            aria-hidden
          />
        ))}
      </div>
      <p className="font-sans text-[10px] uppercase tracking-label text-neutral-500">
        Step {step} of 3
      </p>

      {step === 1 && (
        <div className="space-y-6">
          <FormField label="Company Name" id="pqq-company" error={errors.companyName} required>
            <input
              id="pqq-company"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={formInputClass}
            />
          </FormField>
          <FormField label="Contact Name" id="pqq-contact" error={errors.contactName} required>
            <input
              id="pqq-contact"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className={formInputClass}
            />
          </FormField>
          <div className="grid gap-6 md:grid-cols-2">
            <FormField label="Email" id="pqq-email" error={errors.email} required>
              <input
                id="pqq-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={formInputClass}
              />
            </FormField>
            <FormField label="Phone" id="pqq-phone" error={errors.phone} required>
              <input
                id="pqq-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={formInputClass}
              />
            </FormField>
          </div>
          <FormField label="Company Type" id="pqq-type" error={errors.companyType} required>
            <CustomSelect
              id="pqq-type"
              value={companyType}
              onChange={(v) => setCompanyType(v as typeof companyType)}
              options={COMPANY_TYPE_OPTIONS}
            />
          </FormField>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <FormField label="Primary Trade" id="pqq-trade" error={errors.trade} required>
            <CustomSelect
              id="pqq-trade"
              value={trade}
              onChange={setTrade}
              options={PQQ_TRADES.map((t) => ({ value: t, label: t }))}
            />
          </FormField>
          <div className="grid gap-6 md:grid-cols-2">
            <FormField
              label="Company Registration No."
              id="pqq-reg"
              error={errors.companyNumber}
              required
            >
              <input
                id="pqq-reg"
                value={companyNumber}
                onChange={(e) => setCompanyNumber(e.target.value)}
                className={formInputClass}
              />
            </FormField>
            <FormField label="VAT Number" id="pqq-vat">
              <input
                id="pqq-vat"
                value={vatNumber}
                onChange={(e) => setVatNumber(e.target.value)}
                className={formInputClass}
              />
            </FormField>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <FormField
              label="Insurance Expiry Date"
              id="pqq-ins-exp"
              error={errors.insuranceExpiry}
              required
            >
              <input
                id="pqq-ins-exp"
                type="date"
                value={insuranceExpiry}
                onChange={(e) => setInsuranceExpiry(e.target.value)}
                className={formInputClass}
              />
            </FormField>
            <FormField
              label="Public Liability Cover (£)"
              id="pqq-ins-limit"
              error={errors.insuranceLimit}
              required
            >
              <input
                id="pqq-ins-limit"
                value={insuranceLimit}
                onChange={(e) => setInsuranceLimit(e.target.value)}
                className={formInputClass}
                placeholder="e.g. 5000000"
              />
            </FormField>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <FormField
            label="Health & Safety Policy"
            id="pqq-hs"
            error={errors.healthSafety}
            required
          >
            <textarea
              id="pqq-hs"
              rows={4}
              value={healthSafety}
              onChange={(e) => setHealthSafety(e.target.value)}
              className={formInputClass}
              placeholder="Summarise your H&S arrangements and accreditations…"
            />
          </FormField>
          <FormField label="Client References" id="pqq-refs" error={errors.references} required>
            <textarea
              id="pqq-refs"
              rows={4}
              value={references}
              onChange={(e) => setReferences(e.target.value)}
              className={formInputClass}
              placeholder="Company name, project, value, contact…"
            />
          </FormField>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={declared}
              onChange={(e) => setDeclared(e.target.checked)}
              className="mt-1"
            />
            <span className="font-serif text-sm leading-relaxed text-neutral-700">
              I confirm that the information provided is accurate and I authorise Fractional
              to verify details with insurers and referees.
            </span>
          </label>
          {errors.declared && (
            <p className="font-sans text-xs text-red-600">{errors.declared}</p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-4">
        {step > 1 && (
          <button type="button" onClick={goBack} className="ghost-btn-dark">
            Back
          </button>
        )}
        {step < 3 ? (
          <button type="button" onClick={goNext} className="ghost-btn-dark">
            Continue
          </button>
        ) : (
          <button type="submit" disabled={status === 'submitting'} className="ghost-btn-dark">
            {status === 'submitting' ? 'Submitting…' : 'Submit PQQ'}
          </button>
        )}
      </div>
    </form>
  );
}
