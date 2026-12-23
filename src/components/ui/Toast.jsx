import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-full border border-ink/15 bg-ink px-5 py-3 text-sm font-medium text-chalk shadow-2xl animate-fade-slide lg:bottom-6"
    >
      {isSuccess ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-track" />
      ) : (
        <Info className="h-5 w-5 shrink-0 text-chalk/80" />
      )}
      <p className="flex-1 leading-snug">{toast.message}</p>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="rounded-full p-1 text-chalk/60 transition hover:bg-chalk/10 hover:text-chalk"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
