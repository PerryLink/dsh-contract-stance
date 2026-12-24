# dsh-contract-stance

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

> **अप्रचलित (2026-12-06)**: यह प्लगइन अप्रचलित है और डिफ़ॉल्ट बंडल सूचियों से छिपा हुआ है (`dsh.bundle.listedByDefault: false`). केवल विरासती संगतता के लिए रखा गया है; नए उपयोगकर्ताओं को **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)** पर माइग्रेट करना चाहिए।

बातचीत से पहले संस्करणित नियम पैक (CS-001…CS-007) के विरुद्ध अनुबंध खंड रुख खाता-बही की पूर्णता और आंतरिक संगति की जांच करें।

![dsh-contract-stance tool card](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## अवलोकन

`dsh-contract-stance` कानूनी सलाहकारों और अनुबंध प्रबंधकों के लिए एक स्थानीय, केवल-पढ़ने वाला DeepSeek Harness (DSH) चेकर प्लगइन है। यह `rules/contract-stance.yaml` के विरुद्ध JSON/YAML अनुबंध रुख खाता-बही का विश्लेषण करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. बंडल किए गए नमूने के साथ चलाएं

DeepSeek Harness चैट में पूछें:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

या बंडल की गई स्क्रिप्ट चलाएं:

```bash
node samples/quickstart/run.mjs
```

प्लगइन `samples/quickstart/input/CS-001-unsafe.json` का मूल्यांकन करता है और संरचित `reportJson` के साथ निष्कर्ष (1 `warn`, `skipped: 2`) लौटाता है।

![dsh-contract-stance quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **7 लेजर संगति नियम (CS-001…CS-007)**: खंड पाठ निष्कर्षण, रुख और जोखिम स्तर शब्दावली, अनिवार्य खंड फ़ॉलबैक व स्वामी फ़ील्ड, खंड ID विशिष्टता, अनुबंध/पक्ष हेडर और टेम्पलेट प्लेसहोल्डर जांचता है।
- **दोहरा केवल-पढ़ने का इनपुट**: `contract_stance` स्थानीय `file` पथ या इनलाइन `material` (JSON/YAML) स्वीकार करता है।
- **कोई मूक पास नहीं**: `CS-002` (रुख मान) और `CS-003` (जोखिम मान) कॉन्फ़िगर होने तक खाली रहते हैं और `skipped` रिपोर्ट करते हैं।
- **शब्दावली सुरक्षा और सीमित गंभीरता**: सभी नियम `warn` या `info` पर सीमित हैं।

## यह कैसे काम करता है

शून्य नेटवर्क या LLM कॉल के साथ शुद्ध स्थानीय केवल-पढ़ने वाले ESM के रूप में चलते हुए, प्लगइन `CS-001…CS-007` का मूल्यांकन करता है और स्थिर समस्या ID, लोकेटर व नियम उद्धरणों के साथ `markdown` व `reportJson` उत्सर्जित करता है।

![dsh-contract-stance workflow](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `contract_stance` | R0 (केवल-पढ़ने के लिए) | CS-001…CS-007 के विरुद्ध अनुबंध रुख खाता-बही (`file` या `material`) का मूल्यांकन करता है और Markdown + JSON रिपोर्ट लौटाता है |

सभी 7 नियमों, नियम-स्तरीय पैरामीटर (`values`, `conditionValues`, `terms`) और उद्धरण नोट्स के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`rules/contract-stance.yaml` के साथ तुरंत काम करता है। `cordis.patch.yml` में `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, या `timeoutMs` (डिफ़ॉल्ट `120000`) ओवरराइड करें। पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पढ़ने के लिए और ऑफ़लाइन**: स्रोत खाता-बही को कभी संशोधित नहीं करता, कोई फ़ाइल नहीं लिखता, शून्य नेटवर्क कॉल करता है और गोपनीय अनुबंध शर्तों को स्थानीय रखता है।
- **केवल खाता-बही जांच**: कानूनी वैधता, वाणिज्यिक स्वीकार्यता या समय-सीमा गणना का मूल्यांकन नहीं करता।
- **अप्रचलित स्थिति**: 2026-12-06 को अप्रचलित; नए वर्कफ़्लो को [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) पर माइग्रेट करें।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · ऑफ़लाइन केवल-पढ़ने वाला नियम चेकर
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **5,675** (2026-10-07 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-contract-stance); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- संस्थागत शब्दावली जांच सक्रिय करने के लिए `rules/contract-stance.yaml` में `CS-002` (`[坚持, 可谈, 接受, 须删除]`) और `CS-003` (`[高, 中, 低]`) भरें।
- सक्रिय रखरखाव के लिए [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) पर माइग्रेट करें।

## सामान्य प्रश्न

**प्र: यह प्लगइन डिफ़ॉल्ट सूचियों से क्यों छिपा है?**
उ: यह 2026-12-06 को अप्रचलित हो गया था (`listedByDefault: false`); नए वर्कफ़्लो के लिए [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) का उपयोग करें।

**प्र: `CS-002` और `CS-003` डिफ़ॉल्ट रूप से क्यों छोड़े जाते हैं?**
उ: दोनों को आपके संगठन की रुख और जोखिम शब्दावली (`values`) की आवश्यकता होती है।

**प्र: क्या यह जांचता है कि कोई खंड सिविल कोड का उल्लंघन करता है?**
उ: नहीं। यह केवल आपकी रुख खाता-बही की पूर्णता और आंतरिक संगति की जांच करता है।

## पारिस्थितिकी तंत्र और अंतरसंचालनीयता

- **अनुशंसित प्रतिस्थापन**: [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).
- [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) में `legal` डोमेन पैक का हिस्सा।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
