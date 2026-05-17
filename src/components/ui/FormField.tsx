import type { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}

export const formInputClass =
  'w-full appearance-none rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 py-3 font-serif text-base outline-none transition-colors placeholder:text-neutral-400 focus:border-b-black focus:ring-0';

export const formInputClassLight =
  'w-full appearance-none rounded-none border-0 border-b border-white/40 bg-transparent px-0 py-3 font-serif text-base text-white outline-none transition-colors placeholder:text-white/50 focus:border-b-white focus:ring-0';

export function FormField({ label, id, error, children, required }: FormFieldProps) {
  return (
    <div className="block">
      <label htmlFor={id} className="label-caps mb-2 block">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1 font-sans text-xs text-red-600">{error}</p>}
    </div>
  );
}
