// Bộ thành phần giao diện dùng chung (nút, thẻ, nhãn, thanh tiến độ...).
import type { ComponentProps, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

// ---------- Button ----------
type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger' | 'success';
type BtnSize = 'sm' | 'md' | 'lg' | 'icon';

const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-all select-none disabled:opacity-50 disabled:pointer-events-none active:translate-y-px [&_svg]:shrink-0';
const btnVariants: Record<BtnVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-strong',
  secondary: 'border bg-card text-foreground hover:bg-muted',
  ghost: 'text-muted-foreground hover:text-foreground hover:bg-muted',
  soft: 'bg-primary-soft text-primary hover:brightness-95',
  danger: 'bg-danger-soft text-danger hover:brightness-95',
  success: 'bg-success text-white hover:brightness-110',
};
const btnSizes: Record<BtnSize, string> = {
  sm: 'h-10 px-3 text-[13px] sm:h-8 [&_svg]:size-3.5',
  md: 'h-11 px-4 text-sm sm:h-10 [&_svg]:size-4',
  lg: 'h-12 px-6 text-[15px] [&_svg]:size-5',
  icon: 'size-9 [&_svg]:size-4',
};

interface BtnProps {
  variant?: BtnVariant;
  size?: BtnSize;
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: ComponentProps<'button'> & BtnProps) {
  return <button type="button" className={cn(btnBase, btnVariants[variant], btnSizes[size], className)} {...props} />;
}

export function LinkButton({ variant = 'primary', size = 'md', className, ...props }: ComponentProps<'a'> & BtnProps) {
  return <a className={cn(btnBase, btnVariants[variant], btnSizes[size], className)} {...props} />;
}

// ---------- Card ----------
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('rounded-lg border bg-card text-card-foreground', className)} {...props} />;
}

export function SectionTitle({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('mb-3 flex items-end justify-between gap-3', className)}>
      <h2 className="text-[15px] font-bold tracking-tight">{children}</h2>
      {action}
    </div>
  );
}

// ---------- Page header ----------
export function PageHeader({
  eyebrow,
  title,
  desc,
  actions,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  desc?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <div className="mb-1 text-[13px] text-muted-foreground">{eyebrow}</div>}
        <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-[28px]">{title}</h1>
        {desc && <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-[15px]">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

// ---------- Badge ----------
type Tone = 'neutral' | 'primary' | 'success' | 'danger' | 'warning' | 'accent';
const toneClass: Record<Tone, string> = {
  neutral: 'bg-muted text-muted-foreground',
  primary: 'bg-primary-soft text-primary',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  warning: 'bg-warning-soft text-warning',
  accent: 'bg-accent-soft text-accent-foreground',
};

export function Badge({ tone = 'neutral', className, ...props }: ComponentProps<'span'> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-semibold whitespace-nowrap [&_svg]:size-3',
        toneClass[tone],
        className,
      )}
      {...props}
    />
  );
}

// ---------- Progress ----------
const barTone: Record<Tone, string> = {
  neutral: 'bg-muted-foreground',
  primary: 'bg-primary',
  success: 'bg-success',
  danger: 'bg-danger',
  warning: 'bg-warning',
  accent: 'bg-accent',
};

export function ProgressBar({ value, tone = 'primary', className }: { value: number; tone?: Tone; className?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className={cn('h-1 w-full overflow-hidden bg-muted', className)} role="progressbar" aria-valuenow={Math.round(pct)}>
      <div className={cn('h-full transition-[width] duration-500', barTone[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, size = 56, stroke = 6, children, tone = 'primary' }: { value: number; size?: number; stroke?: number; children?: ReactNode; tone?: Tone }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  const color = { primary: 'var(--primary)', success: 'var(--success)', danger: 'var(--danger)', warning: 'var(--warning)', accent: 'var(--accent)', neutral: 'var(--muted-foreground)' }[tone];
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          style={{ transition: 'stroke-dashoffset .6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xs font-bold">{children}</div>
    </div>
  );
}

// ---------- Stat ----------
export function Stat({ label, value, hint }: { icon?: LucideIcon; label: string; value: ReactNode; hint?: ReactNode; tone?: Tone }) {
  return (
    <div className="min-w-0 border-t-2 border-foreground/80 pt-2.5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-2xl leading-tight font-bold tabular-nums">{value}</div>
      {hint && <div className="truncate text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

// ---------- Empty ----------
export function EmptyState({ icon: Icon, title, desc, action }: { icon: LucideIcon; title: string; desc?: string; action?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-3 text-muted-foreground [&_svg]:size-7">
        <Icon />
      </div>
      <h3 className="font-bold">{title}</h3>
      {desc && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}

// ---------- Segmented control ----------
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (v: NoInfer<T>) => void;
  options: { value: NoInfer<T>; label: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn('inline-flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1 scrollbar-thin', className)} role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors [&_svg]:size-3.5',
            value === o.value ? 'bg-card text-foreground ring-1 ring-border' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className="rounded border border-b-2 bg-card px-1.5 py-px font-sans text-[11px] font-semibold text-muted-foreground">{children}</kbd>
);

export const gradeTone = (score10: number): Tone => (score10 >= 8 ? 'success' : score10 >= 5 ? 'warning' : 'danger');

export const formatDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

export const formatDate = (t: number) =>
  new Date(t).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
