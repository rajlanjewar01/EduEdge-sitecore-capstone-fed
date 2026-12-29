import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'eduedge:bookmarks';

const readBookmarks = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
};

const subscribe = (onChange: () => void): (() => void) => {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
};

type Bookmarks = { bookmarks: string[]; toggleBookmark: (id: string) => void };

export const useBookmarks = (): Bookmarks => {
  const bookmarks: string[] = JSON.parse(
    useSyncExternalStore(subscribe, readBookmarks, () => '[]')
  );

  const toggleBookmark = (id: string) => {
    const next = bookmarks.includes(id)
      ? bookmarks.filter((bookmark) => bookmark !== id)
      : [...bookmarks, id];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('storage'));
  };

  return { bookmarks, toggleBookmark };
};
