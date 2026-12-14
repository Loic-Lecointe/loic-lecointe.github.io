// Schematic views: real screenshots of these applications cannot be published.

const box = "rounded-md border bg-card px-3 py-2.5";
const plain = `${box} border-line-strong`;
const highlighted = `${box} border-accent shadow-[inset_3px_0_0_var(--color-accent)]`;
const optional = `${box} border-dashed border-line-strong text-muted`;

type DiagramProps = {
  inputTitle: string;
  input: React.ReactNode;
  outputTitle: string;
  windowTitle: string;
  children: React.ReactNode;
};

function Diagram({
  inputTitle,
  input,
  outputTitle,
  windowTitle,
  children,
}: DiagramProps) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-4 text-sm leading-5 sm:p-6">
      <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1.5fr)]">
        <div>
          <p className="mb-3 text-muted">{inputTitle}</p>
          <div className="space-y-2">{input}</div>
        </div>
        <span
          aria-hidden="true"
          className="rotate-90 text-center text-lg text-muted sm:rotate-0"
        >
          →
        </span>
        <div>
          <p className="mb-3 text-muted">{outputTitle}</p>
          <div className="overflow-hidden rounded-lg border border-line-strong bg-card">
            <p className="border-b border-line px-3 py-2 text-muted">
              {windowTitle}
            </p>
            <div className="grid grid-cols-2 gap-2 p-3">{children}</div>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-[0.8125rem] text-muted">
        Schéma de principe, sans donnée confidentielle
      </figcaption>
    </figure>
  );
}

export function PresalesDiagram() {
  return (
    <Diagram
      inputTitle="Modules réutilisables"
      input={
        <>
          <p className={highlighted}>Communication</p>
          <p className={highlighted}>Caméra</p>
          <p className={optional}>Module à la demande</p>
        </>
      }
      outputTitle="Composée pour un client"
      windowTitle="Application du client"
    >
      <p className={`${highlighted} col-span-2`}>Caméra</p>
      <p className={`${highlighted} col-span-2`}>Communication</p>
      <p className={`${optional} col-span-2`}>Emplacement libre</p>
    </Diagram>
  );
}

export function RivetsDiagram() {
  return (
    <Diagram
      inputTitle="Contrôle en continu"
      input={<p className={plain}>Rivet dans la machine</p>}
      outputTitle="Ce que voit l’opérateur"
      windowTitle="Suivi qualité"
    >
      <p className={plain}>Rivets bons</p>
      <p className={highlighted}>Rivets mauvais</p>
      <p className={`${highlighted} col-span-2`}>
        Classement par type de défaut
      </p>
      <p className={plain}>Graphiques</p>
      <p className={plain}>Vue caméra</p>
    </Diagram>
  );
}
