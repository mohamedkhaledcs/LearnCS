"use client";

import * as React from "react";
import { cn } from "@/lib/utils/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
}: ModalProps) {
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center">
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative z-50 flex flex-col w-full max-w-lg max-h-[88dvh] overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl animate-in fade-in-90 zoom-in-95",
            className
          )}
        >
          {(title || description) && (
            <div className="shrink-0 flex flex-col space-y-1.5 p-6 pb-4 border-b border-white/10 pe-12">
              {title && <h2 className="text-lg font-semibold leading-none tracking-tight text-white">{title}</h2>}
              {description && <p className="text-sm text-muted-foreground">{description}</p>}
            </div>
          )}

          <div
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-6 [scrollbar-width:thin]"
          >
            {children}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute end-4 top-4 rounded-xl p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
            aria-label="Close"
          >
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
