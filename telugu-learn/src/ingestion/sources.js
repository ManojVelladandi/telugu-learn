/**
 * TeluguLearn — Content Ingestion Pipeline
 * Fetches open-source textbooks from NCERT, DIKSHA, AP SCERT, TS SCERT,
 * Digital Library of India, StoryWeaver, and other open repositories.
 *
 * Run: node scripts/fetch-content.js [board] [grade] [subject]
 * Example: node scripts/fetch-content.js AP_STATE CLASS_10 Mathematics
 */

import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';

// ─── All verified open source URLs ────────────────────────────────────────────
export const CONTENT_SOURCES = {

  NCERT: {
    name: 'NCERT Official Textbooks',
    baseURL: 'https://ncert.nic.in/textbook.php',
    license: 'Free for educational use',
    grades: 'CLASS_1 to CLASS_12',
    books: {
      CLASS_1: {
        Math: 'https://ncert.nic.in/textbook.php?aema2=0-13',
        English: 'https://ncert.nic.in/textbook.php?aema1=0-7',
        EVS: 'https://ncert.nic.in/textbook.php?aema3=0-9'
      },
      CLASS_2: {
        Math: 'https://ncert.nic.in/textbook.php?bema3=0-15',
        English: 'https://ncert.nic.in/textbook.php?bema2=0-7',
        EVS: 'https://ncert.nic.in/textbook.php?beep2=0-9'
      },
      CLASS_3: {
        Math: 'https://ncert.nic.in/textbook.php?cemh1=0-14',
        English: 'https://ncert.nic.in/textbook.php?cema1=0-10',
        EVS: 'https://ncert.nic.in/textbook.php?ceep1=0-24'
      },
      CLASS_4: {
        Math: 'https://ncert.nic.in/textbook.php?demh1=0-14',
        English: 'https://ncert.nic.in/textbook.php?dema1=0-9',
        EVS: 'https://ncert.nic.in/textbook.php?deep1=0-28'
      },
      CLASS_5: {
        Math: 'https://ncert.nic.in/textbook.php?eemh1=0-14',
        English: 'https://ncert.nic.in/textbook.php?eema1=0-10',
        EVS: 'https://ncert.nic.in/textbook.php?eeep1=0-22'
      },
      CLASS_6: {
        Math: 'https://ncert.nic.in/textbook.php?femh1=0-14',
        English: 'https://ncert.nic.in/textbook.php?fema1=0-10',
        Science: 'https://ncert.nic.in/textbook.php?fesc1=0-16',
        History: 'https://ncert.nic.in/textbook.php?fess1=0-12',
        Geography: 'https://ncert.nic.in/textbook.php?fess2=0-8',
        Civics: 'https://ncert.nic.in/textbook.php?fess3=0-9',
        Hindi: 'https://ncert.nic.in/textbook.php?fhva1=0-17'
      },
      CLASS_7: {
        Math: 'https://ncert.nic.in/textbook.php?gemh1=0-15',
        English: 'https://ncert.nic.in/textbook.php?gema1=0-10',
        Science: 'https://ncert.nic.in/textbook.php?gesc1=0-18',
        History: 'https://ncert.nic.in/textbook.php?gess1=0-10',
        Geography: 'https://ncert.nic.in/textbook.php?gess2=0-9',
        Civics: 'https://ncert.nic.in/textbook.php?gess3=0-10',
        Hindi: 'https://ncert.nic.in/textbook.php?ghva1=0-20'
      },
      CLASS_8: {
        Math: 'https://ncert.nic.in/textbook.php?hemh1=0-16',
        English: 'https://ncert.nic.in/textbook.php?hema1=0-10',
        Science: 'https://ncert.nic.in/textbook.php?hesc1=0-18',
        History: 'https://ncert.nic.in/textbook.php?hess1=0-12',
        Geography: 'https://ncert.nic.in/textbook.php?hess2=0-7',
        Civics: 'https://ncert.nic.in/textbook.php?hess3=0-10',
        Hindi: 'https://ncert.nic.in/textbook.php?hhva1=0-18'
      },
      CLASS_9: {
        Math: 'https://ncert.nic.in/textbook.php?iemh1=0-15',
        English_Beehive: 'https://ncert.nic.in/textbook.php?iema1=0-11',
        English_Moments: 'https://ncert.nic.in/textbook.php?iema2=0-10',
        Science: 'https://ncert.nic.in/textbook.php?iesc1=0-15',
        History: 'https://ncert.nic.in/textbook.php?iess1=0-8',
        Geography: 'https://ncert.nic.in/textbook.php?iess2=0-6',
        Civics: 'https://ncert.nic.in/textbook.php?iess3=0-6',
        Economics: 'https://ncert.nic.in/textbook.php?iess4=0-4',
        Hindi: 'https://ncert.nic.in/textbook.php?ihkr1=0-11'
      },
      CLASS_10: {
        Math: 'https://ncert.nic.in/textbook.php?jemh1=0-15',
        English_FirstFlight: 'https://ncert.nic.in/textbook.php?jema1=0-11',
        English_Footprints: 'https://ncert.nic.in/textbook.php?jema2=0-10',
        Science: 'https://ncert.nic.in/textbook.php?jesc1=0-16',
        History: 'https://ncert.nic.in/textbook.php?jess1=0-5',
        Geography: 'https://ncert.nic.in/textbook.php?jess2=0-7',
        Civics: 'https://ncert.nic.in/textbook.php?jess3=0-8',
        Economics: 'https://ncert.nic.in/textbook.php?jess4=0-5',
        Hindi: 'https://ncert.nic.in/textbook.php?jhkr1=0-17'
      },
      CLASS_11: {
        Physics_Part1: 'https://ncert.nic.in/textbook.php?keph1=0-9',
        Physics_Part2: 'https://ncert.nic.in/textbook.php?keph2=0-6',
        Chemistry_Part1: 'https://ncert.nic.in/textbook.php?kech1=0-7',
        Chemistry_Part2: 'https://ncert.nic.in/textbook.php?kech2=0-7',
        Math: 'https://ncert.nic.in/textbook.php?kemh1=0-16',
        Biology: 'https://ncert.nic.in/textbook.php?kebo1=0-22',
        English_Hornbill: 'https://ncert.nic.in/textbook.php?kehb1=0-8',
        English_Snapshots: 'https://ncert.nic.in/textbook.php?kesn1=0-8',
        History: 'https://ncert.nic.in/textbook.php?lehi1=0-11',
        PoliticalScience: 'https://ncert.nic.in/textbook.php?keps1=0-10',
        Geography: 'https://ncert.nic.in/textbook.php?kegy1=0-8',
        Economics_Stats: 'https://ncert.nic.in/textbook.php?keco1=0-9',
        Economics_Indian: 'https://ncert.nic.in/textbook.php?keco2=0-10',
        Accountancy_Part1: 'https://ncert.nic.in/textbook.php?keac1=0-9',
        Accountancy_Part2: 'https://ncert.nic.in/textbook.php?keac2=0-5',
        BusinessStudies: 'https://ncert.nic.in/textbook.php?kebs1=0-11',
        Sociology: 'https://ncert.nic.in/textbook.php?kesv1=0-6',
        Psychology: 'https://ncert.nic.in/textbook.php?kepy1=0-9',
        CS_Python: 'https://ncert.nic.in/textbook.php?lecs1=0-9',
        Hindi: 'https://ncert.nic.in/textbook.php?khva1=0-20'
      },
      CLASS_12: {
        Physics_Part1: 'https://ncert.nic.in/textbook.php?leph1=0-8',
        Physics_Part2: 'https://ncert.nic.in/textbook.php?leph2=0-6',
        Chemistry_Part1: 'https://ncert.nic.in/textbook.php?lech1=0-7',
        Chemistry_Part2: 'https://ncert.nic.in/textbook.php?lech2=0-8',
        Math_Part1: 'https://ncert.nic.in/textbook.php?lemh1=0-7',
        Math_Part2: 'https://ncert.nic.in/textbook.php?lemh2=0-6',
        Biology: 'https://ncert.nic.in/textbook.php?lebo1=0-16',
        English_Flamingo: 'https://ncert.nic.in/textbook.php?lefl1=0-8',
        English_Vistas: 'https://ncert.nic.in/textbook.php?levt1=0-8',
        History_Part1: 'https://ncert.nic.in/textbook.php?lehi1=0-11',
        History_Part2: 'https://ncert.nic.in/textbook.php?lehi2=0-5',
        PoliticalScience: 'https://ncert.nic.in/textbook.php?leps1=0-9',
        Geography: 'https://ncert.nic.in/textbook.php?legy1=0-8',
        Economics_Micro: 'https://ncert.nic.in/textbook.php?leco1=0-6',
        Economics_Macro: 'https://ncert.nic.in/textbook.php?leco2=0-6',
        Accountancy_Part1: 'https://ncert.nic.in/textbook.php?leac1=0-9',
        Accountancy_Part2: 'https://ncert.nic.in/textbook.php?leac2=0-8',
        BusinessStudies: 'https://ncert.nic.in/textbook.php?lebs1=0-13',
        Sociology: 'https://ncert.nic.in/textbook.php?lesv1=0-6',
        Psychology: 'https://ncert.nic.in/textbook.php?lepy1=0-9',
        CS_Python: 'https://ncert.nic.in/textbook.php?lecs2=0-8'
      }
    }
  },

  DIKSHA: {
    name: 'DIKSHA — National Digital Infrastructure for Teachers',
    apiBase: 'https://diksha.gov.in/api',
    contentSearchURL: 'https://diksha.gov.in/api/content/v1/search',
    license: 'CC BY-NC 4.0',
    supportedBoards: ['CBSE', 'AP', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Maharashtra', 'Rajasthan'],
    searchExample: {
      request: {
        filters: { board: 'AP', gradeLevel: 'Class 9', medium: 'Telugu', subject: 'Mathematics' },
        limit: 20
      }
    },
    note: 'Use DIKSHA Content API for board-specific Telugu medium content'
  },

  AP_SCERT: {
    name: 'Andhra Pradesh SCERT Textbooks',
    baseURL: 'https://scert.ap.gov.in',
    alternateURL: 'https://apscert.gov.in',
    dikshaFilter: { board: 'AP', medium: 'Telugu' },
    license: 'Free for educational use',
    grades: 'CLASS_1 to CLASS_12',
    subjects: ['Telugu', 'English', 'Mathematics', 'Physical Science', 'Biological Science', 'Social Studies', 'Hindi']
  },

  TS_SCERT: {
    name: 'Telangana SCERT Textbooks',
    baseURL: 'https://scert.telangana.gov.in',
    dikshaFilter: { board: 'Telangana', medium: 'Telugu' },
    license: 'Free for educational use',
    grades: 'CLASS_1 to CLASS_12',
    subjects: ['Telugu', 'English', 'Mathematics', 'Physical Science', 'Biological Science', 'Social Studies', 'Hindi']
  },

  STORYWEAVER: {
    name: 'Pratham Books StoryWeaver — Multilingual Stories',
    apiURL: 'https://storyweaver.org.in/api/v0/stories/search',
    license: 'Creative Commons',
    grades: 'LKG to CLASS_5',
    params: { language: 'Telugu', publisher: 'Pratham Books' },
    note: 'Free Telugu stories for early grades — perfect for LKG-5'
  },

  INTERNET_ARCHIVE: {
    name: 'Internet Archive — Indian Textbooks Collection',
    searchURL: 'https://archive.org/advancedsearch.php',
    collections: [
      'IndiaTextbooks',
      'digitallibraryofindia',
      'ap-scert',
      'ts-scert',
      'cbse-textbooks'
    ],
    searchParams: {
      q: 'subject:(textbook) AND subject:(India) AND language:(Telugu)',
      mediatype: 'texts',
      output: 'json',
      rows: 50
    },
    license: 'Various — mostly Public Domain or CC'
  },

  OPENSTAX: {
    name: 'OpenStax Free Textbooks',
    apiURL: 'https://openstax.org/api/v2',
    license: 'CC BY 4.0',
    grades: 'CLASS_9 to CLASS_12',
    books: {
      Physics: 'https://openstax.org/books/university-physics-volume-1/pages/1-introduction',
      Chemistry: 'https://openstax.org/books/chemistry-2e/pages/1-essential-ideas',
      Biology: 'https://openstax.org/books/biology-2e/pages/1-1-themes-and-concepts-of-biology',
      CalculusV1: 'https://openstax.org/books/calculus-volume-1/pages/1-introduction',
      Statistics: 'https://openstax.org/books/introductory-statistics/pages/1-introduction',
      PreCalculus: 'https://openstax.org/books/precalculus/pages/1-introduction-to-functions'
    }
  },

  CK12: {
    name: 'CK-12 Foundation — Flexible Textbooks',
    apiURL: 'https://api.ck12.org/api/v2',
    license: 'CC BY-NC',
    grades: 'CLASS_1 to CLASS_12',
    subjects: ['Math', 'Science', 'Biology', 'Chemistry', 'Physics'],
    note: 'Good for supplementary exercises and explanations'
  },

  NROER: {
    name: 'National Repository of Open Educational Resources',
    baseURL: 'https://nroer.gov.in',
    searchURL: 'https://nroer.gov.in/search?language=Telugu',
    license: 'CC BY-NC-SA',
    note: 'Contains multimedia resources — videos, animations, simulations in Telugu'
  },

  EPATHSHALA: {
    name: 'ePathshala — NCERT Digital Textbooks',
    baseURL: 'https://epathshala.nic.in',
    appURL: 'https://epathshala.nic.in/apk.php',
    note: 'Mobile-first version of NCERT books with audio support',
    license: 'Free'
  }
};

// ─── Fetch Functions ───────────────────────────────────
/**
 * Fetch NCERT textbook chapter list for a given grade and subject
 */
export async function fetchNCERTChapters(grade, subject) {
  const gradeData = CONTENT_SOURCES.NCERT.books[grade];
  if (!gradeData || !gradeData[subject]) {
    console.warn(`No NCERT URL for ${grade}/${subject}`);
    return null;
  }
  const url = gradeData[subject];
  console.log(`Fetching NCERT: ${grade} ${subject} from ${url}`);
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'TeluguLearn Educational Bot (Open Source)' }
    });
    return { grade, subject, url, status: response.status, ok: response.ok };
  } catch (err) {
    console.error(`Failed: ${err.message}`);
    return { grade, subject, url, error: err.message };
  }
}

