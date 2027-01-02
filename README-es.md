# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Obsoleto (2026-12-06)**: Este complemento está obsoleto y oculto en los listados predeterminados (`dsh.bundle.listedByDefault: false`). Se conserva solo por compatibilidad heredada; los nuevos usuarios deben migrar a **`dsh-legal-clause`**.

Verifica la integridad y coherencia interna de registros de postura de cláusulas contractuales con un paquete de reglas versionado (CS-001…CS-007) antes de la negociación.

![Tarjeta de herramienta dsh-contract-stance](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Descripción general

`dsh-contract-stance` es un complemento local y de solo lectura de DeepSeek Harness (DSH) para equipos legales y gestores de contratos. Analiza registros JSON/YAML de postura contractual mediante `rules/contract-stance.yaml` para señalar texto de cláusula ausente, etiquetas de postura o riesgo fuera de vocabulario, cláusulas irrenunciables sin línea de repliegue ni responsable, números de cláusula duplicados, encabezados incompletos y marcadores residuales.

## Inicio rápido

### 1. Instalar el complemento

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Probar con la muestra incluida

Escribe en el chat de DeepSeek Harness:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

O ejecuta el script incluido:

```bash
node samples/quickstart/run.mjs
```

Evalúa `samples/quickstart/input/CS-001-unsafe.json` y devuelve los hallazgos (1 `warn`, `skipped: 2`) junto con `reportJson` estructurado.

![Ejemplo de inicio rápido de dsh-contract-stance](docs/assets/quickstart.png)

## Capacidades principales

- **7 reglas de coherencia (CS-001…CS-007)**: Comprueba texto de cláusula, vocabularios de postura y riesgo, repliegue y responsable en cláusulas obligatorias, unicidad de IDs, encabezados y marcadores de plantilla.
- **Entrada dual de solo lectura**: `contract_stance` acepta ruta local `file` o texto JSON/YAML en línea `material` y falla explícitamente si faltan ambos.
- **Sin aprobaciones silenciosas**: `CS-002` (postura) y `CS-003` (riesgo) vienen vacías y reportan `skipped` hasta configurarse.
- **Severidades acotadas y descargo**: Todas las reglas tienen tope en `warn` o `info`, con descargo obligatorio en cada informe.

## Cómo funciona

Se ejecuta localmente como ESM de solo lectura sin red ni LLM: evalúa `CS-001…CS-007` y genera `markdown` y `reportJson` con `id`, `locator` y referencias de regla estables.

![Flujo de trabajo de dsh-contract-stance](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `contract_stance` | R0 (Solo lectura) | Evalúa registros de postura contractual (`file` o `material`) con CS-001…CS-007 y devuelve informes Markdown + JSON |

Consulta [docs/configuration.md](docs/configuration.md) para ver las 7 reglas y parámetros (`values`, `conditionValues`, `terms`).

## Configuración

Funciona de fábrica con `rules/contract-stance.yaml`. Puedes sobrescribir `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (por defecto `120000`) en `cordis.patch.yml`. Más detalles en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin conexión y solo lectura**: No modifica archivos fuente, no escribe en disco y no realiza peticiones de red.
- **Solo verificación de registro**: No emite dictámenes legales ni comerciales y excluye deliberadamente aritmética de plazos de prescripción.
- **Estado obsoleto**: Obsoleto desde el 2026-12-06; migra los nuevos flujos a `dsh-legal-clause`.

## Compatibilidad

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo PTC por defecto de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador de reglas local de solo lectura

## Extensiones y uso avanzado

- Completa `values` de `CS-002` y `CS-003` en `rules/contract-stance.yaml` para activar el vocabulario institucional.
- Migra a `dsh-legal-clause` para mantenimiento activo.

## FAQ

**P: ¿Por qué no aparece este complemento en los listados predeterminados?**
R: Porque quedó obsoleto el 2026-12-06 (`listedByDefault: false`); usa `dsh-legal-clause` en nuevos flujos.

**P: ¿Por qué `CS-002` y `CS-003` aparecen como `skipped` por defecto?**
R: Requieren los vocabularios de postura y riesgo (`values`) de tu organización, que se entregan vacíos hasta configurarse.

**P: ¿Determina si una cláusula infringe el Código Civil?**
R: No, solo comprueba la integridad y coherencia interna del registro de postura.

## Ecosistema e interoperabilidad

- **Reemplazo recomendado**: `dsh-legal-clause`.
- Forma parte del paquete de dominio `legal` en `dsh-check-pack`.
- Explora todos los complementos de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Distribuido bajo licencia [Apache-2.0](LICENSE).
