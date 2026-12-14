type SectionProps = {
  id: string;
  title: string;
  lead: string;
  tone: "white" | "tinted";
  children: React.ReactNode;
};

export function Section({ id, title, lead, tone, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 py-18 lg:py-28 ${tone === "white" ? "bg-card" : "bg-surface"}`}
    >
      <div className="container-page">
        <h2
          id={`${id}-title`}
          className="text-[2.25rem] leading-tight tracking-tight lg:text-[3.25rem]"
        >
          {title}
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-lg leading-7 text-body lg:mb-14 lg:text-xl lg:leading-8">
          {lead}
        </p>
        {children}
      </div>
    </section>
  );
}
