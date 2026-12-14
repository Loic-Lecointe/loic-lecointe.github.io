import { auditStory } from "@/data/experiences";

export function AuditStorySection() {
  return (
    <section
      aria-labelledby="audit-title"
      className="mt-12 bg-surface py-14 lg:mt-16 lg:py-18"
    >
      <div className="container-page">
        <h2
          id="audit-title"
          className="text-[1.75rem] leading-tight tracking-tight lg:text-[2.125rem]"
        >
          D’un audit de stage à une application livrée
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {auditStory.map((step) => (
            <li key={step.period} className="border-t-2 border-accent pt-4">
              <p className="text-[0.9375rem] font-medium">{step.period}</p>
              <p className="mt-2 text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
