import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, X, Check } from 'lucide-react';

export default function LanguageSelectorModal({ isOpen, onClose }) {
  const { currentLang, changeLanguage, languages, t } = useLanguage();
  const modalRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-modal-title"
        className="notranslate w-full max-w-lg bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-brand-border dark:border-neutral-800 overflow-hidden transform transition-all flex flex-col max-h-[85vh] animate-scale-up"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-brand-border dark:border-neutral-800 flex items-center justify-between bg-[#FDF8F2] dark:bg-neutral-800/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FCEEE3] dark:bg-neutral-700 flex items-center justify-center text-zaayka-600 dark:text-zaayka-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 id="language-modal-title" className="text-base font-black text-brand-charcoal dark:text-white">
                {t('selectLanguage', 'Select Language')}
              </h2>
              <p className="text-[11px] text-brand-warmGray dark:text-neutral-400">
                14 Indian & Regional Languages
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-brand-warmGray hover:text-brand-charcoal dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Scrollable Language Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {languages.map((lang) => {
              const isSelected = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    changeLanguage(lang.code);
                    onClose();
                  }}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all group ${
                    isSelected
                      ? 'border-zaayka-500 bg-[#FCEEE3]/70 dark:bg-zaayka-950/40 shadow-sm ring-1 ring-zaayka-500'
                      : 'border-brand-border dark:border-neutral-800 hover:border-zaayka-300 dark:hover:border-neutral-700 bg-white dark:bg-neutral-800/40 hover:bg-[#FDF8F2] dark:hover:bg-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl flex-shrink-0 select-none">{lang.flag}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-sm font-bold truncate ${
                          isSelected ? 'text-zaayka-700 dark:text-zaayka-300' : 'text-brand-charcoal dark:text-white'
                        }`}>
                          {lang.name}
                        </span>
                        {lang.code === 'en' && (
                          <span className="text-[9px] uppercase font-black bg-brand-peach text-zaayka-700 px-1.5 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-brand-warmGray dark:text-neutral-400 block truncate">
                        {lang.nativeName}
                      </span>
                    </div>
                  </div>

                  {isSelected ? (
                    <div className="w-6 h-6 rounded-full bg-zaayka-600 text-white flex items-center justify-center flex-shrink-0 ml-2">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : (
                    <span className="text-[11px] font-semibold text-brand-warmGray opacity-0 group-hover:opacity-100 transition flex-shrink-0 ml-2">
                      {lang.btnLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 border-t border-brand-border dark:border-neutral-800 bg-[#FDF8F2]/60 dark:bg-neutral-800 text-center">
          <p className="text-[11px] text-brand-warmGray dark:text-neutral-400">
            Selected language applies across all recipes, ingredients, and guides.
          </p>
        </div>
      </div>
    </div>
  );
}
