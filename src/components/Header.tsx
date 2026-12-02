import React from 'react';

export type LearningModule = 'alphabet' | 'phonics' | 'vocabulary' | 'games';

interface HeaderProps {
  activeModule: LearningModule;
  onSelectModule: (module: LearningModule) => void;
  onOpenProgress: () => void;
}

const NAV_ITEMS: { id: LearningModule; label: string }[] = [
  { id: 'alphabet', label: 'الحروف والكتابة' },
  { id: 'phonics', label: 'معمل الصوتيات' },
  { id: 'vocabulary', label: 'القاموس المصور' },
  { id: 'games', label: 'ألعاب التعلم' },
];

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  onSelectModule,
  onOpenProgress,
}) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onSelectModule('alphabet')}
          className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 cursor-pointer"
        >
          براعم الإنجليزية
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="الأقسام التعليمية">
          {NAV_ITEMS.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectModule(item.id)}
                className={`py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'text-sky-700 border-sky-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenProgress}
            className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            تقرير التقدم
          </button>
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <nav
        className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto"
        aria-label="تنقل الجوال"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectModule(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-sky-50 text-sky-700 border border-sky-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
