import { Moon, RotateCcw, Sun } from 'lucide-react';
import { FontSizeOption, UserSettings } from '../types/study';

interface SettingsViewProps {
  isDark: boolean;
  settings: UserSettings;
  bookmarkCount: number;
  onToggleTheme: () => void;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onClearBookmarks: () => void;
  onResetSettings: () => void;
}

export function SettingsView({
  isDark,
  settings,
  bookmarkCount,
  onToggleTheme,
  onUpdateSettings,
  onClearBookmarks,
  onResetSettings,
}: SettingsViewProps) {
  const fontSizes: { id: FontSizeOption; label: string; desc: string }[] = [
    { id: 'sm', label: 'Compact', desc: '15px body' },
    { id: 'md', label: 'Comfortable', desc: '16px body' },
    { id: 'lg', label: 'Large', desc: '18px body' },
  ];

  const ToggleRow = ({
    title,
    description,
    checked,
    onChange,
  }: {
    title: string;
    description: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-black/[0.06] last:border-b-0 dark:border-white/[0.08]">
      <div>
        <p className="font-display text-sm font-semibold text-[#141413] dark:text-[#F3EFE9]">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-[#6B655D] dark:text-[#A6A097]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[#141413] dark:bg-[#F3EFE9]' : 'bg-[#DDD6CC] dark:bg-[#2B313D]'
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform dark:bg-[#141413] ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-2xl space-y-7 animate-view-enter">
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
          Preferences · Stored locally in your browser
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
          Settings
        </h1>
      </header>

      {/* Appearance */}
      <section className="rounded-[26px] border border-black/[0.08] bg-white p-6 dark:border-white/[0.1] dark:bg-[#181B22]">
        <h2 className="font-display text-base font-bold text-[#141413] dark:text-[#F3EFE9]">
          Appearance &amp; Reading
        </h2>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-4 dark:border-white/[0.08]">
          <div>
            <p className="font-display text-sm font-semibold text-[#141413] dark:text-[#F3EFE9]">
              Theme
            </p>
            <p className="mt-0.5 text-xs text-[#6B655D] dark:text-[#A6A097]">
              Toggle between warm cream light mode and deep slate dark mode with the wavy transition.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{isDark ? 'Switch to Light' : 'Switch to Dark'}</span>
          </button>
        </div>

        <div className="py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
          <p className="font-display text-sm font-semibold text-[#141413] dark:text-[#F3EFE9]">
            Reader Font Size
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {fontSizes.map((fs) => {
              const active = settings.fontSize === fs.id;
              return (
                <button
                  key={fs.id}
                  type="button"
                  onClick={() => onUpdateSettings({ fontSize: fs.id })}
                  className={`rounded-2xl px-3 py-3 text-left transition-colors ${
                    active
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#FAF8F5] text-[#2C2925] hover:bg-[#F2EDE6] dark:bg-[#14171D] dark:text-[#CFC9C0]'
                  }`}
                >
                  <p className="text-xs font-semibold">{fs.label}</p>
                  <p className="text-[11px] opacity-75">{fs.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <ToggleRow
          title="Dot & Ring Custom Cursor"
          description="Smooth trailing outer ring with instant inner dot on desktop pointers."
          checked={settings.cursorEnabled}
          onChange={() => onUpdateSettings({ cursorEnabled: !settings.cursorEnabled })}
        />

        <ToggleRow
          title="Show Question IDs (8-1 to 13-5)"
          description="Display exact exam question reference numbers in the Study Reader."
          checked={settings.showQuestionIds}
          onChange={() => onUpdateSettings({ showQuestionIds: !settings.showQuestionIds })}
        />

        <ToggleRow
          title="Compact Tables"
          description="Tighter cell padding for scanning wide comparison tables quickly."
          checked={settings.compactTables}
          onChange={() => onUpdateSettings({ compactTables: !settings.compactTables })}
        />
      </section>

      {/* Local Data */}
      <section className="rounded-[26px] border border-black/[0.08] bg-white p-6 dark:border-white/[0.1] dark:bg-[#181B22]">
        <h2 className="font-display text-base font-bold text-[#141413] dark:text-[#F3EFE9]">
          Local Storage
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={bookmarkCount === 0}
            onClick={onClearBookmarks}
            className="rounded-full bg-[#F2EDE6] px-4 py-2.5 text-xs font-semibold text-[#141413] disabled:opacity-45 hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
          >
            Clear Bookmarks ({bookmarkCount})
          </button>
          <button
            type="button"
            onClick={onResetSettings}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] px-4 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Preferences</span>
          </button>
        </div>
      </section>
    </div>
  );
}
