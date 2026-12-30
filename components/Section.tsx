export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 sm:mt-14">
      <h2 className="mb-3.5 text-[23px] leading-[1.4] font-semibold tracking-[-0.015em] text-strong">
        {title}
      </h2>
      {children}
    </section>
  );
}
