/**
 * TeluguLearn — Language Engine
 * Handles: Telugu script ↔ Tenglish (romanised Telugu) ↔ English
 * Primary prototype language: Telugu
 */

// ─── Telugu vowels & their romanised equivalents ───
const VOWELS = {
  'అ': ['a'],
  'ఆ': ['aa', 'a:'],
  'ఇ': ['i'],
  'ఈ': ['ee', 'ii', 'i:'],
  'ఉ': ['u'],
  'ఊ': ['oo', 'uu', 'u:'],
  'ఋ': ['ru', 'ri'],
  'ఎ': ['e', 'ae'],
  'ఏ': ['ae', 'e:'],
  'ఐ': ['ai', 'eye'],
  'ఒ': ['o'],
  'ఓ': ['oh', 'o:'],
  'ఔ': ['au', 'ow'],
  'అం': ['am', 'an'],
  'అః': ['ah', 'aha']
};

// ─── Telugu consonants → romanised ───
const CONSONANTS = {
  'క': ['k', 'ka'],
  'ఖ': ['kh', 'kha'],
  'గ': ['g', 'ga'],
  'ఘ': ['gh', 'gha'],
  'ఙ': ['nga'],
  'చ': ['ch', 'cha', 'c'],
  'ఛ': ['chh', 'chha'],
  'జ': ['j', 'ja', 'z'],
  'ఝ': ['jh', 'jha'],
  'ఞ': ['nya'],
  'ట': ['t', 'ta', 'T'],
  'ఠ': ['th', 'tha', 'Th'],
  'డ': ['d', 'da', 'D'],
  'ఢ': ['dh', 'dha'],
  'ణ': ['n', 'na', 'N'],
  'త': ['t', 'ta'],
  'థ': ['th', 'tha'],
  'ద': ['d', 'da'],
  'ధ': ['dh', 'dha'],
  'న': ['n', 'na'],
  'ప': ['p', 'pa'],
  'ఫ': ['ph', 'pha', 'f'],
  'బ': ['b', 'ba'],
  'భ': ['bh', 'bha'],
  'మ': ['m', 'ma'],
  'య': ['y', 'ya'],
  'ర': ['r', 'ra'],
  'ల': ['l', 'la'],
  'వ': ['v', 'va', 'w'],
  'శ': ['sh', 'sha'],
  'ష': ['sh', 'sha', 'S'],
  'స': ['s', 'sa'],
  'హ': ['h', 'ha'],
  'ళ': ['l', 'la', 'L'],
  'క్ష': ['ksh', 'ksha', 'x'],
  'జ్ఞ': ['gn', 'gna', 'jn']
};

// ─── Common Telugu words with Tenglish mappings ───
// Used for fuzzy matching of learner answers
const WORD_MAP = {
  // Numbers
  'ఒకటి': ['okati', 'okti', 'one', '1'],
  'రెండు': ['rendu', 'reNDu', 'two', '2'],
  'మూడు': ['mudu', 'moodu', 'three', '3'],
  'నాలుగు': ['naalugu', 'nalugu', 'four', '4'],
  'అయిదు': ['aidu', 'ayidu', 'five', '5'],
  'ఆరు': ['aaru', 'aru', 'six', '6'],
  'ఏడు': ['edu', 'yedu', 'seven', '7'],
  'ఎనిమిది': ['enimidi', 'enimdi', 'eight', '8'],
  'తొమ్మిది': ['tommidi', 'tammidi', 'nine', '9'],
  'పది': ['padi', 'ten', '10'],

  // Math terms
  'లాభం': ['laabham', 'labham', 'laabh', 'profit', 'gain'],
  'నష్టం': ['nashtam', 'nastam', 'nashtham', 'loss'],
  'సమాధానం': ['samadanam', 'samadhanam', 'answer', 'solution'],
  'మొత్తం': ['mottam', 'total', 'sum'],
  'తీసివేత': ['teesivetha', 'teesiveta', 'subtraction', 'minus'],
  'గుణకారం': ['gunakaram', 'multiplication', 'multiply'],
  'భాగహారం': ['bagaharam', 'division', 'divide'],
  'కూడిక': ['koodika', 'addition', 'plus', 'add'],
  'శాతం': ['satham', 'percentage', 'percent', '%'],
  'భాగం': ['bagam', 'fraction', 'part'],
  'సమానం': ['samanam', 'equal', 'equals', '='],
  'కొలత': ['kolata', 'measurement'],
  'వైశాల్యం': ['vaisalyam', 'area'],
  'చుట్టుకొలత': ['chuttukholata', 'perimeter'],
  'పరిమాణం': ['parimanam', 'volume'],
  'నిడివి': ['nidivi', 'length'],
  'వెడల్పు': ['vedalpu', 'width', 'breadth'],
  'ఎత్తు': ['ettu', 'height'],

  // Science terms
  'కణం': ['kanam', 'cell'],
  'పరమాణువు': ['paramanuvU', 'atom'],
  'అణువు': ['anuvu', 'molecule'],
  'ఆమ్లం': ['aamlam', 'acid'],
  'క్షారం': ['ksharam', 'base', 'alkali'],
  'ద్రావణం': ['dravanam', 'solution'],
  'ఘర్షణ': ['gharshana', 'friction'],
  'గురుత్వాకర్షణ': ['gurutvakarshana', 'gravity'],
  'వేగం': ['vegam', 'speed', 'velocity'],
  'త్వరణం': ['tvaranam', 'acceleration'],
  'బలం': ['balam', 'force'],
  'పని': ['pani', 'work'],
  'శక్తి': ['shakti', 'energy'],
  'ఉష్ణోగ్రత': ['ushnograta', 'temperature'],

  // Common response words
  'సరైనది': ['sarainadi', 'saradi', 'correct', 'right'],
  'తప్పు': ['tappu', 'wrong', 'incorrect'],
  'అవుతుంది': ['avutundi', 'avutadi', 'it is', 'equals', 'is'],
  'అవదు': ['avadu', 'avvadu', 'no', 'not'],
  'అవును': ['avunu', 'yes', 'correct'],
  'ఎందుకంటే': ['endukante', 'because', 'since'],
  'కాబట్టి': ['kaabatti', 'therefore', 'so', 'hence'],
  'మొదట': ['modata', 'first', 'firstly'],
  'తర్వాత': ['tarvata', 'then', 'after', 'next']
};

