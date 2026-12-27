import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Compass } from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '../data';
import { ChapterId, FontSizeOption, ViewId } from '../types/study';
import { ChapterIcon } from './ChapterIcon';
import { ContentBlocks } from './ContentBlocks';

interface StudyReaderProps {
  activeChapterId: ChapterId;
  bookmarks: string[];
  fontSize: FontSizeOption;
  showQuestionIds: boolean;
  compactTables: boolean;
  isDark: boolean;
  onSelectChapter: (chapterId: ChapterId) => void;
  onToggleBookmark: (questionId: string) => void;
  onNavigate: (view: ViewId) => void;
}

export function StudyReader({
  activeChapterId,
  bookmarks,
  fontSize,
  showQuestionIds,
  compactTables,
  isDark,
  onSelectChapter,
  onToggleBookmark,
  onNavigate,
}: StudyReaderProps) {
  const chapter = CHAPTER_MAP[activeChapterId];
  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const nextChapter =
    currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;

  const readerSizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="space-y-8 animate-view-enter">
      {/* Chapter switcher strip */}
      <div
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Select chapter"
      >
        {CHAPTERS.map((ch) => {
          const active = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectChapter(ch.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                  : 'bg-[#F2EDE6] text-[#49443D] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#CFC9C0] dark:hover:bg-[#242934]'
              }`}
            >
              <ChapterIcon iconName={ch.iconName} className="h-4 w-4" />
              <span>{ch.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Chapter Banner */}
      <header
        className="rounded-[28px] p-6 sm:p-8 transition-colors"
        style={{
          backgroundColor: isDark ? chapter.palette.dark : chapter.palette.soft,
          color: isDark ? chapter.palette.inkDark : chapter.palette.ink,
        }}
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold opacity-80">
          <span>Chapter {chapter.number}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{chapter.pdfPages}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Questions {chapter.questionRange}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {chapter.isStub
              ? `Summary + ${chapter.summarySection.questionsCovered.length} indexed`
              : `${chapter.questions.length + 1} sections`}
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em]">
          {chapter.title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed opacity-85">
          {chapter.subtitle}
        </p>
      </header>

      {/* Stub state for Part 2 chapters */}
      {chapter.isStub ? (
        <section className="rounded-[28px] border border-black/[0.08] bg-white p-8 dark:border-white/[0.1] dark:bg-[#181B22]">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
              Two-Step Build Protocol · Part 2 Ready
            </p>
            <h2 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              Chapter {chapter.number} verbatim sheet is queued for Part 2
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5750] dark:text-[#B9B3A9]">
              Per your instructions, this initial build includes 100% verbatim content for Chapters 8 and 9 plus clean typed stubs for Chapters 10 and 13 ({chapter.questionRange}, {chapter.pdfPages}). You can populate this chapter verbatim in your next message—and explore its interactive visual lab right now.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('visuals')}
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] transition-transform hover:-translate-y-0.5 dark:bg-[#F3EFE9] dark:text-[#141413]"
              >
                <Compass className="h-4 w-4" strokeWidth={1.9} />
                <span>Open Interactive Studio</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectChapter('ch8')}
                className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
              >
                <span>Read Chapter 8</span>
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className={`space-y-8 ${readerSizeClass}`}>
          {chapter.questions.map((q) => {
            const bookmarked = bookmarks.includes(q.id);
            return (
              <article
                key={q.id}
                id={`question-${q.id}`}
                className="rounded-[26px] border border-black/[0.07] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(20,20,19,0.03)] dark:border-white/[0.08] dark:bg-[#181B22]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] pb-4 dark:border-white/[0.08]">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#7B746B] dark:text-[#9D978E]">
                      {showQuestionIds && (
                        <>
                          <span className="font-mono-data font-semibold text-[#141413] dark:text-[#F3EFE9]">
                            Q {q.id}
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>{q.shortTag}</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-[22px] font-bold leading-snug text-[#141413] dark:text-[#F3EFE9]">
                      {showQuestionIds ? `${q.id}. ` : ''}
                      {q.prompt}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label={bookmarked ? `Remove bookmark for ${q.id}` : `Bookmark ${q.id}`}
                    title={bookmarked ? 'Bookmarked' : 'Bookmark question'}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                      bookmarked
                        ? 'bg-[#EC5228]/12 text-[#EC5228]'
                        : 'bg-[#F2EDE6] text-[#5C5750] hover:text-[#141413] dark:bg-[#232833] dark:text-[#C1BBB2] dark:hover:text-[#F3EFE9]'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      strokeWidth={2}
                      fill={bookmarked ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <div className="pt-5">
                  <ContentBlocks blocks={q.blocks} compactTables={compactTables} />
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Closing Section: Summary & Key Takeaways (Questions Covered) — shown on ALL 4 chapters */}
      <section
        id={`chapter-${chapter.id}-summary`}
        className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(20,20,19,0.03)] dark:border-white/[0.1] dark:bg-[#181B22]"
      >
        <div className="border-b border-black/[0.06] pb-4 dark:border-white/[0.08]">
          <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E] tabular-nums">
            Chapter {chapter.number} Review · {chapter.summarySection.questionsCovered.length}{' '}
            questions covered
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#141413] dark:text-[#F3EFE9]">
            {chapter.summarySection.title}
          </h2>
        </div>

        {/* 1. Questions Covered Quick-Jump Index */}
        <div className="pt-5">
          <h3 className="font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
            Questions Covered in This Chapter
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {chapter.summarySection.questionsCovered.map((item) => {
              const isLoaded = chapter.questions.some((q) => q.id === item.id);
              const handleJump = () => {
                if (!isLoaded) return;
                const el = document.getElementById(`question-${item.id}`);
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              };

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!isLoaded}
                  onClick={handleJump}
                  className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
                    isLoaded
                      ? 'bg-[#FAF8F5] hover:bg-[#F2EDE6] dark:bg-[#14171D] dark:hover:bg-[#1F242E]'
                      : 'cursor-default bg-[#FAF8F5]/70 opacity-75 dark:bg-[#14171D]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono-data text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      {item.id}
                    </span>
                    <span className="mx-1.5 text-xs text-[#9D978E]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs sm:text-sm text-[#3F3B36] dark:text-[#D5CFC6]">
                      {item.label}
                    </span>
                  </div>
                  {isLoaded && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7B746B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#141413] dark:group-hover:text-[#F3EFE9]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Key Exam Summary & Takeaways */}
        <div className="mt-7 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
          <h3 className="font-display text-sm font-bold text-[#141413] dark:text-[#F3EFE9]">
            Key Exam Summary &amp; Takeaways
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm sm:text-[15px] leading-relaxed text-[#2C2925] dark:text-[#DDD7CE]">
            {chapter.summarySection.takeaways.map((point, idx) => (
              <li key={idx} className="pl-1">
                {point.lead && (
                  <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                    {point.lead}{' '}
                  </strong>
                )}
                <span>{point.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prev / Next Chapter Controls */}
      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(prevChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#F3EFE9] dark:hover:bg-[#242934]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Ch {prevChapter.number}: {prevChapter.shortTitle}</span>
          </button>
        ) : (
          <span />
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(nextChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] transition-transform hover:-translate-y-0.5 dark:bg-[#F3EFE9] dark:text-[#141413]"
          >
            <span>Ch {nextChapter.number}: {nextChapter.shortTitle}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </nav>
    </div>
  );
}
