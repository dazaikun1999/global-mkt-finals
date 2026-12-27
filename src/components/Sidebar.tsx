import {
  Bookmark,
  BookOpen,
  ClipboardList,
  Compass,
  GraduationCap,
  Home,
  LayoutGrid,
  Moon,
  Printer,
  Settings,
  Sun,
} from 'lucide-react';
import { ViewId } from '../types/study';

interface SidebarProps {
  activeView: ViewId;
  isDark: boolean;
  bookmarkCount: number;
  printOpen: boolean;
  onSelectView: (view: ViewId) => void;
  onOpenPrint: () => void;
  onToggleTheme: () => void;
}

export function Sidebar({
  activeView,
  isDark,
  bookmarkCount,
  printOpen,
  onSelectView,
  onOpenPrint,
  onToggleTheme,
}: SidebarProps) {
  const navBtnClass = (isActive: boolean) =>
    `group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] ${
      isActive
        ? 'bg-[#141413] text-[#FAF8F5] shadow-md dark:bg-[#F3EFE9] dark:text-[#141413]'
        : 'text-[#5C5750] hover:bg-white/90 hover:text-[#141413] hover:shadow-sm dark:text-[#C1BBB2] dark:hover:bg-[#232833] dark:hover:text-[#F3EFE9]'
    }`;

  const mobileBtnClass = (isActive: boolean) =>
    `relative flex flex-col items-center justify-center gap-0.5 rounded-2xl px-2.5 py-1.5 text-[10px] font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
        : 'text-[#5C5750] dark:text-[#C1BBB2]'
    }`;

  const primaryDesktopItems: {
    id: ViewId;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'qa', label: 'Exam Q&A Hub', icon: ClipboardList },
    { id: 'visuals', label: 'Interactive Visuals', icon: Compass },
    { id: 'tables', label: 'Exam Tables Hub', icon: LayoutGrid },
    { id: 'practice', label: 'Flashcards & Quiz', icon: GraduationCap },
    {
      id: 'bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      badge: bookmarkCount > 0 ? bookmarkCount : undefined,
    },
  ];

  const mobileItems: { id: ViewId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'reader', label: 'Reader', icon: BookOpen },
    { id: 'qa', label: 'Q&A', icon: ClipboardList },
    { id: 'visuals', label: 'Labs', icon: Compass },
    { id: 'tables', label: 'Tables', icon: LayoutGrid },
    { id: 'practice', label: 'Quiz', icon: GraduationCap },
  ];

  return (
    <>
      {/* Desktop pinned left rail */}
      <aside
        className="no-print hidden lg:flex sticky top-0 h-screen w-[84px] shrink-0 flex-col items-center justify-between border-r border-black/[0.06] bg-[#F2EDE6]/90 py-6 dark:border-white/[0.08] dark:bg-[#181B22]/95"
        aria-label="Primary navigation"
      >
        {/* Top utility icons: Reader + Print */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectView('reader')}
            className={navBtnClass(!printOpen && activeView === 'reader')}
            aria-label="Study Reader"
            title="Study Reader"
          >
            <BookOpen className="h-[19px] w-[19px]" strokeWidth={1.9} />
            <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-medium text-[#FAF8F5] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-[#F3EFE9] dark:text-[#141413]">
              Study Reader
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPrint}
            className={navBtnClass(printOpen)}
            aria-label="Print & Export"
            title="Print & Export"
          >
            <Printer className="h-[19px] w-[19px]" strokeWidth={1.9} />
            <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-medium text-[#FAF8F5] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-[#F3EFE9] dark:text-[#141413]">
              Print &amp; Export
            </span>
          </button>
        </div>

        {/* Center main navigation */}
        <nav className="flex flex-col items-center gap-2.5" aria-label="Study tools">
          {primaryDesktopItems.map((item) => {
            const Icon = item.icon;
            const isActive = !printOpen && activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={navBtnClass(isActive)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={1.9} />
                {item.badge !== undefined && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EC5228] px-1 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
                <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-medium text-[#FAF8F5] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-[#F3EFE9] dark:text-[#141413]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom controls: Theme + Settings */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className={navBtnClass(false)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? (
              <Sun className="h-[19px] w-[19px]" strokeWidth={1.9} />
            ) : (
              <Moon className="h-[19px] w-[19px]" strokeWidth={1.9} />
            )}
            <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-medium text-[#FAF8F5] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-[#F3EFE9] dark:text-[#141413]">
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('settings')}
            className={navBtnClass(!printOpen && activeView === 'settings')}
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="h-[19px] w-[19px]" strokeWidth={1.9} />
            <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-medium text-[#FAF8F5] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-[#F3EFE9] dark:text-[#141413]">
              Settings
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile fixed bottom dock */}
      <nav
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-black/[0.08] bg-[#FAF8F5]/95 px-2 py-2 backdrop-blur-md dark:border-white/[0.1] dark:bg-[#14171E]/95"
        aria-label="Mobile navigation"
      >
        <div className="mx-auto grid max-w-lg grid-cols-6 gap-1">
          {mobileItems.map((item) => {
            const Icon = item.icon;
            const isActive = !printOpen && activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={mobileBtnClass(isActive)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" strokeWidth={1.9} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
