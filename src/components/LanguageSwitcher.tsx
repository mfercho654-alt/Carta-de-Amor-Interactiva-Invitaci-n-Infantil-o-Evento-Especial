import type {CreationTheme, SupportedLang} from '../types/letter';

interface LanguageSwitcherProps {
  lang: SupportedLang;
  onChange: (lang: SupportedLang) => void;
  theme?: CreationTheme;
}

const LANGUAGES: {code: SupportedLang; label: string; name: string}[] = [
  {code: 'es', label: 'ES', name: 'Español'},
  {code: 'fr', label: 'FR', name: 'Français'},
  {code: 'en', label: 'EN', name: 'English'},
];

export function LanguageSwitcher({
  lang,
  onChange,
  theme = 'love',
}: LanguageSwitcherProps) {
  const isDark = theme === 'celebration';
  const isKids = theme === 'kids';

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-md border p-1 backdrop-blur-sm transition-colors ${
        isDark
          ? 'border-[#D4AF37]/25 bg-[#1A1D25]/90'
          : isKids
            ? 'border-[#0284C7]/20 bg-white/90 shadow-xs'
            : 'border-[#2B211E]/15 bg-[#FAF8F3]/90'
      }`}
      role="group"
      aria-label="Language"
    >
      {LANGUAGES.map((item) => {
        const active = lang === item.code;
        let activeClass = 'bg-[#7A2E2E] text-[#FAF8F3]';
        if (active && isKids) {
          activeClass = 'bg-[#0284C7] text-white';
        } else if (active && isDark) {
          activeClass = 'bg-[#D4AF37] text-[#111318]';
        }

        const inactiveClass = isDark
          ? 'text-[#B8AFA2] hover:text-[#F5EFE6]'
          : isKids
            ? 'text-slate-600 hover:text-slate-900'
            : 'text-[#6C5A53] hover:text-[#2B211E]';

        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            aria-label={item.name}
            aria-pressed={active}
            className={`min-h-[34px] px-2.5 text-xs font-medium tracking-wider transition-colors duration-150 rounded whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E] ${
              active ? activeClass : inactiveClass
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
