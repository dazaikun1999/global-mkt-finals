import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { ALL_QUESTIONS, CHAPTER_MAP } from '../data';
import { ChapterId } from '../types/study';
import { ContentBlocks } from './ContentBlocks';

interface BookmarksViewProps {
  bookmarks: string[];
  compactTables: boolean;
  onToggleBookmark: (questionId: string) => void;
  onClearBookmarks: () => void;
  onOpenInReader: (chapterId: ChapterId, questionId: string) => void;
}

export function BookmarksView({
  bookmarks,
  compactTables,
  onToggleBookmark,
  onClearBookmarks,
  onOpenInReader,
}: BookmarksViewProps) {
  const savedQuestions = ALL_QUESTIONS.filter((q) => bookmarks.includes(q.id));

  return (
    <div className="space-y-7 animate-view-enter">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E] tabular-nums">
            Saved Review Queue · {savedQuestions.length} bookmarked
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
            Bookmarks
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-[#5C5750] dark:text-[#B9B3A9]">
            Pin tricky questions, tariff tables, or frameworks here for last-minute exam review.
          </p>
        </div>

        {savedQuestions.length > 0 && (
          <button
            type="button"
            onClick={onClearBookmarks}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-4 py-2 text-xs font-semibold text-[#4D1F24] hover:bg-[#FDECEC] dark:bg-[#232833] dark:text-[#FBE3E4] dark:hover:bg-[#3A2327]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </header>

      {savedQuestions.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-black/[0.15] bg-white p-10 text-center dark:border-white/[0.15] dark:bg-[#181B22]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2EDE6] text-[#7B746B] dark:bg-[#232833] dark:text-[#C1BBB2]">
            <Bookmark className="h-5 w-5" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
            No bookmarks saved yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5C5750] dark:text-[#B9B3A9]">
            Click the bookmark icon on any question inside Study Reader or the Exam Q&amp;A Hub to save it here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {savedQuestions.map((q) => {
            const chapter = CHAPTER_MAP[q.chapterId];
            return (
              <article
                key={q.id}
                className="rounded-[24px] border border-black/[0.08] bg-white p-6 dark:border-white/[0.1] dark:bg-[#181B22]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.06] pb-4 dark:border-white/[0.08]">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#7B746B] dark:text-[#9D978E]">
                      Chapter {chapter.number} · <span className="font-mono-data font-semibold">Q {q.id}</span> · {q.shortTag}
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                      {q.prompt}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenInReader(q.chapterId, q.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] px-3.5 py-2 text-xs font-semibold text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
                    >
                      <span>Open in Reader</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-label={`Remove bookmark ${q.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EC5228]/12 text-[#EC5228] hover:bg-[#EC5228]/20"
                    >
                      <Bookmark className="h-4 w-4" fill="currentColor" />
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <ContentBlocks blocks={q.blocks} compactTables={compactTables} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
