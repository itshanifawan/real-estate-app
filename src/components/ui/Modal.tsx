"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ title, onClose, children }: ModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-key border border-gold/20 bg-surface shadow-pop sm:max-h-[90vh] sm:rounded-key"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gold/15 bg-gradient-to-r from-ink-900 to-ink-800 px-4 py-3.5 sm:px-6 sm:py-4">
          <h2 className="font-display text-[15px] font-semibold text-white sm:text-[16px]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="focus-ring rounded p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-medium text-ink-700">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-key border border-ink-900/[0.12] bg-canvas px-3 py-2.5 sm:py-2 text-[13px] text-ink-900 outline-none transition-colors focus:border-gold focus:bg-surface focus:ring-1 focus:ring-gold/30";

export const primaryButtonClass =
  "focus-ring rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-2.5 sm:py-2 text-[13px] font-semibold text-ink-900 shadow-gold hover:opacity-90 disabled:opacity-60";

// Use for FormField grids inside modal forms so paired fields (e.g. City/Price)
// stack on narrow phones and sit side-by-side from the sm breakpoint up.
export const formGridClass = "grid grid-cols-1 gap-3 sm:grid-cols-2";
