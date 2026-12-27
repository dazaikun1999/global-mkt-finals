import { ContentBlock } from '../types/study';

interface ContentBlocksProps {
  blocks: ContentBlock[];
  compactTables?: boolean;
}

export function ContentBlocks({ blocks, compactTables = false }: ContentBlocksProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        if (block.type === 'paragraph') {
          return (
            <p
              key={idx}
              className={`text-[#2C2925] dark:text-[#DDD7CE] ${
                block.italic ? 'italic text-[#5C5750] dark:text-[#B4AEA4]' : ''
              }`}
            >
              {block.lead && (
                <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                  {block.lead}{' '}
                </strong>
              )}
              {block.text}
            </p>
          );
        }

        if (block.type === 'note') {
          return (
            <p
              key={idx}
              className="rounded-xl bg-[#F2EDE6]/80 px-4 py-3 text-sm italic text-[#4E4942] dark:bg-[#181B22] dark:text-[#C1BBB2]"
            >
              {block.text}
            </p>
          );
        }

        if (block.type === 'list') {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <div key={idx} className="space-y-2">
              {block.heading && (
                <h4 className="font-display text-[15px] font-semibold text-[#141413] dark:text-[#F3EFE9]">
                  {block.heading}
                </h4>
              )}
              <ListTag
                className={`space-y-2 pl-5 text-[#2C2925] dark:text-[#DDD7CE] ${
                  block.ordered ? 'list-decimal' : 'list-disc'
                }`}
              >
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className="pl-1 leading-relaxed">
                    {item.lead && (
                      <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                        {item.lead}{' '}
                      </strong>
                    )}
                    <span>{item.text}</span>
                    {item.subItems && item.subItems.length > 0 && (
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95em] text-[#4A453E] dark:text-[#C7C1B8]">
                        {item.subItems.map((sub, sIdx) => (
                          <li key={sIdx}>
                            {sub.lead && (
                              <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                                {sub.lead}{' '}
                              </strong>
                            )}
                            {sub.text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ListTag>
            </div>
          );
        }

        if (block.type === 'table') {
          return (
            <div key={idx} className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#181B22]">
              {block.caption && (
                <div className="border-b border-black/[0.06] bg-[#F2EDE6]/60 px-4 py-2.5 text-xs font-semibold text-[#5C5750] dark:border-white/[0.08] dark:bg-[#1E222B] dark:text-[#C1BBB2]">
                  {block.caption}
                </div>
              )}
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-black/[0.08] bg-[#FAF8F5] dark:border-white/[0.08] dark:bg-[#14171D]">
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        className={`${
                          compactTables ? 'px-3 py-2' : 'px-4 py-3'
                        } font-display text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="border-b border-black/[0.05] last:border-b-0 odd:bg-white even:bg-[#FAF8F5]/55 dark:border-white/[0.06] dark:odd:bg-[#181B22] dark:even:bg-[#1C2029]/60"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`${
                            compactTables ? 'px-3 py-2' : 'px-4 py-3'
                          } align-top leading-relaxed ${
                            cIdx === 0
                              ? 'font-medium text-[#141413] dark:text-[#F3EFE9]'
                              : 'text-[#3B3731] dark:text-[#CFC9C0]'
                          } font-body tabular-nums`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'matrix') {
          return (
            <div key={idx} className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#181B22]">
              {block.caption && (
                <div className="border-b border-black/[0.06] bg-[#F2EDE6]/60 px-4 py-2.5 text-xs font-semibold text-[#5C5750] dark:border-white/[0.08] dark:bg-[#1E222B] dark:text-[#C1BBB2]">
                  {block.caption}
                </div>
              )}
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-black/[0.08] bg-[#FAF8F5] dark:border-white/[0.08] dark:bg-[#14171D]">
                    <th className="w-[24%] px-4 py-3 font-display text-xs font-semibold text-[#5C5750] dark:text-[#B4AEA4]">
                      {block.cornerLabel}
                    </th>
                    <th className="w-[38%] px-4 py-3 font-display text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      {block.colHeaders[0]}
                    </th>
                    <th className="w-[38%] px-4 py-3 font-display text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      {block.colHeaders[1]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
                    <th className="bg-[#FAF8F5]/70 px-4 py-4 align-top font-display text-xs font-semibold text-[#141413] dark:bg-[#14171D]/70 dark:text-[#F3EFE9]">
                      {block.rowHeaders[0]}
                    </th>
                    {[0, 1].map((cellIdx) => (
                      <td
                        key={cellIdx}
                        className="border-l border-black/[0.05] px-4 py-4 align-top dark:border-white/[0.06]"
                      >
                        <p className="font-display font-semibold text-[#141413] dark:text-[#F3EFE9]">
                          {block.cells[cellIdx].title}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#3B3731] dark:text-[#CFC9C0]">
                          {block.cells[cellIdx].body}
                        </p>
                        {block.cells[cellIdx].examples && (
                          <p className="mt-2 text-xs font-medium text-[#5C5750] dark:text-[#B4AEA4]">
                            Examples: {block.cells[cellIdx].examples}
                          </p>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-[#FAF8F5]/70 px-4 py-4 align-top font-display text-xs font-semibold text-[#141413] dark:bg-[#14171D]/70 dark:text-[#F3EFE9]">
                      {block.rowHeaders[1]}
                    </th>
                    {[2, 3].map((cellIdx) => (
                      <td
                        key={cellIdx}
                        className="border-l border-black/[0.05] px-4 py-4 align-top dark:border-white/[0.06]"
                      >
                        <p className="font-display font-semibold text-[#141413] dark:text-[#F3EFE9]">
                          {block.cells[cellIdx].title}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#3B3731] dark:text-[#CFC9C0]">
                          {block.cells[cellIdx].body}
                        </p>
                        {block.cells[cellIdx].examples && (
                          <p className="mt-2 text-xs font-medium text-[#5C5750] dark:text-[#B4AEA4]">
                            Examples: {block.cells[cellIdx].examples}
                          </p>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
