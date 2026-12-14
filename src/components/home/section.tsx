type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="container-page scroll-mt-16 pt-16 lg:pt-22"
    >
      <h2
        id={`${id}-title`}
        className="mb-6 text-[1.75rem] leading-tight tracking-tight lg:mb-10 lg:text-[2.125rem]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
