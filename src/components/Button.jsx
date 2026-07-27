const VARIANT_CLASSES = {
  primary: 'bg-ink text-bone hover:bg-clay-deep disabled:opacity-40 disabled:cursor-not-allowed',
  ghost: 'bg-transparent border border-line text-ink hover:border-ink flex-1',
  icon: 'bg-transparent border border-line text-ink hover:border-ink',
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  fullWidth = false,
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full text-[13px] font-semibold tracking-wide px-5 py-[11px] transition-colors ${
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
      } ${fullWidth ? 'w-full' : ''}`}
      {...rest}
    >
      {children}
    </button>
  );
}
