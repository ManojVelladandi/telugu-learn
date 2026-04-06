# 🎓 TeluguLearn — Personalised Adaptive Learning Platform

> **Telugu-first. Offline-ready. LKG to Class 12. All boards. All subjects.**

A free, open-source, AI-powered learning platform built for Indian students — starting with Telugu as the prototype language. Supports Tenglish (Telugu written in English script), mother tongue, and English — all three treated equally.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-blue)](public/manifest.json)
[![Boards](https://img.shields.io/badge/Boards-CBSE%20%7C%20ICSE%20%7C%20AP%20%7C%20TS%20%7C%20IB%20%7C%20more-orange)]()
[![Grades](https://img.shields.io/badge/Grades-LKG%20to%20Class%2012-purple)]()

---

## ✨ What makes this different

| Feature | TeluguLearn | Khan Academy | DIKSHA |
|---|---|---|---|
| Telugu + Tenglish input | ✅ | ❌ | Partial |
| Works fully offline | ✅ | ❌ | Partial |
| All Indian boards | ✅ | ❌ | ✅ |
| AI-generated exercises | ✅ | Partial | ❌ |
| Adaptive to learning style | ✅ | Partial | ❌ |
| Handwriting / photo upload | ✅ | ❌ | ❌ |
| Free & open source | ✅ | ✅ | ✅ |

---

## 📚 Curriculum coverage

### Boards supported
- **AP State Board** (Andhra Pradesh SCERT) — primary for v1
- **Telangana State Board** (TS SCERT) — primary for v1
- **CBSE** (Central Board of Secondary Education)
- **ICSE / ISC** (Council for the Indian School Certificate Examinations)
- **IB** (International Baccalaureate — PYP, MYP, DP)
- **IGCSE** (Cambridge Assessment International Education)
- **Karnataka State Board**
- **Maharashtra State Board (SSC/HSC)**
- **Tamil Nadu State Board**
- **NIOS** (National Institute of Open Schooling)

### Grades
LKG → UKG → Class 1 through Class 12 (all streams: Science, Commerce, Arts/Humanities)

### Subjects (by grade group)

**LKG–UKG:** Alphabets, Numbers, Colours, Shapes, EVS, Stories, Rhymes

**Class 1–5:** Telugu, English, Hindi (optional), Mathematics, Environmental Studies (EVS)

**Class 6–8:** Telugu, English, Hindi, Mathematics, Science, Social Studies (History, Geography, Civics)

**Class 9–10:** Telugu, English, Hindi/Sanskrit, Mathematics, Physical Science, Biological Science, Social Studies, Computer Basics

**Class 11–12 Science:** Physics, Chemistry, Biology/Botany/Zoology, Mathematics, English, Telugu, Computer Science

**Class 11–12 Commerce:** Accountancy, Business Studies, Economics, Mathematics/Statistics, English

**Class 11–12 Arts:** History, Political Science, Economics, Geography, Sociology, Telugu Literature, English Literature

---

## 🌐 Open source content pipeline

All content is sourced from free, legally open Indian educational repositories:

| Source | Content | URL |
|---|---|---|
| NCERT | Class 1–12, all subjects, all formats | https://ncert.nic.in/textbook.php |
| DIKSHA | All state boards + CBSE, multimedia | https://diksha.gov.in |
| ePathshala | NCERT digital textbooks | https://epathshala.nic.in |
| NROER | National Repository of Open Educational Resources | https://nroer.gov.in |
| Digital Library of India (DLI) | Historical & state board books | https://dli.ernet.in |
| AP SCERT | Andhra Pradesh textbooks all classes | https://scert.ap.gov.in |
| TS SCERT | Telangana textbooks all classes | https://scert.telangana.gov.in |
| CBSE Academic | Official CBSE curriculum & resources | https://cbseacademic.nic.in |
| Pratham Books StoryWeaver | LKG–5 stories in Telugu & Indian languages | https://storyweaver.org.in |
| Internet Archive — India | Archived state board textbooks | https://archive.org/details/IndiaTextbooks |
| Wikimedia Commons | Diagrams, illustrations (CC licensed) | https://commons.wikimedia.org |
| OpenStax | Physics, Chemistry, Biology, Math (higher classes) | https://openstax.org |
| CK-12 | Science and Math flexible textbooks | https://www.ck12.org |

---

## 🗣️ Language model — Telugu first

### Three input modes — all equal
```
1. Telugu script     : "లాభం 25% అవుతుంది"
2. Tenglish          : "laabham 25% avutundi"  ← SAME answer
3. English           : "profit is 25%"          ← SAME answer
```

All three are accepted, understood, and evaluated identically. No correct script required.

### How code-switching works
The language layer uses:
- **Bhashini API** (Govt. of India, free) for Telugu STT, OCR, transliteration
- **Custom romanisation map** for Tenglish → Telugu phoneme matching
- **Claude/Gemini API** for exercise generation in mixed language mode
- **Google Vision API** for handwriting OCR (English + Telugu script)

### Language rollout roadmap
| Version | Languages |
|---|---|
| v1.0 | Telugu (తెలుగు) + Tenglish + English |
| v2.0 | Hindi (हिंदी) + Hinglish |
| v2.1 | Tamil (தமிழ்) + Tanglish |
| v3.0 | Kannada, Malayalam, Marathi |
| v3.5 | Bengali, Odia, Gujarati, Punjabi |

---

## 🔌 Online + Offline architecture

```
┌─────────────────────────────────────────┐
│           TeluguLearn PWA               │
│  ┌──────────┐    ┌──────────────────┐   │
│  │ Service  │    │   IndexedDB      │   │
│  │ Worker   │    │  (offline cache) │   │
│  │ (sw.js)  │    │  - curriculum    │   │
│  └──────────┘    │  - exercises     │   │
│       ↕          │  - user progress │   │
│  ┌──────────┐    └──────────────────┘   │
│  │  Cache   │                           │
│  │  API +   │◄──── Falls back offline   │
│  │  Fetch   │                           │
│  └──────────┘                           │
└─────────────────────────────────────────┘
         ↕ (when online)
┌─────────────────────────────────────────┐
│  Bhashini API   │  AI Engine  │  Sync   │
└─────────────────────────────────────────┘
```

**Offline mode:** Pre-cached exercises, curriculum map, and subject content work without internet. Progress syncs when connection restores.

**Online mode:** AI generates fresh exercises, real-time language API, cloud sync across devices.

---

## 🚀 Quick start

### Run locally
```bash
git clone https://github.com/YOUR_USERNAME/telugu-learn.git
cd telugu-learn
npm install
npm run dev
```

### Fetch curriculum content (optional — downloads open source books)
```bash
npm run fetch-content
```

### Build for production (PWA)
```bash
npm run build
npm run deploy   # deploys to GitHub Pages
```

### Environment variables
Create `.env` in root:
```env
VITE_BHASHINI_API_KEY=your_bhashini_key_here
VITE_AI_API_KEY=your_claude_or_gemini_key_here
VITE_GOOGLE_VISION_KEY=your_vision_api_key_here
```

All APIs have free tiers. Bhashini is free for Indian developers.

---

## 🏗️ Repository structure

```
telugu-learn/
├── public/
│   ├── index.html          ← Main PWA shell
│   ├── manifest.json       ← PWA manifest
│   └── sw.js               ← Service Worker (offline engine)
├── src/
│   ├── core/
│   │   ├── app.js          ← Application bootstrap
│   │   ├── exercise-engine.js  ← AI exercise generation
│   │   └── progress-tracker.js ← Learning pattern analysis
│   ├── curriculum/
│   │   ├── curriculum-map.json ← Full LKG–12 structure
│   │   └── boards/         ← Board-specific syllabi
│   ├── language/
│   │   ├── telugu.js       ← Telugu romanisation tables
│   │   ├── code-switch.js  ← Mixed language detection
│   │   └── bhashini.js     ← Bhashini API wrapper
│   ├── ingestion/
│   │   ├── sources.json    ← All open-source book URLs
│   │   ├── ncert-fetcher.js ← NCERT content pipeline
│   │   └── diksha-fetcher.js ← DIKSHA content pipeline
│   └── offline/
│       ├── cache-manager.js ← IndexedDB + SW coordination
│       └── sync.js          ← Background sync logic
├── scripts/
│   ├── fetch-content.js    ← CLI: download open-source content
│   └── build-cache.js      ← Pre-cache content for offline
├── content/
│   └── sources.json        ← Verified open-source URLs
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CURRICULUM.md
│   └── CONTRIBUTING.md
└── .github/
    └── workflows/
        └── deploy.yml      ← Auto-deploy to GitHub Pages
```

---

## 🤝 Contributing

We welcome contributions! Priority areas:
- Adding more board-specific syllabi (`src/curriculum/boards/`)
- Telugu romanisation improvements (`src/language/telugu.js`)
- New subject content pipelines (`src/ingestion/`)
- Translations / language additions
- Accessibility improvements

See [CONTRIBUTING.md](docs/CONTRIBUTING.md)

---

## 📄 License

MIT License — free to use, modify, distribute. See [LICENSE](LICENSE).

Content sourced from government repositories is subject to their respective open licenses (NCERT, DIKSHA — CC BY-NC).

---

## 🙏 Acknowledgements

- NCERT, DIKSHA, AP SCERT, TS SCERT for open educational content
- Bhashini (MeitY, Govt. of India) for Indian language APIs
- Pratham Books / StoryWeaver for multilingual children's content
- Digital Library of India for archival textbooks
