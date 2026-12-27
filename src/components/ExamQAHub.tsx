import { useMemo, useState } from 'react';
import { Bookmark, Eye, EyeOff, Search } from 'lucide-react';
import { CHAPTERS, TOTAL_EXAM_QUESTIONS } from '../data';
import { ChapterId } from '../types/study';
import { ContentBlocks } from './ContentBlocks';

interface ExamQAHubProps {
  bookmarks: string[];
  compactTables: boolean;
  onToggleBookmark: (questionId: string) => void;
}

export function ExamQAHub({ bookmarks, compactTables, onToggleBookmark }: ExamQAHubProps) {
  const [filter, setFilter] = useState<'all' | ChapterId>('all');
  const [search, setSearch] = useState('');
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const normalizedQuery = search.trim().toLowerCase();

  const groupedChapters = useMemo(() => {
    return CHAPTERS.filter((ch) => filter === 'all' || ch.id === filter).map((ch) => {
      const matched = ch.questions.filter((q) => {
        if (!normalizedQuery) return true;
        return (
          q.id.toLowerCase().includes(normalizedQuery) ||
          q.prompt.toLowerCase().includes(normalizedQuery) ||
          q.shortTag.toLowerCase().includes(normalizedQuery) ||
          q.summaryAnswer.toLowerCase().includes(normalizedQuery)
        );
      });
      return { chapter: ch, questions: matched };
    });
  }, [filter, normalizedQuery]);

  const totalVisible = groupedChapters.reduce((sum, g) => sum + g.questions.length, 0);

  return (
    <div className="space-y-7 animate-view-enter">
      {/* Header */}
      <header className="space-y-2.5">
        <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E] tabular-nums">
          Exam Q&amp;A Cram Hub · {TOTAL_EXAM_QUESTIONS} total questions mapped (Ch 8–13)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
          Exam Q&amp;A Cram Hub
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[#5C5750] dark:text-[#B9B3A9]">
          Drill every numbered exam question verbatim. Turn on Self-Test Mode to hide structured answers until you recall them.
        </p>
      </header>

      {/* Toolbar: Search + Self-Test Mode toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B746B] dark:text-[#9D978E]"
            strokeWidth={1.9}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by question ID, tariff, L/C, Keiretsu…"
            className="w-full rounded-full border border-black/[0.08] bg-white py-2.5 pl-10 pr-4 text-sm text-[#141413] placeholder:text-[#8E877E] focus:border-[#141413] focus:outline-none dark:border-white/[0.1] dark:bg-[#181B22] dark:text-[#F3EFE9] dark:focus:border-[#F3EFE9]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !selfTestMode;
              setSelfTestMode(next);
              if (next) setRevealedIds({});
            }}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              selfTestMode
                ? 'bg-[#EC5228] text-white'
                : 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
            }`}
          >
            {selfTestMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>Self-Test Mode: {selfTestMode ? 'On' : 'Off'}</span>
          </button>

          {selfTestMode && (
            <button
              type="button"
              onClick={() => {
                const allIds: Record<string, boolean> = {};
                groupedChapters.forEach((g) =>
                  g.questions.forEach((q) => {
                    allIds[q.id] = true;
                  })
                );
                setRevealedIds(allIds);
              }}
              className="rounded-full bg-[#F2EDE6] px-3.5 py-2.5 text-xs font-medium text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#F3EFE9] whitespace-nowrap shrink-0"
            >
              Reveal All
            </button>
          )}
        </div>
      </div>

      {/* Chapter Filter Pills */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            filter === 'all'
              ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
              : 'bg-[#F2EDE6] text-[#4A453E] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
          }`}
        >
          All Chapters ({TOTAL_EXAM_QUESTIONS})
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => setFilter(ch.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filter === ch.id
                ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] text-[#4A453E] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
            }`}
          >
            {ch.tabLabel} ({ch.isStub ? 'Part 2' : ch.questions.length})
          </button>
        ))}
      </div>

      {/* Empty search state */}
      {totalVisible === 0 && !groupedChapters.some((g) => g.chapter.isStub && !normalizedQuery) && (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-8 text-center dark:border-white/[0.1] dark:bg-[#181B22]">
          <p className="font-display text-base font-semibold text-[#141413] dark:text-[#F3EFE9]">
            No matching questions found
          </p>
          <p className="mt-1 text-sm text-[#7B746B] dark:text-[#9D978E]">
            Try clearing your search or switching to All Chapters.
          </p>
        </div>
      )}

      {/* Grouped Question Lists */}
      <div className="space-y-9">
        {groupedChapters.map(({ chapter, questions }) => (
          <section key={chapter.id} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/[0.08] pb-2.5 dark:border-white/[0.1]">
              <h2 className="font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                Chapter {chapter.number}: {chapter.title}
              </h2>
              <span className="text-xs font-medium text-[#7B746B] dark:text-[#9D978E] tabular-nums">
                {chapter.isStub
                  ? `Part 2 queued · Q ${chapter.questionRange}`
                  : `${questions.length} question${questions.length === 1 ? '' : 's'}`}
              </span>
            </div>

            {chapter.isStub ? (
              <div className="rounded-2xl border border-dashed border-black/[0.15] bg-[#FAF8F5] p-6 text-sm text-[#5C5750] dark:border-white/[0.16] dark:bg-[#15181F] dark:text-[#B9B3A9]">
                Questions <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">{chapter.questionRange}</strong> ({chapter.expectedQuestionCount} questions, {chapter.pdfPages}) are typed as a stub in Part 1 and ready to be populated verbatim in your next message.
              </div>
            ) : (
              <div className="space-y-4">
                {questions.map((q) => {
                  const isHidden = selfTestMode && !revealedIds[q.id];
                  const bookmarked = bookmarks.includes(q.id);

                  return (
                    <article
                      key={q.id}
                      className="rounded-[24px] border border-black/[0.07] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#181B22]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#7B746B] dark:text-[#9D978E]">
                            <span className="font-mono-data font-semibold text-[#141413] dark:text-[#F3EFE9]">
                              {q.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{q.shortTag}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                            {q.prompt}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {selfTestMode && (
                            <button
                              type="button"
                              onClick={() => toggleReveal(q.id)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] px-3.5 py-2 text-xs font-semibold text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
                            >
                              {isHidden ? (
                                <>
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>Reveal</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-3.5 w-3.5" />
                                  <span>Hide</span>
                                </>
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onToggleBookmark(q.id)}
                            aria-label={bookmarked ? `Remove bookmark for ${q.id}` : `Bookmark ${q.id}`}
                            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                              bookmarked
                                ? 'bg-[#EC5228]/12 text-[#EC5228]'
                                : 'bg-[#F2EDE6] text-[#5C5750] hover:text-[#141413] dark:bg-[#232833] dark:text-[#C1BBB2]'
                            }`}
                          >
                            <Bookmark
                              className="h-4 w-4"
                              fill={bookmarked ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </div>

                      {isHidden ? (
                        <button
                          type="button"
                          onClick={() => toggleReveal(q.id)}
                          className="mt-4 w-full rounded-2xl border border-dashed border-black/[0.14] bg-[#FAF8F5] px-4 py-5 text-center text-sm font-medium text-[#5C5750] transition-colors hover:border-[#EC5228]/50 hover:text-[#141413] dark:border-white/[0.15] dark:bg-[#13161C] dark:text-[#B9B3A9] dark:hover:text-[#F3EFE9]"
                        >
                          Answer hidden for Self-Test · Click to reveal structured answer
                        </button>
                      ) : (
                        <div className="mt-4 space-y-4 border-t border-black/[0.06] pt-4 text-sm sm:text-[15px] dark:border-white/[0.08]">
                          <p className="rounded-xl bg-[#F2EDE6]/65 px-4 py-2.5 text-sm text-[#3F3B36] dark:bg-[#20242E] dark:text-[#D5CFC6]">
                            <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                              Quick recall:{' '}
                            </strong>
                            {q.summaryAnswer}
                          </p>
                          <ContentBlocks blocks={q.blocks} compactTables={compactTables} />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