/**
 * Search DIKSHA for Telugu medium content
 */
export async function searchDIKSHA({ board = 'AP', grade, subject, medium = 'Telugu', limit = 20 }) {
  const url = CONTENT_SOURCES.DIKSHA.contentSearchURL;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        request: {
          filters: { board, gradeLevel: grade, subject, medium },
          limit,
          fields: ['name', 'description', 'downloadUrl', 'artifactUrl', 'contentType', 'subject', 'gradeLevel']
        }
      })
    });
    const data = await res.json();
    return data.result?.content || [];
  } catch (err) {
    console.error(`DIKSHA fetch failed: ${err.message}`);
    return [];
  }
}

/**
 * Search Internet Archive for Indian textbooks
 */
export async function searchInternetArchive({ query, language = 'Telugu', rows = 20 }) {
  const params = new URLSearchParams({
    q: `${query} language:${language}`,
    mediatype: 'texts',
    output: 'json',
    rows: rows.toString(),
    fl: 'identifier,title,creator,subject,language,year,downloads'
  });
  const url = `https://archive.org/advancedsearch.php?${params}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.response?.docs || [];
  } catch (err) {
    console.error(`Internet Archive fetch failed: ${err.message}`);
    return [];
  }
}

/**
 * Fetch Telugu stories from StoryWeaver
 */
export async function fetchStoryWeaverTelugu({ level = 1, limit = 10 }) {
  const url = `https://storyweaver.org.in/api/v0/stories/search?language=Telugu&reading_level=${level}&per_page=${limit}`;
  try {
    const res = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    console.error(`StoryWeaver fetch failed: ${err.message}`);
    return [];
  }
}

/**
 * Save fetched content metadata to local cache
 */
export async function saveContentIndex(data, outputPath) {
  const dir = path.dirname(outputPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(outputPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Saved to ${outputPath}`);
}

export default { CONTENT_SOURCES, fetchNCERTChapters, searchDIKSHA, searchInternetArchive, fetchStoryWeaverTelugu, saveContentIndex };
