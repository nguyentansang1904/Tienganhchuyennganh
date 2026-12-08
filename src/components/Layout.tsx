// Khung trang: thanh ngang trên cùng (máy tính) và thanh 6 mục dưới đáy (điện thoại).
import type { ReactNode } from 'react';
import { BookOpen, ClipboardCheck, Ellipsis, GraduationCap, NotebookPen, Route, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { href, usePath } from '../lib/router';
import { mistakeIds, useProgress } from '../lib/store';

const NAV: { path: string; label: string; icon: LucideIcon; also?: RegExp }[] = [
  // Trang chủ đề và trang đọc bài nằm trong mục "Lộ trình"
  { path: '/', label: 'Lộ trình', icon: Route, also: /^\/(lessons|read)\b/ },
  { path: '/de-cuong', label: 'Đề cương', icon: GraduationCap },
  { path: '/review', label: 'Học thuộc', icon: BookOpen },
  { path: '/exam', label: 'Thi thử', icon: ClipboardCheck },
  { path: '/mistakes', label: 'Lỗi sai', icon: NotebookPen },
  { path: '/more', label: 'Thêm', icon: Ellipsis, also: /^\/(vocab|practice|oral|bank|progress|history|settings)\b/ },
];

const isActive = (current: string, { path, also }: (typeof NAV)[number]) =>
  also?.test(current) || current === path || (path !== '/' && current.startsWith(path + '/'));

export default function Layout({ children }: { children: ReactNode }) {
  const path = usePath();
  const mistakes = mistakeIds(useProgress()).length;

  return (
    <div className="min-h-dvh overflow-x-clip">
      <header className="sticky top-0 z-40 border-b bg-background pt-[env(safe-area-inset-top)] print:hidden">
        <div className="mx-auto flex h-14 max-w-5xl items-stretch justify-between px-4 sm:px-6">
          <a href={href('/')} className="flex items-center gap-2 font-bold tracking-tight">
            <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
              <rect width="32" height="32" rx="4" fill="var(--primary)" />
              <path d="M5 22c2-9 8-14 14-12s9 8 8 12M10 23c1-5 4-8 8-7s5 4 4 7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            GeoEnglish
          </a>
          <nav className="hidden items-stretch gap-6 md:flex" aria-label="Điều hướng chính">
            {NAV.map((item) => {
              const active = isActive(path, item);
              return (
                <a
                  key={item.path}
                  href={href(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-1.5 border-b-2 text-sm font-semibold',
                    active ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                  {item.path === '/mistakes' && mistakes > 0 && <span className="text-danger tabular-nums">{mistakes}</span>}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 sm:px-6 md:pt-9 md:pb-16 print:pb-0">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden print:hidden" aria-label="Điều hướng chính">
        {NAV.map((item) => {
          const active = isActive(path, item);
          return (
            <a
              key={item.path}
              href={href(item.path)}
              aria-current={active ? 'page' : undefined}
              className={cn('relative flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold', active ? 'text-primary' : 'text-muted-foreground')}
            >
              {active && <span className="absolute inset-x-4 top-0 h-0.5 bg-primary" />}
              <item.icon className="size-5" aria-hidden />
              {item.label}
              {item.path === '/mistakes' && mistakes > 0 && (
                <span className="absolute top-1.5 left-1/2 ml-2 text-[10px] font-bold text-danger tabular-nums">{mistakes}</span>
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
