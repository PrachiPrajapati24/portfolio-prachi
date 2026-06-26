import { cn } from '../utils/cn';

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-light focus-visible:ring-accent/50',
  secondary:
    'border border-border bg-surface-card text-white hover:border-accent/50 hover:bg-surface-elevated focus-visible:ring-accent/50',
  ghost:
    'text-muted hover:text-white hover:bg-surface-card focus-visible:ring-accent/50',
};

export default function Button({
  children,
  variant = 'primary',
  href,
  className,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2',
    variants[variant],
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
