"use client";

import React, { useEffect } from "react";
import { X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/utils";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  earned: boolean;
  earnedDate?: string;
  progress?: number; // 0 to 100
  requirement?: string;
}

interface AchievementModalProps {
  achievement: Achievement;
  onClose: () => void;
}

export function AchievementModal({ achievement, onClose }: AchievementModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center">
        <div
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative w-full max-w-md max-h-[88dvh] overflow-y-auto overscroll-contain touch-pan-y bg-neutral-950/95 border rounded-3xl shadow-2xl flex flex-col p-6 sm:p-7 animate-in fade-in zoom-in-95 duration-200 [scrollbar-width:thin]",
            achievement.earned
              ? "border-indigo-500/35 shadow-[0_24px_80px_rgba(99,102,241,0.2)]"
              : "border-white/10"
          )}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={cn(
              "pointer-events-none absolute -top-16 -end-16 h-40 w-40 rounded-full blur-3xl",
              achievement.earned ? "bg-indigo-500/20" : "bg-white/5"
            )}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="relative z-10 self-end rounded-xl border border-white/10 bg-white/5 p-2 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 flex flex-col items-center text-center mt-1">
            <div
              className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-xl",
                achievement.earned
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/35 shadow-indigo-500/20"
                  : "bg-neutral-800/50 text-neutral-600 border border-neutral-700/50"
              )}
            >
              <achievement.icon className={cn("w-12 h-12", achievement.earned ? "" : "opacity-50")} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{achievement.name}</h2>
            <p className="text-neutral-400 text-sm mb-6 leading-relaxed">{achievement.description}</p>

            {achievement.earned ? (
              <div className="w-full bg-indigo-500/10 border border-indigo-500/25 rounded-2xl p-4 flex flex-col items-center">
                <span className="text-xs font-mono uppercase tracking-widest text-indigo-300 mb-1">Earned On</span>
                <span className="text-sm font-medium text-white">{achievement.earnedDate}</span>
              </div>
            ) : (
              <div className="w-full bg-neutral-900/90 border border-white/10 rounded-2xl p-4 flex flex-col items-center">
                <div className="flex justify-between w-full mb-2 text-xs font-medium">
                  <span className="text-neutral-400">Progress</span>
                  <span className="text-white tabular-nums">{achievement.progress}%</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${achievement.progress || 0}%` }}
                  />
                </div>
                <span className="text-xs text-neutral-400">{achievement.requirement}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
