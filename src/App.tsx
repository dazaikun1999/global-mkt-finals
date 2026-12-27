import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { BookmarksView } from './components/BookmarksView';
import { DotRingCursor } from './components/DotRingCursor';
import { ExamQAHub } from './components/ExamQAHub';
import { ExamTablesHub } from './components/ExamTablesHub';
import { FlashcardsQuiz } from './components/FlashcardsQuiz';
import { HomeView } from './components/HomeView';
import { InteractiveFrameworks } from './components/InteractiveFrameworks';
import { PrintExportModal } from './components/PrintExportModal';
import { ScrollQuickArrows } from './components/ScrollQuickArrows';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { StudyReader } from './components/StudyReader';
import { triggerWavyThemeTransition } from './components/WavyThemeTransition';
import { ChapterId, UserSettings, ViewId } from './types/study';

const STORAGE_THEME_KEY = 'gm_study_theme';
const STORAGE_BOOKMARKS_KEY = 'gm_study_bookmarks';
const STORAGE_SETTINGS_KEY = 'gm_study_settings';

const DEFAULT_SETTINGS: UserSettings = {
  fontSize: 'md',
  cursorEnabled: true,
  showQuestionIds: true,
  compactTables: false,
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>('ch8');
  const [printOpen, setPrintOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
      return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<UserSettings>) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const handleToggleTheme = () => {
    const next = !isDark;
    triggerWavyThemeTransition(next, setIsDark);
  };

  const handleSelectView = (view: ViewId) => {
    setPrintOpen(false);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: ChapterId) => {
    setActiveChapterId(chapterId);
    setPrintOpen(false);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInReader = (chapterId: ChapterId, questionId: string) => {
    setActiveChapterId(chapterId);
    setActiveView('reader');
    window.setTimeout(() => {
      const el = document.getElementById(`question-${questionId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleUpdateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413] transition-colors duration-0 dark:bg-[#101216] dark:text-[#F3EFE9]">
      {/* Desktop Dot & Ring custom cursor */}
      <DotRingCursor enabled={settings.cursorEnabled} isDark={isDark} />

      <div className="flex min-h-screen w-full">
        {/* Pinned left navigation rail (desktop) + fixed bottom dock (mobile) */}
        <Sidebar
          activeView={activeView}
          isDark={isDark}
          bookmarkCount={bookmarks.length}
          printOpen={printOpen}
          onSelectView={handleSelectView}
          onOpenPrint={() => setPrintOpen(true)}
          onToggleTheme={handleToggleTheme}
        />

        {/* Primary workspace (NO right sidebar column) */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Minimal top bar: Bold "Study Guide" left, ONLY circular elevating theme toggle right */}
          <header className="no-print flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
            <button
              type="button"
              onClick={() => handleSelectView('home')}
              className="font-display text-lg font-bold tracking-[-0.02em] text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] rounded-md dark:text-[#F3EFE9]"
            >
              Study Guide
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#141413] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] dark:border-white/[0.12] dark:bg-[#181B22] dark:text-[#F3EFE9]"
            >
              {isDark ? (
                <Sun className="h-[19px] w-[19px]" strokeWidth={1.9} />
              ) : (
                <Moon className="h-[19px] w-[19px]" strokeWidth={1.9} />
              )}
            </button>
          </header>

          {/* Main View Stage */}
          <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 pt-2 pb-24 sm:px-8 lg:px-12 lg:pb-12">
            {activeView === 'home' && (
              <HomeView
                isDark={isDark}
                bookmarkCount={bookmarks.length}
                onOpenChapter={handleOpenChapter}
                onNavigate={handleSelectView}
              />
            )}

            {activeView === 'reader' && (
              <StudyReader
                activeChapterId={activeChapterId}
                bookmarks={bookmarks}
                fontSize={settings.fontSize}
                showQuestionIds={settings.showQuestionIds}
                compactTables={settings.compactTables}
                isDark={isDark}
                onSelectChapter={setActiveChapterId}
                onToggleBookmark={handleToggleBookmark}
                onNavigate={handleSelectView}
              />
            )}

            {activeView === 'qa' && (
              <ExamQAHub
                bookmarks={bookmarks}
                compactTables={settings.compactTables}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            {activeView === 'visuals' && <InteractiveFrameworks />}

            {activeView === 'tables' && <ExamTablesHub />}

            {activeView === 'practice' && <FlashcardsQuiz />}

            {activeView === 'bookmarks' && (
              <BookmarksView
                bookmarks={bookmarks}
                compactTables={settings.compactTables}
                onToggleBookmark={handleToggleBookmark}
                onClearBookmarks={() => setBookmarks([])}
                onOpenInReader={handleOpenInReader}
              />
            )}

            {activeView === 'settings' && (
              <SettingsView
                isDark={isDark}
                settings={settings}
                bookmarkCount={bookmarks.length}
                onToggleTheme={handleToggleTheme}
                onUpdateSettings={handleUpdateSettings}
                onClearBookmarks={() => setBookmarks([])}
                onResetSettings={() => setSettings(DEFAULT_SETTINGS)}
              />
            )}
          </main>
        </div>
      </div>

      {/* Cell-division (mitosis) quick scroll arrows */}
      <ScrollQuickArrows />

      {/* Print & Download Print-Ready HTML Modal */}
      <PrintExportModal open={printOpen} onClose={() => setPrintOpen(false)} />
    </div>
  );
}
