# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Veraltet (2026-12-06)**: Dieses Plugin ist als veraltet markiert und in Standardlisten ausgeblendet (`dsh.bundle.listedByDefault: false`). Es bleibt nur aus Kompatibilitätsgründen erhalten; neue Nutzer sollten zu **`dsh-legal-clause`** migrieren.

Prüft Vertragsklausel-Positionsregister vor Verhandlungen anhand eines versionierten Regelpakets (CS-001…CS-007) auf Vollständigkeit und interne Konsistenz.

![dsh-contract-stance Werkzeugkarte](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Überblick

`dsh-contract-stance` ist ein lokales, schreibgeschütztes DeepSeek-Harness-(DSH)-Plugin für Rechtsabteilungen und Vertragsmanager. Es prüft JSON/YAML-Vertragspositionsregister gegen `rules/contract-stance.yaml` auf fehlenden Klauseltext, unzulässige Positions- oder Risikokennzeichnungen, Pflichtklauseln ohne Rückfallposition oder Verantwortlichen, doppelte Klauselnummern, fehlende Kopfdaten und verbliebene Platzhalter.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Mit dem mitgelieferten Beispiel testen

Geben Sie im DeepSeek-Harness-Chat ein:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Oder starten Sie das mitgelieferte Skript:

```bash
node samples/quickstart/run.mjs
```

Wertet `samples/quickstart/input/CS-001-unsafe.json` aus und liefert Treffer (1 `warn`, `skipped: 2`) samt strukturiertem `reportJson`.

![dsh-contract-stance Schnellstart-Beispiel](docs/assets/quickstart.png)

## Kernfunktionen

- **7 Konsistenzregeln (CS-001…CS-007)**: Prüft Klauseltext, Positions- und Risikovokabulare, Rückfallposition & Verantwortlichen bei Pflichtklauseln, eindeutige Klausel-IDs, Kopfdaten und Vorlagen-Platzhalter.
- **Doppelter Lese-Eingang**: `contract_stance` akzeptiert entweder einen lokalen Pfad `file` oder Inline-JSON/YAML `material` und meldet einen klaren Fehler, wenn beides fehlt.
- **Kein stilles Durchwinken**: `CS-002` (Positionen) und `CS-003` (Risiken) sind leer ausgeliefert und melden bis zur Konfiguration `skipped`.
- **Gedeckelte Schweregrade & Hinweis**: Alle Regeln sind auf `warn` oder `info` begrenzt; jeder Bericht enthält einen Pflicht-Haftungsausschluss.

## Funktionsweise

Läuft rein lokal als schreibgeschütztes ESM ohne Netzwerk- oder LLM-Aufrufe, wertet `CS-001…CS-007` aus und liefert `markdown` sowie `reportJson` mit stabilen `id`-, `locator`- und Regelverweisen.

![dsh-contract-stance Arbeitsablauf](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Befehle, Werkzeuge und Oberfläche

| Werkzeug | Risikostufe | Zweck |
|---|---|---|
| `contract_stance` | R0 (Nur Lesen) | Prüft Vertragspositionsregister (`file` oder `material`) gegen CS-001…CS-007 und liefert Markdown- und JSON-Berichte |

Details zu allen 7 Regeln und Parametern (`values`, `conditionValues`, `terms`) siehe [docs/configuration.md](docs/configuration.md).

## Konfiguration

Läuft standardmäßig mit `rules/contract-stance.yaml`. Überschreiben Sie `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` oder `timeoutMs` (Standard `120000`) in `cordis.patch.yml`. Vollständige Referenz in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Offline und schreibgeschützt**: Ändert keine Quelldateien, schreibt nichts auf Datenträger und führt keine Netzwerkaufrufe aus.
- **Nur Registerprüfung**: Trifft keine rechtlichen oder geschäftlichen Urteile und schließt Verjährungsfristen-Arithmetik bewusst aus.
- **Veraltet-Status**: Seit 2026-12-06 veraltet; migrieren Sie neue Abläufe auf `dsh-legal-clause`.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst für `0.4.1-alpha.1` PTC-Standardmodus) · Node.js `^24.22.3 || >=26.13.1` · Lokaler schreibgeschützter Regelprüfer

## Erweiterungen und fortgeschrittene Nutzung

- Pflegen Sie `values` für `CS-002` und `CS-003` in `rules/contract-stance.yaml` für unternehmensspezifische Vokabulare.
- Migrieren Sie für aktive Wartung zu `dsh-legal-clause`.

## FAQ

**F: Warum erscheint dieses Plugin nicht in der Standardliste?**
A: Es wurde am 2026-12-06 als veraltet markiert (`listedByDefault: false`); nutzen Sie `dsh-legal-clause` für neue Abläufe.

**F: Warum sind `CS-002` und `CS-003` standardmäßig `skipped`?**
A: Beide benötigen unternehmensspezifische Positions- und Risikovokabulare (`values`), die bis zur Konfiguration leer bleiben.

**F: Prüft es, ob eine Klausel gegen das Zivilgesetzbuch verstößt?**
A: Nein, es prüft ausschließlich Vollständigkeit und interne Konsistenz Ihres Positionsregisters.

## Ökosystem und Interoperabilität

- **Empfohlener Nachfolger**: `dsh-legal-clause`.
- Teil des Domänenpakets `legal` in `dsh-check-pack`.
- Alle PerryLink-Plugins finden Sie in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` aus.

Lizenziert unter [Apache-2.0](LICENSE).
