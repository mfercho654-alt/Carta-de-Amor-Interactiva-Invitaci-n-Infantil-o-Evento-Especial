import {Heart, PartyPopper, Sparkles} from 'lucide-react';
import type {UITranslations} from '../i18n/translations';
import type {CreationTheme} from '../types/letter';

interface ThemeSwitcherProps {
  activeTheme: CreationTheme;
  onSelectTheme: (theme: CreationTheme) => void;
  t: UITranslations;
}

export function ThemeSwitcher({
  activeTheme,
  onSelectTheme,
  t,
}: ThemeSwitcherProps) {
  const options: {
    id: CreationTheme;
    label: string;
    icon: typeof Heart;
  }[] = [
    {id: 'love', label: t.themes.love, icon: Heart},
    {id: 'kids', label: t.themes.kids, icon: PartyPopper},
    {id: 'celebration', label: t.themes.celebration, icon: Sparkles},
  ];

  const isDark = activeTheme === 'celebration';

  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border p-1 transition-colors ${
        isDark
          ? 'border-[#D4AF37]/25 bg-[#1A1D25]/90'
          : activeTheme === 'kids'
            ? 'border-[#0284C7]/20 bg-white/90 shadow-xs'
            : 'border-[#2B211E]/15 bg-[#FAF8F3]/90'
      }`}
      role="group"
      aria-label="Theme"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = activeTheme === opt.id;
        let activeClass = 'bg-[#7A2E2E] text-[#FAF8F3]';
        if (opt.id === 'kids' && active) {
          activeClass = 'bg-[#0284C7] text-white';
        } else if (opt.id === 'celebration' && active) {
          activeClass = 'bg-[#D4AF37] text-[#111318]';
        }

        const inactiveClass = isDark
          ? 'text-[#B8AFA2] hover:text-[#F5EFE6]'
          : activeTheme === 'kids'
            ? 'text-slate-600 hover:text-slate-900'
            : 'text-[#6C5A53] hover:text-[#2B211E]';

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelectTheme(opt.id)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#7A2E2E] ${
              active ? activeClass : inactiveClass
            }`}
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
