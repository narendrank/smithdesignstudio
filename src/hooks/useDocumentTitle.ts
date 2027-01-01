import { useEffect } from 'react';

export function useDocumentTitle(title: string, description?: string): void {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content') ?? '';
    document.title = `${title} | Smith Design Studio`;
    if (description) meta?.setAttribute('content', description);
    return () => {
      document.title = previousTitle;
      if (description) meta?.setAttribute('content', previousDescription);
    };
  }, [title, description]);
}
