// Questions as native disclosure rows: works without script, searchable in page.
export function FaqList({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="rows">
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold">
            {f.question}
            <svg className="chev size-5 shrink-0" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="soft max-w-[68ch] pb-6">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
