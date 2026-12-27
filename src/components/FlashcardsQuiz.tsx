import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { ALL_FLASHCARDS, ALL_QUIZ_QUESTIONS, CHAPTERS } from '../data';
import { ChapterId } from '../types/study';

export function FlashcardsQuiz() {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const cards = useMemo(() => {
    const base = ALL_FLASHCARDS.filter(
      (c) => chapterFilter === 'all' || c.chapterId === chapterFilter
    );
    if (!shuffled) return base;
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (Math.abs(Math.sin(i * 19.3 + shuffleSeed * 7.1)) * (i + 1)) | 0;
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [chapterFilter, shuffled, shuffleSeed]);

  const quizList = useMemo(() => {
    return ALL_QUIZ_QUESTIONS.filter(
      (q) => chapterFilter === 'all' || q.chapterId === chapterFilter
    );
  }, [chapterFilter]);

  const activeCard = cards[cardIndex % Math.max(1, cards.length)];

  const score = quizList.reduce((sum, q) => {
    return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleFilterChange = (next: 'all' | ChapterId) => {
    setChapterFilter(next);
    setCardIndex(0);
    setFlipped(false);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-7 animate-view-enter">
      <header className="space-y-2.5">
        <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E] tabular-nums">
          Practice · {ALL_FLASHCARDS.length} flashcards &amp; {ALL_QUIZ_QUESTIONS.length} MCQ questions loaded
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
          Flashcards &amp; Quiz
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[#5C5750] dark:text-[#B9B3A9]">
          Flip 3D cards for rapid recall, then test your precision on exact tariffs, FDI examples, and frameworks.
        </p>
      </header>

      {/* Mode toggle + chapter filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F2EDE6] p-1 dark:bg-[#1B1F27]">
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              mode === 'flashcards'
                ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'text-[#5C5750] dark:text-[#B9B3A9]'
            }`}
          >
            3D Flashcards
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              mode === 'quiz'
                ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'text-[#5C5750] dark:text-[#B9B3A9]'
            }`}
          >
            Graded Quiz
          </button>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
              chapterFilter === 'all'
                ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
            }`}
          >
            All Loaded
          </button>
          {CHAPTERS.filter((c) => !c.isStub).map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleFilterChange(ch.id)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                chapterFilter === ch.id
                  ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                  : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
              }`}
            >
              Ch {ch.number}
            </button>
          ))}
        </div>
      </div>

      {mode === 'flashcards' && activeCard && (
        <div className="mx-auto max-w-2xl space-y-5">
          {/* Progress row */}
          <div className="flex items-center justify-between text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
            <span className="tabular-nums">
              Card {(cardIndex % cards.length) + 1} of {cards.length}
              {activeCard.questionId ? ` · Q ${activeCard.questionId}` : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                setShuffled(true);
                setShuffleSeed((s) => s + 1);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle</span>
            </button>
          </div>

          {/* 3D Flip Card */}
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1200 block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] rounded-[30px]"
            aria-label="Flip flashcard"
          >
            <div
              className={`preserve-3d relative min-h-[290px] w-full transition-transform duration-500 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[30px] border border-black/[0.08] bg-white p-7 sm:p-9 shadow-sm dark:border-white/[0.1] dark:bg-[#181B22]">
                <span className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
                  Front · Prompt
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#141413] dark:text-[#F3EFE9]">
                  {activeCard.front}
                </p>
                <p className="text-xs text-[#7B746B] dark:text-[#9D978E]">
                  {activeCard.hint ? `Hint: ${activeCard.hint}` : 'Click card to flip for answer'}
                </p>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[30px] bg-[#141413] p-7 sm:p-9 text-[#FAF8F5] shadow-md dark:bg-[#F3EFE9] dark:text-[#141413]">
                <span className="text-xs font-semibold opacity-70">
                  Back · Answer
                </span>
                <p className="text-base sm:text-lg leading-relaxed font-medium">
                  {activeCard.back}
                </p>
                <p className="text-xs opacity-70">Click card to return to prompt</p>
              </div>
            </div>
          </button>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#F3EFE9]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]"
            >
              {flipped ? 'Show Prompt' : 'Flip Card'}
            </button>

            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((prev) => (prev + 1) % cards.length);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#1B1F27] dark:text-[#F3EFE9]"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && (
        <div className="space-y-5">
          {submitted && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[#141413] px-6 py-5 text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]">
              <div>
                <p className="text-xs font-semibold opacity-75">Quiz Complete</p>
                <p className="font-display text-2xl font-bold tabular-nums">
                  Score: {score} / {quizList.length} (
                  {Math.round((score / Math.max(1, quizList.length)) * 100)}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold hover:bg-white/25 dark:bg-black/10 dark:hover:bg-black/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake Quiz</span>
              </button>
            </div>
          )}

          {quizList.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = submitted && chosen === q.correctIndex;
            const isWrong = submitted && chosen !== undefined && chosen !== q.correctIndex;

            return (
              <section
                key={q.id}
                className="rounded-[24px] border border-black/[0.08] bg-white p-5 sm:p-6 dark:border-white/[0.1] dark:bg-[#181B22]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-data text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
                      Question {idx + 1} · {q.chapterId.toUpperCase()}
                      {q.questionId ? ` · Ref Q ${q.questionId}` : ''}
                    </p>
                    <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                      {q.question}
                    </h3>
                  </div>
                  {submitted && (
                    <span className="shrink-0">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-[#1F8A5B]" />
                      ) : (
                        <XCircle className="h-5 w-5 text-[#B94A52]" />
                      )}
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = chosen === oIdx;
                    let cls =
                      'border-black/[0.08] bg-[#FAF8F5] text-[#2C2925] hover:bg-[#F2EDE6] dark:border-white/[0.08] dark:bg-[#14171D] dark:text-[#D5CFC6]';

                    if (submitted) {
                      if (oIdx === q.correctIndex) {
                        cls =
                          'border-[#1F8A5B] bg-[#E6FAEF] text-[#174A34] font-semibold dark:bg-[#1D352B] dark:text-[#DCF9E9]';
                      } else if (selected && oIdx !== q.correctIndex) {
                        cls =
                          'border-[#B94A52] bg-[#FDECEC] text-[#4D1F24] dark:bg-[#3A2327] dark:text-[#FBE3E4]';
                      }
                    } else if (selected) {
                      cls =
                        'border-[#141413] bg-[#141413] text-[#FAF8F5] font-semibold dark:border-[#F3EFE9] dark:bg-[#F3EFE9] dark:text-[#141413]';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (isCorrect || isWrong || chosen === undefined) && (
                  <p className="mt-4 rounded-xl bg-[#F2EDE6]/70 px-4 py-2.5 text-xs leading-relaxed text-[#3F3B36] dark:bg-[#20242E] dark:text-[#D5CFC6]">
                    <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      Explanation:{' '}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </section>
            );
          })}

          {!submitted && (
            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#7B746B] dark:text-[#9D978E] tabular-nums">
                Answered {Object.keys(answers).length} of {quizList.length}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-transform hover:-translate-y-0.5 dark:bg-[#F3EFE9] dark:text-[#141413]"
              >
                Grade Quiz
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
