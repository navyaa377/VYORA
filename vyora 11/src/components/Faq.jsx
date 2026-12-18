export default function Faq({ items }) {
  return (
    <div className="divide-y divide-sand rounded-card bg-white shadow-soft">
      {items.map(([q, a]) => (
        <details key={q} className="group p-5">
          <summary className="cursor-pointer list-none font-medium marker:content-none">{q}</summary>
          <p className="mt-3 text-sm text-charcoal/80">{a}</p>
        </details>
      ))}
    </div>
  );
}