// ─── Language Detection ───────────────────────────────
/**
 * Detect which mode the learner is writing in
 * Returns: 'telugu_script' | 'tenglish' | 'english' | 'mixed'
 */
export function detectLanguageMode(text) {
  if (!text || text.trim() === '') return 'unknown';

  const teluguUnicodeRange = /[\u0C00-\u0C7F]/;
  const hasTeluguScript = teluguUnicodeRange.test(text);
  const hasEnglish = /[a-zA-Z]/.test(text);
  const hasMathSymbols = /[\d+\-*/=%₹]/.test(text);

  if (hasTeluguScript && hasEnglish) return 'mixed';
  if (hasTeluguScript) return 'telugu_script';

  // Detect Tenglish by checking if words match Telugu romanisation patterns
  const words = text.toLowerCase().split(/\s+/);
  const teluguWordMatches = words.filter(w => isTenglishWord(w));
  const tenglishRatio = teluguWordMatches.length / Math.max(words.length, 1);

  if (tenglishRatio > 0.3) return 'tenglish';
  return 'english';
}

/**
 * Check if a word matches known Tenglish patterns
 */
function isTenglishWord(word) {
  const tenglishPatterns = Object.values(WORD_MAP).flat();
  if (tenglishPatterns.includes(word.toLowerCase())) return true;

  // Check phonetic patterns typical of Telugu romanisation
  const teluguPhonemes = /^(aa|ee|oo|kh|gh|ch|jh|th|dh|sh|ph|bh|gn|ksh|ava|unu|oka|undi|ante|aina|aithe|pothe|ledu|undi)/i;
  return teluguPhonemes.test(word);
}

// ─── Answer Normalisation ─────────────────────────────
/**
 * Normalise a learner's answer across all language modes
 * so evaluation is script-agnostic
 */
export function normaliseAnswer(rawAnswer) {
  if (!rawAnswer) return '';

  let normalised = rawAnswer.trim().toLowerCase();

  // Replace Telugu script words with their canonical English equivalent
  for (const [telugu, romanisations] of Object.entries(WORD_MAP)) {
    if (normalised.includes(telugu)) {
      normalised = normalised.replace(new RegExp(telugu, 'g'), romanisations[0]);
    }
    for (const rom of romanisations) {
      normalised = normalised.replace(new RegExp(`\\b${rom}\\b`, 'gi'), romanisations[0]);
    }
  }

  // Normalise number representations
  normalised = normalised
    .replace(/\bone\b/gi, '1')
    .replace(/\btwo\b/gi, '2')
    .replace(/\bthree\b/gi, '3')
    .replace(/\bfour\b/gi, '4')
    .replace(/\bfive\b/gi, '5');

  return normalised;
}

// ─── Fuzzy Match for Answer Evaluation ───────────────
/**
 * Check if learner answer matches expected, across all script modes
 * Returns similarity score 0.0–1.0
 */
export function fuzzyMatchAnswer(learnerAnswer, expectedAnswer) {
  const normLearner = normaliseAnswer(learnerAnswer);
  const normExpected = normaliseAnswer(expectedAnswer);

  // Exact match after normalisation
  if (normLearner === normExpected) return 1.0;

  // Check if expected is contained within learner's answer
  if (normLearner.includes(normExpected)) return 0.9;

  // Token overlap
  const learnerTokens = new Set(normLearner.split(/\s+/));
  const expectedTokens = normExpected.split(/\s+/);
  const matches = expectedTokens.filter(t => learnerTokens.has(t)).length;
  return matches / Math.max(expectedTokens.length, 1);
}

