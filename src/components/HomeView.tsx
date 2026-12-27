import { useState } from 'react';
import {
  ArrowRight,
  ClipboardList,
  Compass,
  GraduationCap,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import {
  CHAPTERS,
  ALL_FLASHCARDS,
  ALL_QUESTIONS,
  ALL_TABLES,
  TOTAL_ALL_SECTIONS,
  TOTAL_EXAM_QUESTIONS,
  TOTAL_LOADED_SECTIONS,
} from '../data';
import { ChapterId, ViewId } from '../types/study';
import { ChapterIcon } from './ChapterIcon';

interface HomeViewProps {
  isDark: boolean;
  bookmarkCount: number;
  onOpenChapter: (chapterId: ChapterId) => void;
  onNavigate: (view: ViewId) => void;
}

export function HomeView({ isDark, bookmarkCount, onOpenChapter, onNavigate }: HomeViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | ChapterId>('all');

  const visibleChapters =
    selectedFilter === 'all'
      ? CHAPTERS
      : CHAPTERS.filter((ch) => ch.id === selectedFilter);

  const tabClass = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] ${
      active
        ? 'bg-[#141413] text-[#FAF8F5] shadow-sm dark:bg-[#F3EFE9] dark:text-[#141413]'
        : 'bg-[#F2EDE6] text-[#3F3B36] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#CFC9C0] dark:hover:bg-[#242934]'
    }`;

  return (
    <div className="space-y-9">
      {/* Hero heading + quiet textbook reference */}
      <section className="space-y-3">
        <p className="text-sm font-medium text-[#7B746B] dark:text-[#9D978E]">
          Keegan &amp; Green · Global Edition · Exam Preparation
        </p>
        <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9]">
          Global Marketing
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5C5750] dark:text-[#B9B3A9]">
          Structured verbatim study guide covering Chapters 8, 9, 10, and 13 — featuring{' '}
          <span className="tabular-nums font-medium text-[#141413] dark:text-[#F3EFE9]">
            {ALL_QUESTIONS.length}
          </span>{' '}
          loaded exam questions of{' '}
          <span className="tabular-nums">{TOTAL_EXAM_QUESTIONS}</span> ({TOTAL_LOADED_SECTIONS}/
          {TOTAL_ALL_SECTIONS} reader sections incl. summaries), interactive visual labs,
          comparison tables, 3D flashcards, and self-test mode.
        </p>
      </section>

      {/* Horizontal Chapter Filter Tabs (matches reference pill bar) */}
      <div
        className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter chapters"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedFilter === 'all'}
          onClick={() => setSelectedFilter('all')}
          className={tabClass(selectedFilter === 'all')}
        >
          <LayoutGrid className="h-4 w-4" strokeWidth={1.9} />
          <span>All</span>
        </button>

        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            role="tab"
            aria-selected={selectedFilter === ch.id}
            onClick={() => setSelectedFilter(ch.id)}
            className={tabClass(selectedFilter === ch.id)}
          >
            <ChapterIcon iconName={ch.iconName} className="h-4 w-4" />
            <span>{ch.tabLabel}</span>
          </button>
        ))}
      </div>

      {/* 2x2 Pastel Chapter Cards with fluid bottom-up entrance animation */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F3EFE9]">
            Chapters
          </h2>
          <span className="text-xs font-medium text-[#7B746B] dark:text-[#9D978E]">
            {selectedFilter === 'all' ? '4 exam modules' : `Showing Chapter ${visibleChapters[0]?.number}`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleChapters.map((ch, idx) => {
            const bgColor = isDark ? ch.palette.dark : ch.palette.card;
            const inkColor = isDark ? ch.palette.inkDark : ch.palette.ink;

            return (
              <button
                key={`${selectedFilter}-${ch.id}`}
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                style={{
                  backgroundColor: bgColor,
                  animationDelay: `${idx * 85}ms`,
                  color: inkColor,
                }}
                className="animate-card-enter group flex min-h-[238px] w-full flex-col justify-between rounded-[28px] p-6 sm:p-7 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228]"
              >
                {/* Top row: Icon tile + chapter label + quiet range text */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/85 text-[#141413] shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-black/25 dark:text-[#F3EFE9]"
                    >
                      <ChapterIcon iconName={ch.iconName} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold opacity-80">
                        Chapter {ch.number}
                      </p>
                      <p className="truncate text-xs opacity-70 tabular-nums">
                        {ch.pdfPages} · Q {ch.questionRange}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-semibold opacity-80 whitespace-nowrap shrink-0 tabular-nums">
                    {ch.isStub
                      ? 'Summary live · Part 2'
                      : `${ch.questions.length} Q&As + Summary`}
                  </span>
                </div>

                {/* Middle: Title & concise subtitle */}
                <div className="my-5 space-y-2">
                  <h3 className="font-display text-2xl sm:text-[26px] font-bold leading-tight tracking-[-0.02em]">
                    {ch.title}
                  </h3>
                  <p className="text-sm leading-relaxed opacity-80 line-clamp-2">
                    {ch.subtitle}
                  </p>
                </div>

                {/* Bottom row: unboxed highlight metadata + subtle open arrow */}
                <div className="flex items-end justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium opacity-75">
                    <span>{ch.keyHighlights[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ch.keyHighlights[1]}</span>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 text-[#141413] transition-transform duration-300 group-hover:translate-x-1 dark:bg-black/30 dark:text-[#F3EFE9]">
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Clean single-row study tool launchers (no cards-inside-cards clutter) */}
      <section className="space-y-4 pt-2">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F3EFE9]">
            Study Tools
          </h2>
          {bookmarkCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('bookmarks')}
              className="text-xs font-medium text-[#EC5228] hover:underline"
            >
              {bookmarkCount} saved bookmark{bookmarkCount === 1 ? '' : 's'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              view: 'qa' as ViewId,
              icon: ClipboardList,
              title: 'Exam Q&A Hub',
              meta: `${ALL_QUESTIONS.length}/${TOTAL_EXAM_QUESTIONS} verbatim · Self-Test`,
            },
            {
              view: 'visuals' as ViewId,
              icon: Compass,
              title: 'Interactive Studio',
              meta: '4 visual labs across Ch 8–13',
            },
            {
              view: 'tables' as ViewId,
              icon: LayoutGrid,
              title: 'Exam Tables Hub',
              meta: `${ALL_TABLES.length} matrices & references`,
            },
            {
              view: 'practice' as ViewId,
              icon: GraduationCap,
              title: 'Flashcards & Quiz',
              meta: `${ALL_FLASHCARDS.length} cards · graded MCQ`,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.view}
                type="button"
                onClick={() => onNavigate(tool.view)}
                className="group flex items-start gap-3.5 rounded-2xl border border-black/[0.06] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/[0.08] dark:bg-[#181B22]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EDE6] text-[#141413] dark:bg-[#232833] dark:text-[#F3EFE9]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#141413] dark:text-[#F3EFE9]">
                    {tool.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7B746B] dark:text-[#9D978E] tabular-nums">
                    {tool.meta}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quiet complete status footer note */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-5 text-xs text-[#7B746B] dark:border-white/[0.08] dark:text-[#9D978E]">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            <span>
              Complete exam guide: all {ALL_QUESTIONS.length} verbatim Q&amp;As across Chapters 8, 9, 10 &amp; 13, 4 closing Summary &amp; Key Takeaways sections, and 4 interactive visual labs.
            </span>
          </div>
          <span className="tabular-nums">100% offline · localStorage saved</span>
        </div>
      </section>
    </div>
  );
}
