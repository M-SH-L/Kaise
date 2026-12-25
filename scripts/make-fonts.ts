/**
 * Makes the small font files in public/fonts from Stack Sans Notch (our brand font, Latin only),
 * Anek for Indian scripts, and Noto Nastaliq Urdu. All three are OFL 1.1.
 * Each holds one script at one weight. Run it again only when a font or a weight changes,
 * and then raise the folder number here and in src/styles/fonts.css: browsers keep them for a year.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';

const out = 'public/fonts/1';
const letters = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
const joiners = '\u200c\u200d';

const anek: [family: string, script: string, letters: string][] = [
  ['devanagari', 'devanagari', letters(0x900, 0x97f) + joiners],
  ['bangla', 'bengali', letters(0x980, 0x9ff) + '।' + joiners],
  ['tamil', 'tamil', letters(0xb80, 0xbff) + joiners],
  ['telugu', 'telugu', letters(0xc00, 0xc7f) + joiners],
  ['gujarati', 'gujarati', letters(0xa80, 0xaff) + joiners],
  ['kannada', 'kannada', letters(0xc80, 0xcff) + joiners],
  ['odia', 'oriya', letters(0xb00, 0xb7f) + '।' + joiners],
  ['malayalam', 'malayalam', letters(0xd00, 0xd7f) + joiners],
  ['gurmukhi', 'gurmukhi', letters(0xa00, 0xa7f) + '।' + joiners],
];
const urdu = ' ءآأؤئابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہھیےۓ،۔؟ًٍَُِّْ' + '\u200c';

mkdirSync(out, { recursive: true });

async function make(name: string, source: string, text: string, weight?: number) {
  const font = await subsetFont(readFileSync(`node_modules/${source}`), text, {
    targetFormat: 'woff2',
    ...(weight ? { variationAxes: { wght: weight } } : {}),
  });
  writeFileSync(`${out}/${name}.woff2`, font);
  console.log(`${name}: ${Math.round(font.length / 1024)} KB`);
}

await make(
  'stack',
  '@fontsource-variable/stack-sans-notch/files/stack-sans-notch-latin-wght-normal.woff2',
  letters(0x20, 0x7e) + '·‘’“”–…',
  600,
);
for (const [family, script, text] of anek) {
  const file = `@fontsource-variable/anek-${family}/files/anek-${family}-${script}-wght-normal.woff2`;
  await make(family, file, text, 600);
}
await make(
  'urdu',
  '@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-500-normal.woff2',
  urdu,
);
