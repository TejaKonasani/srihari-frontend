'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Palette, Check, RotateCcw } from 'lucide-react';
import { THEME_OPTIONS } from '@/lib/themes';
import { useTheme } from './ThemeProvider';

interface ChangeUIButtonProps {
  compact?: boolean;
}

export function ChangeUIButton({ compact = false }: ChangeUIButtonProps) {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activeOption = THEME_OPTIONS.find((t) => t.id === theme);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Change UI theme"
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-botanical-border bg-white/85 text-dark-text hover:border-primary hover:bg-sage/50 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
          compact ? 'w-10 h-10 p-0' : 'px-3.5 py-2 text-[13.5px] font-semibold'
        }`}
      >
        <Palette className="w-4 h-4 text-primary shrink-0" />
        {!compact && <span>Change UI</span>}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select UI Theme"
          className="absolute right-0 mt-2 w-[290px] sm:w-[310px] max-w-[calc(100vw-2rem)] rounded-[18px] border border-botanical-border bg-white shadow-card-hover p-2 z-50 animate-fade-in"
        >
          <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-botanical-border/70 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Select UI Theme
            </span>
            {theme !== 'default' && (
              <button
                type="button"
                onClick={() => {
                  setTheme('default');
                  setOpen(false);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-1">
            {THEME_OPTIONS.map((option) => {
              const isSelected = theme === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setTheme(option.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-sage/75 border border-primary/40'
                      : 'hover:bg-cream border border-transparent'
                  }`}
                >
                  <div className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                    {option.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full border border-white shadow-sm"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-semibold text-dark-text leading-tight truncate">
                      {option.name}
                    </div>
                    <div className="text-[11.5px] text-muted leading-snug truncate mt-0.5">
                      {option.description}
                    </div>
                  </div>

                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeOption && (
            <div className="mt-1.5 pt-1.5 border-t border-botanical-border/70 px-2.5 pb-1 text-[11px] text-muted">
              Active: <span className="font-semibold text-primary">{activeOption.name}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
