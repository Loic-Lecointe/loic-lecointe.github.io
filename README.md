# Portfolio de Loïc Lecointe

Portfolio de Loïc Lecointe, développeur front-end et full stack : https://loic-lecointe-portfolio.vercel.app

Il présente mes projets, mon expérience et mes compétences. Deux applications d’entreprise confidentielles y sont montrées sous forme de démonstrations interactives simplifiées.

## Stack technique

- Next.js avec App Router ;
- React ;
- TypeScript en mode strict ;
- Tailwind CSS ;
- `next/og` (image Open Graph générée) et données structurées JSON-LD ;
- GitHub Actions ;
- Vercel.

Après chaque build, `npm run check:links` vérifie que les liens internes (sections, CV) ont bien une cible.

## Déploiement

Le site est déployé sur Vercel :

```text
https://loic-lecointe-portfolio.vercel.app
```

La branche `main` correspond à l’environnement de production.

Les branches de travail et les pull requests génèrent automatiquement des déploiements de prévisualisation.

L’ancienne adresse, https://loic-lecointe.github.io, redirige vers ce site depuis la branche `gh-pages`.

## Prérequis

- Node.js 24 LTS recommandé ;
- Node.js 22.18 ou plus récent temporairement compatible ;
- npm 11.

La version de Node.js utilisée par la CI est indiquée dans le fichier `.nvmrc`.

## Installation

Installer les dépendances à partir du fichier de verrouillage :

```bash
npm ci
```

## Développement

Démarrer le serveur de développement :

```bash
npm run dev
```

L’application est ensuite accessible à l’adresse suivante :

```text
http://localhost:3000
```

## Contrôles de qualité

Exécuter les contrôles individuellement :

```bash
npm run format:check
npm run lint
npm run typecheck
npm run audit:prod
npm run build
npm run check:links
```

Exécuter l’ensemble des contrôles bloquants :

```bash
npm run verify
```

L’audit incluant les outils de développement peut être exécuté séparément :

```bash
npm run audit:all
```

Les alertes temporaires concernant les outils ESLint sont documentées dans :

```text
docs/decisions/0002-audit-dependances-developpement.md
```

## Scripts disponibles

| Commande               | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Démarre le serveur de développement             |
| `npm run build`        | Génère le build de production                   |
| `npm run start`        | Démarre le build de production                  |
| `npm run format`       | Formate les fichiers avec Prettier              |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers |
| `npm run lint`         | Analyse le code avec ESLint                     |
| `npm run typegen`      | Génère les types de routes Next.js              |
| `npm run typecheck`    | Vérifie les types TypeScript                    |
| `npm run audit:prod`   | Audite les dépendances de production            |
| `npm run audit:all`    | Audite toutes les dépendances                   |
| `npm run check:links`  | Vérifie les liens internes du build             |
| `npm run verify`       | Exécute les contrôles bloquants du projet       |

## Intégration continue

La CI GitHub exécute les contrôles suivants sur les pull requests et sur la branche `main` :

- formatage ;
- lint ;
- vérification TypeScript ;
- audit des dépendances de production ;
- build de production ;
- liens internes.

Une pull request ne peut pas être fusionnée si un contrôle obligatoire échoue.

## Historique de l’ancienne version

L’ancien portfolio reste conservé dans Git :

- branche d’archive : `archive/portfolio-v1` ;
- tag de référence : `portfolio-v1-final` ;
- branche `gh-pages` : redirection vers le site actuel.

## Documentation technique

Les principales décisions d’architecture sont documentées dans :

```text
docs/decisions/
```

L’inventaire des anciennes routes et leur redirection se trouvent dans :

```text
docs/migration/anciennes-routes.md
```

## État du projet

Le portfolio est complet.

## CV

La source du CV est `cv/cv.html`. Elle donne deux versions :

| Adresse à ouvrir                         | Version                                      |
| ---------------------------------------- | -------------------------------------------- |
| `cv/cv.html`                             | Développeur full stack (celle du site)       |
| `cv/cv.html#front-end`                   | Développeur front-end                        |
| `cv/cv.html#tel=…` ou `#front-end&tel=…` | La même, avec le numéro de téléphone indiqué |

Ouvrir l’adresse dans Chrome ou Edge et l’imprimer en PDF (format A4, marges : aucune, graphiques d’arrière-plan activés), puis vérifier qu’elle tient sur une seule page. Le site propose `public/cv-loic-lecointe.pdf`, imprimé depuis `cv/cv.html`.

Le numéro de téléphone n’est jamais enregistré dans le dépôt : il n’apparaît que dans les CV envoyés en candidature directe.
