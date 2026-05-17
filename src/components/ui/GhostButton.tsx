type Variant = 'light' | 'dark';

interface GhostButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
}

const variantClass: Record<Variant, string> = {
  light: 'ghost-btn-light',
  dark: 'ghost-btn-dark',
};

export function GhostButton({
  children,
  href,
  onClick,
  variant = 'dark',
  className = '',
}: GhostButtonProps) {
  const classes = `${variantClass[variant]} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
