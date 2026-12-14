"use client";

import { useState } from "react";

import {
  CameraPreview,
  CommunicationPreview,
  CustomPreview,
  Rivet,
  type Defect,
} from "@/components/home/project-art";

// Small interactive models: real screenshots of these applications cannot be published.

type DemoProps = {
  instruction: string;
  caption: string;
  children: React.ReactNode;
};

function Demo({ instruction, caption, children }: DemoProps) {
  return (
    <figure className="dark-panel rounded-xl bg-card p-4 text-ink sm:p-6">
      <p className="mb-4 font-medium">{instruction}</p>
      {children}
      <figcaption className="mt-5 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

const modules = [
  { name: "Caméra", preview: <CameraPreview /> },
  { name: "Communication", preview: <CommunicationPreview /> },
  { name: "Module sur mesure", preview: <CustomPreview /> },
];

export function PresalesDemo() {
  const [selected, setSelected] = useState(["Caméra", "Communication"]);

  return (
    <Demo
      instruction="Composez l’application d’un client"
      caption="Modèle simplifié, sans donnée confidentielle"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <fieldset className="space-y-2">
          <legend className="sr-only">Modules à inclure</legend>
          {modules.map(({ name }) => (
            <label
              key={name}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 text-[0.9375rem] leading-5 transition-colors hover:border-line-strong has-checked:border-accent"
            >
              <input
                type="checkbox"
                checked={selected.includes(name)}
                onChange={() =>
                  setSelected((current) =>
                    current.includes(name)
                      ? current.filter((item) => item !== name)
                      : [...current, name],
                  )
                }
                className="size-4 shrink-0 accent-accent"
              />
              {name}
            </label>
          ))}
        </fieldset>

        <div className="min-h-72 rounded-lg bg-white text-[#16233f] dark:bg-[#0e1626] dark:text-white">
          <p className="border-b border-[#dfe3e8] px-3 py-2 text-sm dark:border-line">
            Application du client
          </p>
          <div className="space-y-2 p-3">
            {selected.length === 0 && (
              <p className="text-sm text-[#586377] dark:text-muted">
                Choisissez au moins un module.
              </p>
            )}
            {modules
              .filter(({ name }) => selected.includes(name))
              .map(({ name, preview }) => (
                <div
                  key={name}
                  className="rounded-md bg-[#edf1f7] p-2 text-sm transition-opacity duration-200 dark:bg-[#213a5f] starting:opacity-0"
                >
                  <p className="mb-1.5">{name}</p>
                  {preview}
                </div>
              ))}
          </div>
        </div>
      </div>
    </Demo>
  );
}

const rivets: readonly (Defect | null)[] = [
  null,
  null,
  "tige tordue",
  null,
  null,
  "tête fissurée",
  null,
  null,
  null,
  "tête décentrée",
];

const defectCount = rivets.filter(Boolean).length;

export function RivetsDemo() {
  const [checked, setChecked] = useState<readonly number[]>([]);

  const last = checked.at(-1);
  const found = checked.filter((index) => rivets[index]).length;

  let message = `${defectCount} rivets sur ${rivets.length} ont un défaut.`;
  if (found === defectCount) {
    message = `Les ${defectCount} défauts sont trouvés.`;
  } else if (last !== undefined) {
    message = rivets[last]
      ? `Rivet mauvais : ${rivets[last]}.`
      : "Celui-ci est bon.";
  }

  return (
    <Demo
      instruction="Trouvez les rivets mauvais"
      caption="Modèle simplifié, défauts d’exemple"
    >
      <ul className="grid grid-cols-5 gap-2">
        {rivets.map((defect, index) => {
          const isChecked = checked.includes(index);
          return (
            <li key={index}>
              <button
                type="button"
                aria-pressed={isChecked}
                aria-label={`Rivet ${index + 1}, ${defect ?? "aspect normal"}`}
                onClick={() =>
                  !isChecked && setChecked((current) => [...current, index])
                }
                className={`w-full cursor-pointer rounded-lg border py-3 transition-colors ${
                  !isChecked
                    ? "border-line hover:border-line-strong"
                    : defect
                      ? "border-accent bg-accent/20"
                      : "border-line opacity-40"
                }`}
              >
                <Rivet defect={defect} />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex min-h-22 flex-wrap content-start items-center justify-between gap-x-4 sm:min-h-11">
        <p role="status">{message}</p>
        {checked.length > 0 && (
          <button
            type="button"
            onClick={() => setChecked([])}
            className="min-h-11 cursor-pointer underline decoration-accent underline-offset-4"
          >
            Recommencer
          </button>
        )}
      </div>
    </Demo>
  );
}
