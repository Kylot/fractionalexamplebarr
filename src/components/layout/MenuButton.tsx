interface MenuButtonProps {
  onClick: () => void;
  light?: boolean;
  className?: string;
}

export function MenuButton({ onClick, light = true, className = '' }: MenuButtonProps) {
  const barColor = light ? 'bg-white' : 'bg-black';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open menu"
      className={`group flex flex-col gap-[5px] p-2 ${className}`.trim()}
    >
      <span className={`h-px w-6 transition-opacity group-hover:opacity-70 ${barColor}`} />
      <span className={`h-px w-4 transition-opacity group-hover:opacity-70 ${barColor}`} />
    </button>
  );
}
