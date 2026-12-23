import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { classNames } from '../../utils/formatters';

export default function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(11, 19, 43, 0.72)' }}
        onClick={onClose}
      />
      <div
        className={classNames(
          'relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-2xl animate-fade-slide sm:rounded-3xl',
          maxWidth
        )}
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#CBD5E1]" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
          <div>
            <h3 id="modal-title" className="font-display text-lg font-bold text-[#0B132B] sm:text-xl">
              {title}
            </h3>
            {subtitle && <p className="mt-0.5 text-xs text-[#64748B] sm:text-sm">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0B132B] transition hover:bg-[#0B132B] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto bg-white px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
          {children}
        </div>
      </div>
    </div>
  );
}
