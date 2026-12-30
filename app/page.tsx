import { EntryList } from "@/components/EntryList";
import { Section } from "@/components/Section";
import { education, experience, links, profile, projects, skills } from "@/lib/data";

export default function Home() {
  return (
    <main className="mx-auto max-w-[648px] px-5 pt-12 pb-16 sm:px-6 sm:pt-22 sm:pb-24">
      <h1 className="mb-6 text-[34px] leading-[1.15] font-semibold tracking-[-0.02em] text-balance text-strong sm:mb-8 sm:text-[40px]">
        {profile.name}
      </h1>
      <div className="space-y-5">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Section title="Education">
        <EntryList entries={education} />
      </Section>

      <Section title="Experience">
        <EntryList entries={experience} />
      </Section>

      <Section title="Projects">
        <EntryList entries={projects} />
      </Section>

      <Section title="Skills">
        <dl>
          {skills.map(({ category, items }) => (
            <div
              key={category}
              className="border-t border-line py-3 sm:grid sm:grid-cols-[120px_1fr] sm:gap-4"
            >
              <dt className="text-muted">{category}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Contact">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </div>
      </Section>
    </main>
  );
}
