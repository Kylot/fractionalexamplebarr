import { useEffect, useId, useRef, useState } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  variant?: 'light' | 'dark';
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select…',
  variant = 'dark',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const isLight = variant === 'light';

  const selected = options.find((o) => o.value === value);
  const displayLabel = selected?.label ?? placeholder;
  const isPlaceholder = !selected;

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  function selectOption(optionValue: string) {
    onChange(optionValue);
    setOpen(false);
  }

  const triggerBorder = isLight
    ? open
      ? 'border-b-white'
      : 'border-b-white/40'
    : open
      ? 'border-b-black'
      : 'border-b-neutral-300';

  const triggerText = isLight
    ? isPlaceholder
      ? 'text-white/50'
      : 'text-white'
    : isPlaceholder
      ? 'text-neutral-400'
      : 'text-black';

  const chevronClass = isLight ? 'text-white/70' : 'text-neutral-500';

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-4 border-0 border-b bg-transparent py-3 text-left font-serif text-base outline-none transition-colors ${triggerBorder} ${triggerText}`}
      >
        <span className="truncate">{displayLabel}</span>
        <Chevron open={open} className={chevronClass} />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto border border-neutral-200 bg-white py-1 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectOption(option.value)}
                  className={`w-full px-4 py-3 text-left font-serif text-sm transition-colors ${
                    isSelected
                      ? 'bg-neutral-100 text-black'
                      : 'text-neutral-700 hover:bg-[#F9F9F9] hover:text-black'
                  }`}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chevron({ open, className }: { open: boolean; className: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''} ${className}`}
      aria-hidden
    >
      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
