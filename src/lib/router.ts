// Router siêu nhỏ dựa trên hash (#/duong-dan) – không cần thư viện ngoài.
import { useSyncExternalStore } from 'react';

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const getPath = () => window.location.hash.replace(/^#/, '') || '/';

/** Trả về đường dẫn hiện tại, ví dụ "/practice/lecture-u01-p1". */
export function usePath(): string {
  return useSyncExternalStore(subscribe, getPath, () => '/');
}

/** Tách đường dẫn thành các phần: "/a/b" → ["a", "b"]. */
export function useSegments(): string[] {
  return usePath().split('?')[0].split('/').filter(Boolean).map(decodeURIComponent);
}

export function navigate(path: string) {
  if (getPath() === path) return;
  window.location.hash = path;
  window.scrollTo({ top: 0 });
}

export const href = (path: string) => `#${path}`;
