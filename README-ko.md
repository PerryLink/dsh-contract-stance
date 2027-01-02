# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **지원 중단(2026-12-06)**: 본 플러그인은 지원 중단(Deprecated)되어 기본 번들 목록에 표시되지 않습니다(`dsh.bundle.listedByDefault: false`). 기존 호환성 유지 목적으로만 보존되며, 신규 사용자는 **`dsh-legal-clause`**로 이전하세요.

버전 관리되는 규칙 팩(CS-001…CS-007)을 기준으로 협상 전 계약 조항 입장 대장의 완전성과 내부 일관성을 점검합니다.

![dsh-contract-stance 도구 카드](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## 개요

`dsh-contract-stance`는 기업 법무 및 계약 관리자를 위한 DeepSeek Harness(DSH) 로컬 읽기 전용 점검 플러그인입니다. JSON/YAML 계약 입장 대장을 `rules/contract-stance.yaml`로 분석해 조항 원문 누락, 입장·위험 등급 어휘 일탈, 필수 방어 조항의 양보 하한선 및 담당자 누락, 조항 번호 중복, 헤더 누락, 자리표시자 잔존을 행 단위로 표시합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. 내장 샘플로 실행

DeepSeek Harness 대화창에 다음을 입력합니다:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

또는 내장 스크립트를 실행합니다:

```bash
node samples/quickstart/run.mjs
```

`samples/quickstart/input/CS-001-unsafe.json`을 평가해 결과(`warn` 1건, `skipped: 2`)와 구조화된 `reportJson`을 출력합니다.

![dsh-contract-stance 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **7개 대장 일관성 규칙(CS-001…CS-007)**: 조항 원문, 입장·위험 어휘, 필수 조항 하한선 및 담당자, 조항 번호 고유성, 계약/당사자 헤더, 템플릿 자리표시자를 검사합니다.
- **이중 읽기 전용 입력**: `contract_stance`는 로컬 파일 경로 `file` 또는 인라인 JSON/YAML `material`을 지원하며, 둘 다 비어 있으면 추측하지 않고 오류를 반환합니다.
- **빈 어휘의 명시적 `skipped`**: `CS-002`(입장 값)와 `CS-003`(위험 등급)은 기본값이 비어 있어 설정 전까지 `skipped`를 보고합니다.
- **문구 가드 및 심각도 상한**: 모든 규칙은 `warn` 또는 `info`로 상한이 제한되며, 보고서마다 면책 조항이 포함됩니다.

## 작동 방식

네트워크나 외부 LLM 호출 없이 로컬 읽기 전용 ESM으로 `CS-001…CS-007`을 실행하고, 안정적인 `id`, `locator`, 근거가 포함된 `markdown`과 `reportJson`을 반환합니다.

![dsh-contract-stance 워크플로](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구 이름 | 위험 등급 | 역할 |
|---|---|---|
| `contract_stance` | R0(읽기 전용) | 계약 입장 대장(`file` 또는 `material`)에 CS-001…CS-007을 실행해 Markdown + JSON 보고서 반환 |

7개 규칙과 규칙별 매개변수(`values`, `conditionValues`, `terms`)는 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 설정

기본적으로 `rules/contract-stance.yaml`을 사용합니다. 필요 시 `cordis.patch.yml`에서 `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, `timeoutMs`(기본값 `120000`)를 재정의할 수 있습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 확인하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **오프라인 읽기 전용**: 원본 대장을 수정하거나 디스크에 쓰지 않으며 네트워크 통신을 하지 않아 기밀 계약 내용을 로컬에 유지합니다.
- **대장 점검 전용**: 법적 유효성, 상업적 수용 여부 또는 소멸시효 날짜 계산(기산점 및 중단은 사실 인정 영역)은 의도적으로 제외합니다.
- **지원 중단 상태**: 2026-12-06부로 지원 중단되었습니다. 신규 워크플로는 `dsh-legal-clause`로 이전하세요.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 오프라인 읽기 전용 규칙 검사기

## 확장 및 고급 사용법

- `rules/contract-stance.yaml`에 `CS-002`(`values`, 예: `[坚持, 可谈, 接受, 须删除]`)와 `CS-003`(`values`, 예: `[高, 中, 低]`)을 채워 조직별 어휘 검사를 활성화하세요.
- 지속적인 유지보수가 필요한 계약 조항 검토는 `dsh-legal-clause`로 이전하세요.

## FAQ

**Q: 설치 후 기본 목록에서 보이지 않는 이유는 무엇인가요?**
A: 2026-12-06에 지원 중단되며 `listedByDefault: false`로 설정되었기 때문입니다. 신규 워크플로는 `dsh-legal-clause`를 사용하세요.

**Q: `CS-002`와 `CS-003`이 기본적으로 `skipped`로 표시되는 이유는?**
A: 기관 고유의 입장·위험 어휘(`values`)가 필요해 기본값이 비어 있으며, 설정 시 활성화됩니다.

**Q: 계약 조항의 민법 위반 여부를 자동 판정하나요?**
A: 아니요. 입장 대장의 완전성과 내부 일관성만 확인합니다.

## 생태계 및 상호운용성

- **권장 대체 플러그인**: `dsh-legal-clause`.
- `dsh-check-pack`의 `legal` 도메인 팩 구성원입니다.
- 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)를 참조하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`을 실행합니다.

[Apache-2.0](LICENSE) 라이선스를 따릅니다.
