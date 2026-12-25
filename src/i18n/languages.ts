/** Every language Kaise supports. Adding a language starts here. */
export interface Language {
  code: string;
  /** English name, for editors. */
  english: string;
  /** The language's own name, shown to readers. */
  native: string;
  /** The logo: this language's word for "how?". */
  how: string;
  dir: 'ltr' | 'rtl';
  /** Unicode script name, used to check that a translation is in the right script. */
  script: string;
  /** Launch wave from the plan. */
  wave: 1 | 2 | 3;
  /** True once a native speaker has checked the interface text and the logo word. */
  checked: boolean;
}

export const languages = [
  {
    code: 'en',
    english: 'English',
    native: 'English',
    how: 'How?',
    dir: 'ltr',
    script: 'Latin',
    wave: 1,
    checked: true,
  },
  {
    code: 'hi',
    english: 'Hindi',
    native: 'हिन्दी',
    how: 'कैसे?',
    dir: 'ltr',
    script: 'Devanagari',
    wave: 1,
    checked: false,
  },
  {
    code: 'bn',
    english: 'Bengali',
    native: 'বাংলা',
    how: 'কীভাবে?',
    dir: 'ltr',
    script: 'Bengali',
    wave: 2,
    checked: false,
  },
  {
    code: 'mr',
    english: 'Marathi',
    native: 'मराठी',
    how: 'कसे?',
    dir: 'ltr',
    script: 'Devanagari',
    wave: 2,
    checked: false,
  },
  {
    code: 'te',
    english: 'Telugu',
    native: 'తెలుగు',
    how: 'ఎలా?',
    dir: 'ltr',
    script: 'Telugu',
    wave: 2,
    checked: false,
  },
  {
    code: 'ta',
    english: 'Tamil',
    native: 'தமிழ்',
    how: 'எப்படி?',
    dir: 'ltr',
    script: 'Tamil',
    wave: 2,
    checked: false,
  },
  {
    code: 'gu',
    english: 'Gujarati',
    native: 'ગુજરાતી',
    how: 'કેવી રીતે?',
    dir: 'ltr',
    script: 'Gujarati',
    wave: 3,
    checked: false,
  },
  {
    code: 'ur',
    english: 'Urdu',
    native: 'اردو',
    how: 'کیسے؟',
    dir: 'rtl',
    script: 'Arabic',
    wave: 3,
    checked: false,
  },
  {
    code: 'kn',
    english: 'Kannada',
    native: 'ಕನ್ನಡ',
    how: 'ಹೇಗೆ?',
    dir: 'ltr',
    script: 'Kannada',
    wave: 3,
    checked: false,
  },
  {
    code: 'or',
    english: 'Odia',
    native: 'ଓଡ଼ିଆ',
    how: 'କେମିତି?',
    dir: 'ltr',
    script: 'Oriya',
    wave: 3,
    checked: false,
  },
  {
    code: 'ml',
    english: 'Malayalam',
    native: 'മലയാളം',
    how: 'എങ്ങനെ?',
    dir: 'ltr',
    script: 'Malayalam',
    wave: 3,
    checked: false,
  },
  {
    code: 'pa',
    english: 'Punjabi',
    native: 'ਪੰਜਾਬੀ',
    how: 'ਕਿਵੇਂ?',
    dir: 'ltr',
    script: 'Gurmukhi',
    wave: 3,
    checked: false,
  },
  {
    code: 'as',
    english: 'Assamese',
    native: 'অসমীয়া',
    how: 'কেনেকৈ?',
    dir: 'ltr',
    script: 'Bengali',
    wave: 3,
    checked: false,
  },
] as const satisfies readonly Language[];

export type LanguageCode = (typeof languages)[number]['code'];
