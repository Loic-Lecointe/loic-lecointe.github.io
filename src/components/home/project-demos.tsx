"use client";

import { useState } from "react";
import { CheckIcon, LockSimpleIcon } from "@phosphor-icons/react";

import {
  CameraPreview,
  CommunicationPreview,
  CustomPreview,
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

const optionClass =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 text-[0.9375rem] leading-5 transition-colors hover:border-line-strong has-checked:border-accent";
const legendClass = "mb-2 text-sm text-muted";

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
            <label key={name} className={optionClass}>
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

const roles = ["Opérateur", "Administrateur"] as const;
type Role = (typeof roles)[number];

const licensedModules = [
  "Caméras",
  "Graphiques",
  "Réception de données",
] as const;
type LicensedModule = (typeof licensedModules)[number];

// What the logged-in user sees: a screen needs both the right role and the licence.
const screens: readonly {
  name: string;
  module?: LicensedModule;
  adminOnly?: true;
}[] = [
  { name: "Suivi de la production" },
  { name: "Caméras", module: "Caméras" },
  { name: "Graphiques", module: "Graphiques" },
  { name: "Réception de données", module: "Réception de données" },
  { name: "Comptes et licences", adminOnly: true },
];

export function AccessDemo() {
  const [role, setRole] = useState<Role>("Opérateur");
  const [licence, setLicence] = useState<LicensedModule[]>([
    "Caméras",
    "Graphiques",
  ]);

  return (
    <Demo
      instruction="Réglez les droits d’un utilisateur"
      caption="Modèle simplifié, rôles et modules d’exemple"
    >
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <fieldset className="space-y-2">
            <legend className={legendClass}>Rôle</legend>
            {roles.map((name) => (
              <label key={name} className={optionClass}>
                <input
                  type="radio"
                  name="access-role"
                  checked={role === name}
                  onChange={() => setRole(name)}
                  className="size-4 shrink-0 accent-accent"
                />
                {name}
              </label>
            ))}
          </fieldset>
          <fieldset className="space-y-2">
            <legend className={legendClass}>Licence du client</legend>
            {licensedModules.map((name) => (
              <label key={name} className={optionClass}>
                <input
                  type="checkbox"
                  checked={licence.includes(name)}
                  onChange={() =>
                    setLicence((current) =>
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
        </div>

        <div className="rounded-lg bg-white text-[#16233f] dark:bg-[#0e1626] dark:text-white">
          <p className="border-b border-[#dfe3e8] px-3 py-2 text-sm dark:border-line">
            Écran de l’utilisateur
          </p>
          <ul className="space-y-2 p-3 text-sm">
            {screens.map(({ name, module, adminOnly }) => {
              const blocked =
                adminOnly && role !== "Administrateur"
                  ? "Réservé à l’administrateur"
                  : module && !licence.includes(module)
                    ? "Hors licence"
                    : null;
              return (
                <li
                  key={name}
                  className={`flex min-h-11 flex-wrap items-center justify-between gap-x-3 rounded-md px-2.5 py-2 ${
                    blocked
                      ? "border border-dashed border-[#c3cad4] text-[#586377] dark:border-line dark:text-muted"
                      : "bg-[#edf1f7] dark:bg-[#213a5f]"
                  }`}
                >
                  <span className={blocked ? undefined : "font-medium"}>
                    {name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {blocked ? (
                      <LockSimpleIcon aria-hidden="true" className="size-4" />
                    ) : (
                      <CheckIcon aria-hidden="true" className="size-4" />
                    )}
                    {blocked ?? "Accessible"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Demo>
  );
}
