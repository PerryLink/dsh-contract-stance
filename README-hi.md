# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **अप्रचलित (Deprecated, 2026-12-06)**: यह प्लगइन अप्रचलित है और डिफ़ॉल्ट बंडल सूची में छिपा है (`dsh.bundle.listedByDefault: false`)। इसे केवल पुरानी संगतता के लिए रखा गया है; नए उपयोगकर्ता **`dsh-legal-clause`** पर माइग्रेट करें।

संस्करण-नियंत्रित नियम पैक (CS-001…CS-007) के विरुद्ध बातचीत से पहले अनुबंध क्लॉज़-स्टांस रजिस्टर की पूर्णता और आंतरिक संगति की जाँच करें।

![dsh-contract-stance टूल कार्ड](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## परिचय

`dsh-contract-stance` कानूनी सलाहकारों और अनुबंध प्रबंधकों के लिए DeepSeek Harness (DSH) का स्थानीय, रीड-ओनली परीक्षक प्लगइन है। यह JSON/YAML अनुबंध स्टांस रजिस्टर को `rules/contract-stance.yaml` के विरुद्ध जाँचकर अनुपस्थित क्लॉज़ पाठ, अमान्य स्टांस या जोखिम लेबल, बिना फ़ॉलबैक/स्वामी वाले अनिवार्य क्लॉज़, डुप्लिकेट क्लॉज़ नंबर, अधूरे हेडर और शेष प्लेसहोल्डर चिह्नित करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. बंडल किए गए नमूने पर चलाएँ

DeepSeek Harness चैट में लिखें:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

या बंडल स्क्रिप्ट चलाएँ:

```bash
node samples/quickstart/run.mjs
```

यह `samples/quickstart/input/CS-001-unsafe.json` का मूल्यांकन कर परिणाम (1 `warn`, `skipped: 2`) और संरचित `reportJson` लौटाता है।

![dsh-contract-stance त्वरित शुरुआत उदाहरण](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **7 रजिस्टर संगति नियम (CS-001…CS-007)**: क्लॉज़ पाठ, स्टांस व जोखिम शब्दावली, अनिवार्य क्लॉज़ का फ़ॉलबैक व स्वामी, क्लॉज़ आईडी की विशिष्टता, अनुबंध/पक्ष हेडर और प्लेसहोल्डर की जाँच।
- **दोहरा रीड-ओनली इनपुट**: `contract_stance` स्थानीय `file` पथ या इनलाइन JSON/YAML `material` स्वीकार करता है और दोनों रिक्त होने पर स्पष्ट त्रुटि देता है।
- **अकॉन्फ़िगर सूचियों पर स्पष्ट `skipped`**: `CS-002` (स्टांस मान) और `CS-003` (जोखिम मान) डिफ़ॉल्ट रूप से रिक्त हैं और कॉन्फ़िगर होने तक `skipped` रिपोर्ट करते हैं।
- **सीमित गंभीरता व अस्वीकरण**: सभी नियम `warn` या `info` तक सीमित हैं और हर रिपोर्ट में अनिवार्य अस्वीकरण शामिल होता है।

## यह कैसे काम करता है

बिना नेटवर्क या LLM कॉल के स्थानीय रीड-ओनली ESM के रूप में `CS-001…CS-007` चलाता है और स्थिर `id`, `locator` व नियम संदर्भ के साथ `markdown` तथा `reportJson` लौटाता है।

![dsh-contract-stance कार्यप्रवाह](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `contract_stance` | R0 (रीड-ओनली) | अनुबंध स्टांस रजिस्टर (`file` या `material`) पर CS-001…CS-007 चलाकर Markdown + JSON रिपोर्ट लौटाता है |

सभी 7 नियमों और पैरामीटरों (`values`, `conditionValues`, `terms`) के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

डिफ़ॉल्ट रूप से `rules/contract-stance.yaml` लोड होता है। `cordis.patch.yml` में `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` या `timeoutMs` (डिफ़ॉल्ट `120000`) ओवरराइड करें। पूरा विवरण [docs/configuration.md](docs/configuration.md) में है।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **ऑफ़लाइन व रीड-ओनली**: मूल फ़ाइल नहीं बदलता, डिस्क पर कुछ नहीं लिखता और कोई नेटवर्क कॉल नहीं करता।
- **केवल रजिस्टर जाँच**: कानूनी वैधता, व्यावसायिक स्वीकार्यता या परिसीमा अवधि की तिथि गणना का निर्णय नहीं करता।
- **अप्रचलित स्थिति**: 2026-12-06 को अप्रचलित; नए कार्यप्रवाह `dsh-legal-clause` पर माइग्रेट करें।

## संगतता

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड अनुकूलित) · Node.js `^24.22.3 || >=26.13.1` · ऑफ़लाइन रीड-ओनली नियम परीक्षक

## विस्तार और उन्नत उपयोग

- संस्थागत शब्दावली जाँच सक्षम करने के लिए `rules/contract-stance.yaml` में `CS-002` और `CS-003` के `values` भरें।
- सक्रिय रखरखाव के लिए `dsh-legal-clause` पर माइग्रेट करें।

## FAQ

**Q: यह प्लगइन डिफ़ॉल्ट सूची में क्यों नहीं दिखता?**
A: इसे 2026-12-06 को अप्रचलित घोषित कर `listedByDefault: false` किया गया है; नए कार्यप्रवाह के लिए `dsh-legal-clause` उपयोग करें।

**Q: `CS-002` और `CS-003` डिफ़ॉल्ट रूप से `skipped` क्यों रहते हैं?**
A: दोनों को आपके संगठन की स्टांस और जोखिम शब्दावली (`values`) चाहिए, जो कॉन्फ़िगर होने तक खाली रहती हैं।

**Q: क्या यह तय करता है कि कोई क्लॉज़ सिविल कोड का उल्लंघन करता है या नहीं?**
A: नहीं, यह केवल आपके स्टांस रजिस्टर की पूर्णता और आंतरिक संगति जाँचता है।

## इकोसिस्टम और अंतरसंचालनीयता

- **अनुशंसित प्रतिस्थापन**: `dsh-legal-clause`।
- `dsh-check-pack` के `legal` डोमेन पैक का हिस्सा है।
- सभी PerryLink प्लगइन देखने के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` क्रमशः `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) लाइसेंस के अंतर्गत उपलब्ध।
