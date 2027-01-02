# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Descontinuado (2026-12-06)**: Este plugin está descontinuado e oculto nas listagens padrão (`dsh.bundle.listedByDefault: false`). Mantido apenas para compatibilidade legada; novos usuários devem migrar para **`dsh-legal-clause`**.

Verifique registros de postura de cláusulas contratuais quanto à completude e consistência interna com um pacote versionado de regras (CS-001…CS-007) antes da negociação.

![Cartão da ferramenta dsh-contract-stance](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Visão geral

`dsh-contract-stance` é um plugin local e somente leitura do DeepSeek Harness (DSH) para equipes jurídicas e gestores de contratos. Analisa registros JSON/YAML de postura contratual com `rules/contract-stance.yaml` para apontar ausência de texto da cláusula, rótulos fora do vocabulário, cláusulas obrigatórias sem alternativa ou responsável, números duplicados, cabeçalhos ausentes e placeholders residuais.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. Executar com a amostra incluída

Digite no chat do DeepSeek Harness:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Ou execute o script incluído:

```bash
node samples/quickstart/run.mjs
```

O plugin avalia `samples/quickstart/input/CS-001-unsafe.json` e retorna os achados (1 `warn`, `skipped: 2`) além do `reportJson` estruturado.

![Exemplo de início rápido do dsh-contract-stance](docs/assets/quickstart.png)

## Principais recursos

- **7 regras de consistência (CS-001…CS-007)**: Verifica texto da cláusula, vocabulários de postura e risco, alternativa e responsável para cláusulas obrigatórias, unicidade de IDs, cabeçalhos e placeholders.
- **Entrada dupla somente leitura**: `contract_stance` aceita caminho local `file` ou texto JSON/YAML inline `material`, falhando explicitamente se ambos estiverem ausentes.
- **Sem aprovação silenciosa**: `CS-002` (postura) e `CS-003` (risco) vêm vazias e reportam `skipped` até serem configuradas.
- **Severidades limitadas e aviso legal**: Todas as regras limitam-se a `warn` ou `info`, com aviso obrigatório em todo relatório.

## Como funciona

Executa localmente como ESM somente leitura sem rede nem LLM: avalia `CS-001…CS-007` e emite `markdown` e `reportJson` com `id`, `locator` e referências estáveis.

![Fluxo de trabalho do dsh-contract-stance](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `contract_stance` | R0 (Somente leitura) | Avalia registros de postura contratual (`file` ou `material`) com CS-001…CS-007 e retorna relatórios Markdown + JSON |

Consulte [docs/configuration.md](docs/configuration.md) para detalhes das 7 regras e parâmetros (`values`, `conditionValues`, `terms`).

## Configuração

Pronto para uso com `rules/contract-stance.yaml`. Sobrescreva `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Offline e somente leitura**: Não altera arquivos originais, não grava em disco e não realiza chamadas de rede.
- **Apenas checagem de registro**: Não avalia validade jurídica, aceitabilidade comercial nem aritmética de prazos prescricionais.
- **Status descontinuado**: Descontinuado em 2026-12-06; migre novos fluxos para `dsh-legal-clause`.

## Compatibilidade

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC padrão de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador de regras offline somente leitura

## Extensões e uso avançado

- Preencha `values` em `CS-002` e `CS-003` em `rules/contract-stance.yaml` para ativar vocabulários institucionais.
- Migre para `dsh-legal-clause` para manutenção contínua.

## FAQ

**P: Por que este plugin fica oculto nas listagens padrão?**
R: Foi descontinuado em 2026-12-06 (`listedByDefault: false`); utilize `dsh-legal-clause` em novos fluxos.

**P: Por que `CS-002` e `CS-003` ficam como `skipped` por padrão?**
R: Dependem dos vocabulários de postura e risco (`values`) da sua organização, enviados vazios até serem configurados.

**P: Ele julga se uma cláusula viola o Código Civil?**
R: Não, verifica apenas a completude e consistência interna do registro de postura.

## Ecossistema e interoperabilidade

- **Substituto recomendado**: `dsh-legal-clause`.
- Integra o pacote de domínio `legal` no `dsh-check-pack`.
- Veja todos os plugins PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).
