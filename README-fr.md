# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Obsolète (2026-12-06)** : Ce plugin est déprécié et masqué des listes par défaut (`dsh.bundle.listedByDefault: false`). Conservé uniquement pour la compatibilité héritée ; les nouveaux utilisateurs doivent migrer vers **`dsh-legal-clause`**.

Contrôlez l'exhaustivité et la cohérence interne des registres de positions contractuelles via un jeu de règles versionné (CS-001…CS-007) avant négociation.

![Carte outil dsh-contract-stance](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Aperçu

`dsh-contract-stance` est un plugin local en lecture seule pour DeepSeek Harness (DSH) destiné aux directions juridiques et gestionnaires de contrats. Il vérifie les registres JSON/YAML de positions contractuelles selon `rules/contract-stance.yaml` pour repérer texte de clause manquant, libellés de position ou de risque hors vocabulaire, clauses incontournables sans repli ni responsable, doublons de numéros, en-têtes manquants et marqueurs résiduels.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Tester avec l'échantillon fourni

Saisissez dans le chat DeepSeek Harness :

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Ou exécutez le script fourni :

```bash
node samples/quickstart/run.mjs
```

Le plugin évalue `samples/quickstart/input/CS-001-unsafe.json` et renvoie les écarts (1 `warn`, `skipped: 2`) ainsi que `reportJson`.

![Exemple de démarrage rapide dsh-contract-stance](docs/assets/quickstart.png)

## Fonctionnalités clés

- **7 règles de cohérence (CS-001…CS-007)** : Contrôle texte de clause, vocabulaires de position et de risque, repli et responsable des clauses impératives, unicité des numéros, en-têtes et marqueurs de modèle.
- **Double entrée en lecture seule** : `contract_stance` accepte un chemin local `file` ou un texte JSON/YAML `material` et échoue explicitement si les deux sont absents.
- **Aucun passage silencieux** : `CS-002` (positions) et `CS-003` (risques) sont vides par défaut et signalent `skipped` jusqu'à configuration.
- **Sévérités plafonnées et avertissement** : Toutes les règles plafonnent à `warn` ou `info`, avec un avertissement obligatoire sur chaque rapport.

## Fonctionnement

Exécuté localement en ESM lecture seule sans réseau ni LLM : évalue `CS-001…CS-007` et produit `markdown` et `reportJson` avec `id`, `locator` et références stables.

![Flux de travail dsh-contract-stance](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `contract_stance` | R0 (Lecture seule) | Évalue un registre de positions contractuelles (`file` ou `material`) avec CS-001…CS-007 et renvoie des rapports Markdown + JSON |

Voir [docs/configuration.md](docs/configuration.md) pour les 7 règles et paramètres (`values`, `conditionValues`, `terms`).

## Configuration

Prêt à l'emploi avec `rules/contract-stance.yaml`. Surchargez `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (défaut `120000`) dans `cordis.patch.yml`. Détails complets dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, autorisations et limitations connues

- **Hors ligne et lecture seule** : Ne modifie jamais les sources, n'écrit rien sur disque et n'effectue aucune requête réseau.
- **Contrôle de registre uniquement** : Ne porte pas de jugement juridique ou commercial et exclut volontairement le calcul des délais de prescription.
- **Statut déprécié** : Déprécié le 2026-12-06 ; migrez vos nouveaux flux vers `dsh-legal-clause`.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Vérificateur de règles hors ligne en lecture seule

## Extensions et utilisation avancée

- Renseignez `values` pour `CS-002` et `CS-003` dans `rules/contract-stance.yaml` afin d'activer vos vocabulaires internes.
- Migrez vers `dsh-legal-clause` pour une maintenance active.

## FAQ

**Q : Pourquoi ce plugin est-il masqué des listes par défaut ?**
R : Il a été déprécié le 2026-12-06 (`listedByDefault: false`) ; utilisez `dsh-legal-clause` pour les nouveaux flux.

**Q : Pourquoi `CS-002` et `CS-003` sont-elles `skipped` par défaut ?**
R : Elles nécessitent les vocabulaires de position et de risque (`values`) de votre organisation, livrés vides jusqu'à configuration.

**Q : Détermine-t-il si une clause enfreint le Code civil ?**
R : Non, il vérifie uniquement l'exhaustivité et la cohérence interne du registre.

## Écosystème et interopérabilité

- **Remplaçant recommandé** : `dsh-legal-clause`.
- Membre du pack de domaine `legal` dans `dsh-check-pack`.
- Parcourez tous les plugins PerryLink dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Sous licence [Apache-2.0](LICENSE).
