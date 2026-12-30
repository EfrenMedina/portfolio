import type { Entry } from "@/lib/data";

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map(({ title, href, meta, description, tech }) => (
        <li key={title} className="border-t border-line py-[18px]">
          <div className="flex items-baseline justify-between gap-4 sm:gap-6">
            <h3>{href ? <a href={href}>{title}</a> : title}</h3>
            {meta && (
              <span className="font-sans text-[13px] leading-[1.4] whitespace-nowrap text-muted sm:text-sm">
                {meta}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[17px] leading-normal text-pretty text-muted">
            {description}
          </p>
          {tech && (
            <p className="mt-2 font-sans text-[13.5px] leading-normal text-muted">
              {tech.join(", ")}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
