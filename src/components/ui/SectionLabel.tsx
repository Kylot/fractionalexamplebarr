interface SectionLabelProps {
  children: string;
  light?: boolean;
  className?: string;
}

export function SectionLabel({ children, light = false, className = '' }: SectionLabelProps) {
  return (
    <p className={`${light ? 'label-caps-light' : 'label-caps'} ${className}`.trim()}>
      {children}
    </p>
  );
}
