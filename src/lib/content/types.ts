// Zabandan content contract — versioned curated educational content (spec 4, 6, 9).
// Content lives in code (not DB) so it is reviewable, portable and offline-friendly.
// NO AI APIs are required by the platform; all content is pre-authored (spec 2, 13).

export type LangCode = "fr" | "es" | "en" | "tr" | "ja" | "ar" | "zh" | "ru";

export type Skill = "vocabulary" | "grammar" | "reading" | "listening" | "writing" | "culture";

export interface Bi { fa: string; en: string }

export interface LevelMeta {
  id: string; // e.g. "A1", "N5", "HSK1"
  label: Bi;
  available: boolean; // honest availability flag (spec 4): never claim unverified levels
}

export interface TutorIdentity {
  name: string; // fixed tutor name (spec 7) — users cannot change it
  faIntro: string;
  enIntro: string;
  styleFa: string; // tone/teaching-style description (Persian)
}

export interface LanguageMeta {
  code: LangCode;
  originalName: string; // Français
  faName: string; // فرانسوی
  enName: string;
  icon: string; // short glyph shown in a colored badge (CJK char, letter, etc.)
  accent: string; // hex accent color for the badge
  direction: "ltr" | "rtl";
  levels: LevelMeta[]; // ordered from first to last
  tutor: TutorIdentity;
}

// ------------------------------- Vocabulary --------------------------------

export interface VocabEntry {
  id: string; // stable id, e.g. "fr-a1-w001"
  term: string; // word/expression in the target language
  meaningFa: string;
  meaningEn?: string;
  pronunciation?: string; // written guidance (IPA or transliteration); audio is on-demand via /api/tts
  pos?: string; // part of speech (abbrev.)
  example?: { text: string; fa: string };
  synonyms?: string[];
  antonyms?: string[];
  related?: string[]; // idioms / related expressions
  level: string;
  topic?: string;
  noteFa?: string; // verified usage note (clearly educational explanation)
}

// ------------------------------- Exercises ---------------------------------
// Every exercise must be objectively correct or provide explicit evaluation
// criteria (spec 9). Explanations are written in Persian (user-facing).

interface ExBase {
  id: string;
  skill: Skill;
  promptFa: string;
  explanationFa?: string; // shown when the learner makes a mistake (optional for self-checked open_writing)
}

export type Exercise =
  | (ExBase & {
      kind: "multiple_choice";
      question?: string; // target-language question text (optional)
      options: string[];
      answerIndex: number;
    })
  | (ExBase & {
      kind: "fill_blank";
      sentence: string; // contains "___" exactly once
      accepted: string[]; // acceptable answers (case-insensitive compare after trim)
      hintFa?: string;
    })
  | (ExBase & {
      kind: "word_order";
      taskFa: string; // meaning the learner must express
      words: string[]; // shuffled word tiles
      answer: string; // correct sentence
      altAccepted?: string[]; // other correct orders
    })
  | (ExBase & {
      kind: "translation";
      direction: "to_fa" | "from_fa";
      source: string;
      accepted: string[];
    })
  | (ExBase & {
      kind: "error_detection";
      sentence: string;
      options: string[]; // words/segments — which one is wrong?
      answerIndex: number;
      correction: string; // the corrected word/segment
      correctedSentence: string;
    })
  | (ExBase & {
      kind: "matching";
      pairs: { a: string; b: string }[]; // a = target term, b = Persian meaning
    })
  | (ExBase & {
      kind: "open_writing";
      taskFa: string;
      sampleAnswer: string;
      criteriaFa: string[]; // explicit evaluation criteria (spec 9)
    })
  | (ExBase & {
      kind: "dialogue_complete";
      dialogue: { speaker: string; text: string }[]; // one line contains "___"
      blankIndex: number;
      options: string[];
      answerIndex: number;
    })
  | (ExBase & {
      kind: "dictation";
      audioRef: string; // pre-recorded asset reference; if unavailable exercise is skipped (spec 8)
      accepted: string[];
    });

// ------------------------------ Lesson elements ----------------------------

export type LessonElement =
  | {
      kind: "explain";
      titleFa: string;
      bodyFa: string; // concise Persian explanation (may include target-language terms)
      examples?: { text: string; fa: string }[];
      notesFa?: string[];
    }
  | {
      kind: "dialogue";
      titleFa: string;
      situationFa: string;
      lines: { speaker: string; text: string; fa: string }[];
    }
  | {
      kind: "pronunciation";
      titleFa: string;
      items: { term: string; ipa?: string; guidanceFa: string }[];
    }
  | { kind: "tip"; textFa: string }
  | { kind: "culture"; titleFa: string; bodyFa: string }
  | { kind: "exercise"; exercise: Exercise };

export interface Lesson {
  id: string; // stable, e.g. "fr-a1-m1-l1"
  level: string;
  module: string; // module id
  title: Bi;
  objectivesFa: string[];
  elements: LessonElement[];
  vocabIds: string[]; // vocabulary this lesson introduces (auto-added to SRS on completion)
  estMinutes?: number;
}

export interface Module {
  id: string;
  level: string;
  title: Bi;
  descriptionFa: string;
  lessonIds: string[];
}

// ------------------------- Structured dialogues (spec 7) -------------------

export interface StructuredDialogue {
  id: string;
  level: string;
  titleFa: string;
  situationFa: string;
  lines: { speaker: string; text: string; fa: string }[];
  exerciseIds: string[]; // exercises attached (may reuse lesson exercises by id)
}

// ------------------------------ Culture (spec 14) --------------------------

export interface CultureNote {
  id: string;
  level: string;
  titleFa: string;
  bodyFa: string;
  topic: string; // customs | etiquette | food | celebrations | humor | expressions
}

// ------------------------------- Tests (spec 10) ---------------------------

export interface TestSection {
  skill: Skill;
  exercises: Exercise[];
}

export interface LevelExam {
  level: string;
  passPercent: number; // e.g. 70
  sections: TestSection[];
}

export interface TestBank {
  placement: {
    // ordered gate questions per level prefix (stop when learner struggles)
    items: Exercise[];
    noteFa: string;
  };
  levelExams: LevelExam[];
}

// ------------------------------ Root shape ---------------------------------

export interface LanguageContent {
  meta: LanguageMeta;
  vocab: VocabEntry[];
  lessons: Lesson[];
  modules: Module[];
  dialogues: StructuredDialogue[];
  dialogExercises: Exercise[]; // exercises referenced by dialogues
  culture: CultureNote[];
  tests: TestBank;
}

// ----------------------------- Registry type -------------------------------

export const LANG_ORDER: LangCode[] = ["fr", "en", "es", "tr", "ja", "ar", "zh", "ru"];
