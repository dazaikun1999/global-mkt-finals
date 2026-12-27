import { useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { ALL_TABLES, CHAPTERS } from '../data';
import { ChapterId, ExamTableEntry } from '../types/study';

export function ExamTablesHub() {
  const [filter, setFilter] = useState<'all' | ChapterId>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const filteredTables = ALL_TABLES.filter((tbl) => {
    if (filter !== 'all' && tbl.chapterId !== filter) return false;
    if (!normalized) return true;
    const blob = [
      tbl.title,
      tbl.subtitle || '',
      tbl.questionId,
      tbl.headers.join(' '),
      tbl.rows.flat().join(' '),
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(normalized);
  });

  const handleCopy = async (tbl: ExamTableEntry) => {
    const tsv = [tbl.headers.join('\t'), ...tbl.rows.map((r) => r.join('\t'))].join('\n');
    try {
      await navigator.clipboard.writeText(tsv);
      setCopiedId(tbl.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === tbl.id ? null : prev)), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  return (
    <div className="space-y-7 animate-view-enter">
      <header className="space-y-2.5">
        <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E] tabular-nums">
          Exam Tables Hub · {ALL_TABLES.length} structured comparison tables
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9]">
          Exam Tables Hub
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[#5C5750] dark:text-[#B9B3A9]">
          Side-by-side textbook comparisons, tariff structures, FDI examples, and Asian corporate networks ready to copy into notes.
        </p>
      </header>

      {/* Search + filter pills */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B746B]"
            strokeWidth={1.9}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tables (e.g. Table 8-4, NUMMI, Keiretsu)…"
            className="w-full rounded-full border border-black/[0.08] bg-white py-2.5 pl-10 pr-4 text-sm text-[#141413] placeholder:text-[#8E877E] focus:border-[#141413] focus:outline-none dark:border-white/[0.1] dark:bg-[#181B22] dark:text-[#F3EFE9]"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
              filter === 'all'
                ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
            }`}
          >
            All ({ALL_TABLES.length})
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setFilter(ch.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                filter === ch.id
                  ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#F3EFE9] dark:text-[#141413]'
                  : 'bg-[#F2EDE6] text-[#49443D] dark:bg-[#1B1F27] dark:text-[#CFC9C0]'
              }`}
            >
              Ch {ch.number} ({ch.isStub ? 'Part 2' : ch.tables.length})
            </button>
          ))}
        </div>
      </div>

      {/* Tables */}
      {filteredTables.length === 0 ? (
        <div className="rounded-2xl border border-black/[0.08] bg-white p-8 text-center text-sm text-[#7B746B] dark:border-white/[0.1] dark:bg-[#181B22] dark:text-[#9D978E]">
          No tables match your search. Try clearing the search box or switching to All.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredTables.map((tbl) => {
            const copied = copiedId === tbl.id;
            return (
              <section
                key={tbl.id}
                className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#181B22]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.06] bg-[#FAF8F5] px-5 py-4 dark:border-white/[0.08] dark:bg-[#14171E]">
                  <div>
                    <p className="font-mono-data text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
                      Q {tbl.questionId}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                      {tbl.title}
                    </h2>
                    {tbl.subtitle && (
                      <p className="mt-0.5 text-xs text-[#5C5750] dark:text-[#B4AEA4]">
                        {tbl.subtitle}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(tbl)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-medium text-[#141413] shadow-sm transition-colors hover:bg-[#F2EDE6] dark:bg-[#232833] dark:text-[#F3EFE9] dark:hover:bg-[#2C3240]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#1F8A5B]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Table'}</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-black/[0.08] dark:border-white/[0.08]">
                        {tbl.headers.map((h, idx) => (
                          <th
                            key={idx}
                            className="px-5 py-3 font-display text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b border-black/[0.05] last:border-b-0 odd:bg-white even:bg-[#FAF8F5]/60 dark:border-white/[0.06] dark:odd:bg-[#181B22] dark:even:bg-[#1C2029]/60"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-5 py-3.5 align-top leading-relaxed tabular-nums ${
                                cIdx === 0
                                  ? 'font-semibold text-[#141413] dark:text-[#F3EFE9]'
                                  : 'text-[#3B3731] dark:text-[#CFC9C0]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {tbl.footnote && (
                  <p className="border-t border-black/[0.06] bg-[#FAF8F5]/70 px-5 py-3 text-xs italic text-[#5C5750] dark:border-white/[0.08] dark:bg-[#14171E]/70 dark:text-[#B4AEA4]">
                    {tbl.footnote}
                  </p>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