// ─── Question Rendering ───────────────────────────────
/**
 * Render a question in the learner's preferred language mode
 */
export function renderQuestion(questionData, langMode = 'mixed') {
  const { question_en, question_te, question_tenglish } = questionData;

  switch (langMode) {
    case 'telugu_script':
      return question_te || question_en;
    case 'tenglish':
      return question_tenglish || question_en;
    case 'english':
      return question_en;
    case 'mixed':
    default:
      // Return Telugu question with English translation as hint
      if (question_te) {
        return `${question_te}\n(${question_en})`;
      }
      return question_en;
  }
}

// ─── UI Language Labels ───────────────────────────────
export const UI_LABELS = {
  telugu_script: {
    submit: 'సమాధానం సమర్పించు',
    skip: 'దాటవేయి',
    correct: '✓ సరైన సమాధానం!',
    incorrect: '✗ తప్పు సమాధానం',
    hint: 'సూచన',
    next: 'తదుపరి ప్రశ్న',
    progress: 'పురోగతి',
    subject: 'విషయం',
    grade: 'తరగతి',
    board: 'బోర్డు',
    placeholderType: 'మీ సమాధానం ఇక్కడ రాయండి...',
    tapToPhoto: 'మీ సమాధాన పత్రాన్ని ఫోటో తీయడానికి నొక్కండి',
    penInstruction: 'పెన్సిల్ లేదా వేలుతో రాయండి'
  },
  tenglish: {
    submit: 'Submit cheyyandi',
    skip: 'Skip cheyyandi',
    correct: '✓ Correct answer!',
    incorrect: '✗ Tappu answer',
    hint: 'Hint',
    next: 'Next question',
    progress: 'Progress',
    placeholderType: 'Mee answer ikkada raayandi... (Telugu, Tenglish, or English anni work avutayi)',
    tapToPhoto: 'Answer sheet photo theeyandi',
    penInstruction: 'Pencil or finger to raayandi'
  },
  english: {
    submit: 'Submit answer',
    skip: 'Skip',
    correct: '✓ Correct!',
    incorrect: '✗ Incorrect',
    hint: 'Hint',
    next: 'Next question',
    progress: 'Progress',
    placeholderType: 'Type your answer here...',
    tapToPhoto: 'Tap to photograph your answer sheet',
    penInstruction: 'Write with Apple Pencil or finger'
  }
};

// ─── Bhashini API Integration ─────────────────────────
/**
 * Wrapper for Bhashini API (free, Govt. of India)
 * Handles: STT, OCR transliteration, translation
 * Docs: https://bhashini.gov.in/ulca/model-listing
 */
export class BhashiniClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://dhruva-api.bhashini.gov.in/services/inference/pipeline';
    this.telugu = { sourceLanguage: 'te', targetLanguage: 'en' };
  }

  /**
   * Transliterate Tenglish (English script) → Telugu Unicode
   */
  async tenglishToTelugu(text) {
    if (!this.apiKey) return this._fallbackTransliterate(text);
    try {
      const res = await fetch(this.baseURL, {
        method: 'POST',
        headers: { 'Authorization': this.apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pipelineTasks: [{ taskType: 'transliteration', config: { language: { sourceLanguage: 'en', targetLanguage: 'te' } } }],
          inputData: { input: [{ source: text }] }
        })
      });
      const data = await res.json();
      return data.pipelineResponse?.[0]?.output?.[0]?.target || text;
    } catch {
      return this._fallbackTransliterate(text);
    }
  }

  /**
   * Telugu speech-to-text via Bhashini
   */
  async speechToText(audioBlob) {
    if (!this.apiKey) return null;
    try {
      const base64Audio = await this._blobToBase64(audioBlob);
      const res = await fetch(this.baseURL, {
        method: 'POST',
        headers: { 'Authorization': this.apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pipelineTasks: [{ taskType: 'asr', config: { language: { sourceLanguage: 'te' }, serviceId: 'ai4bharat/conformer-hi-gpu--t4' } }],
          inputData: { audio: [{ audioContent: base64Audio }] }
        })
      });
      const data = await res.json();
      return data.pipelineResponse?.[0]?.output?.[0]?.source || '';
    } catch { return null; }
  }

  _fallbackTransliterate(text) {
    // Simple phoneme-based fallback using WORD_MAP
    let result = text;
    const allMappings = Object.entries(WORD_MAP);
    for (const [telugu, romanisations] of allMappings) {
      for (const rom of romanisations) {
        result = result.replace(new RegExp(`\\b${rom}\\b`, 'gi'), telugu);
      }
    }
    return result;
  }

  async _blobToBase64(blob) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.readAsDataURL(blob);
    });
  }
}

export default { detectLanguageMode, normaliseAnswer, fuzzyMatchAnswer, renderQuestion, UI_LABELS, BhashiniClient, WORD_MAP, VOWELS, CONSONANTS };
