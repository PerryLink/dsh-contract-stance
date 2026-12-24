# dsh-contract-stance

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

> **Obsoleto (2026-12-06)**: Este complemento está obsoleto y oculto de las listas de paquetes predeterminadas (`dsh.bundle.listedByDefault: false`). Se mantiene únicamente por compatibilidad heredada; los nuevos usuarios deben migrar a **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)**.

Verifique la integridad y consistencia interna de los registros de postura de cláusulas contractuales frente a un paquete de reglas versionado (CS-001…CS-007) antes de negociar.

![dsh-contract-stance tool card](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Descripción general

`dsh-contract-stance` es un complemento verificador local de solo lectura de DeepSeek Harness (DSH) para asesores legales y gestores de contratos. Analiza registros JSON/YAML de postura contractual frente a `rules/contract-stance.yaml` para señalar texto de cláusula faltante, etiquetas de postura o riesgo fuera de vocabulario, cláusulas obligatorias sin plan de respaldo ni responsable, números duplicados, encabezados faltantes y marcadores pendientes.

## Inicio rápido

### 1. Instalar el complemento

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Ejecutar con el ejemplo incluido

Pregunte en el chat de DeepSeek Harness:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

O ejecute el script incluido:

```bash
node samples/quickstart/run.mjs
```

El complemento evalúa `samples/quickstart/input/CS-001-unsafe.json` y devuelve los hallazgos (1 `warn`, `skipped: 2`) más `reportJson` estructurado.

![dsh-contract-stance quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **7 reglas de consistencia de registro (CS-001…CS-007)**: Verifica extracción de texto de cláusulas, vocabularios de postura y nivel de riesgo, campos de respaldo y responsable en cláusulas obligatorias, unicidad de ID, encabezados de contrato/partes y marcadores de plantilla.
- **Entrada dual de solo lectura**: `contract_stance` acepta una ruta `file` local o `material` en línea (JSON/YAML) y falla explícitamente si ambos se omiten.
- **Sin aprobados silenciosos**: `CS-002` (valores de postura) y `CS-003` (valores de riesgo) vienen vacíos e informan `skipped` hasta configurarse.
- **Control de redacción y severidades limitadas**: Todas las reglas se limitan a `warn` o `info`, con un descargo de responsabilidad obligatorio en cada informe.

## Cómo funciona

Ejecutándose localmente como ESM de solo lectura sin red ni llamadas LLM, el complemento evalúa `CS-001…CS-007` y genera `markdown` y `reportJson` con IDs de hallazgo estables, localizadores y citas de reglas.

![dsh-contract-stance workflow](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `contract_stance` | R0 (Solo lectura) | Evalúa registros de postura contractual (`file` o `material`) frente a CS-001…CS-007 y devuelve informes Markdown + JSON |

Consulte [docs/configuration.md](docs/configuration.md) para las 7 reglas, parámetros por regla (`values`, `conditionValues`, `terms`) y notas de citas.

## Configuración

Funciona de inmediato con `rules/contract-stance.yaml`. Anule `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (valor predeterminado `120000`) en `cordis.patch.yml`. Los detalles completos están en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: Nunca modifica registros de origen, no escribe archivos, no realiza llamadas de red y mantiene los términos confidenciales localmente.
- **Solo verificación de registro**: No evalúa validez legal, aceptabilidad comercial ni cómputo de plazos de prescripción.
- **Estado obsoleto**: Obsoleto desde 2026-12-06; migre nuevos flujos a [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Verificador de reglas de solo lectura sin conexión
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,675** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-contract-stance); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Complete `CS-002` (`[坚持, 可谈, 接受, 须删除]`) y `CS-003` (`[高, 中, 低]`) en `rules/contract-stance.yaml` para activar verificaciones institucionales.
- Migre a [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) para mantenimiento activo.

## Preguntas frecuentes

**P: ¿Por qué este complemento está oculto en las listas predeterminadas?**
R: Fue declarado obsoleto el 2026-12-06 (`listedByDefault: false`); use [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) para nuevos flujos.

**P: ¿Por qué `CS-002` y `CS-003` se omiten de forma predeterminada?**
R: Ambos requieren los vocabularios institucionales de postura y riesgo (`values`), que vienen vacíos hasta configurarse.

**P: ¿Juzga si una cláusula infringe el Código Civil?**
R: No. Solo verifica la integridad y consistencia interna de su registro de postura.

## Ecosistema e interoperabilidad

- **Reemplazo recomendado**: [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).
- Forma parte del paquete de dominio `legal` en [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Explore los 99 complementos DSH de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Bajo licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
