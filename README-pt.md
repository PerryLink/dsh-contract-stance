# dsh-contract-stance

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

> **Descontinuado (2026-12-06)**: Este plugin está descontinuado e oculto das listagens padrão de pacotes (`dsh.bundle.listedByDefault: false`). Mantido apenas para compatibilidade legada; novos usuários devem migrar para **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)**.

Verifique a completude e consistência interna dos registros de postura de cláusulas contratuais contra um pacote de regras versionado (CS-001…CS-007) antes da negociação.

![dsh-contract-stance tool card](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Visão geral

`dsh-contract-stance` é um plugin verificador local somente leitura do DeepSeek Harness (DSH) para assessores jurídicos e gestores de contratos. Ele analisa registros JSON/YAML de postura contratual contra `rules/contract-stance.yaml` para sinalizar texto de cláusula ausente, rótulos de postura ou risco fora do vocabulário, cláusulas obrigatórias sem plano alternativo ou responsável, números duplicados, cabeçalhos ausentes e marcadores pendentes.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Executar com o exemplo incluído

Pergunte no chat do DeepSeek Harness:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Ou execute o script incluído:

```bash
node samples/quickstart/run.mjs
```

O plugin avalia `samples/quickstart/input/CS-001-unsafe.json` e retorna os achados (1 `warn`, `skipped: 2`) mais `reportJson` estruturado.

![dsh-contract-stance quickstart example](docs/assets/quickstart.png)

## Principais recursos

- **7 regras de consistência de registro (CS-001…CS-007)**: Verifica extração de texto de cláusulas, vocabulários de postura e nível de risco, campos de alternativa e responsável em cláusulas obrigatórias, unicidade de ID, cabeçalhos de contrato/partes e marcadores de modelo.
- **Entrada dupla somente leitura**: `contract_stance` aceita um caminho `file` local ou `material` inline (JSON/YAML) e falha explicitamente se ambos forem omitidos.
- **Sem aprovações silenciosas**: `CS-002` (valores de postura) e `CS-003` (valores de risco) vêm vazios e reportam `skipped` até serem configurados.
- **Guarda de redação e severidades limitadas**: Todas as regras se limitam a `warn` ou `info`, com aviso obrigatório em todo relatório.

## Como funciona

Executando localmente como ESM somente leitura sem rede ou chamadas LLM, o plugin avalia `CS-001…CS-007` e emite `markdown` e `reportJson` com IDs de achado estáveis, localizadores e citações de regras.

![dsh-contract-stance workflow](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `contract_stance` | R0 (Somente leitura) | Avalia registros de postura contratual (`file` ou `material`) contra CS-001…CS-007 e retorna relatórios Markdown + JSON |

Consulte [docs/configuration.md](docs/configuration.md) para todas as 7 regras, parâmetros por regra (`values`, `conditionValues`, `terms`) e notas de citação.

## Configuração

Funciona imediatamente com `rules/contract-stance.yaml`. Substitua `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Nunca modifica registros de origem, não grava arquivos, não faz chamadas de rede e mantém termos confidenciais localmente.
- **Apenas verificação de registro**: Não avalia validade jurídica, aceitabilidade comercial ou contagem de prazos prescricionais.
- **Status descontinuado**: Descontinuado em 2026-12-06; migre novos fluxos para [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Verificador de regras offline somente leitura
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,675** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-contract-stance); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Preencha `CS-002` (`[坚持, 可谈, 接受, 须删除]`) e `CS-003` (`[高, 中, 低]`) em `rules/contract-stance.yaml` para ativar verificações institucionais.
- Migre para [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) para manutenção ativa.

## Perguntas frequentes

**P: Por que este plugin está oculto nas listagens padrão?**
R: Ele foi descontinuado em 2026-12-06 (`listedByDefault: false`); use [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) para novos fluxos.

**P: Por que `CS-002` e `CS-003` são ignorados por padrão?**
R: Ambos exigem os vocabulários institucionais de postura e risco (`values`), que vêm vazios até serem configurados.

**P: Ele julga se uma cláusula viola o Código Civil?**
R: Não. Ele apenas verifica a completude e consistência interna do seu registro de postura.

## Ecossistema e interoperabilidade

- **Substituição recomendada**: [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).
- Parte do pacote de domínio `legal` em [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Navegue por todos os 99 plugins DSH da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
