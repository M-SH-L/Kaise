/**
 * Makes the small font files in public/fonts, one for each script. All are OFL 1.1.
 * Stack Sans Notch is the brand font, for the logo only. It has Latin letters and no others.
 * Noto Sans is the main font, drawn to look alike in every script. Urdu uses Noto Nastaliq,
 * the slanted style its readers know.
 * Browsers keep these files for a year. After a change, raise the folder number here,
 * in src/styles/fonts.css and in src/layouts/Base.astro.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';

const out = 'public/fonts/3';
const letters = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
const latin = letters(0x20, 0x7e) + '·‘’“”–…₹';
const joiners = '\u200c\u200d';

const main: [family: string, script: string, letters: string][] = [
  ['noto-sans', 'latin', latin],
  ['noto-sans-devanagari', 'devanagari', letters(0x900, 0x97f) + joiners],
  ['noto-sans-bengali', 'bengali', letters(0x980, 0x9ff) + '।' + joiners],
  ['noto-sans-tamil', 'tamil', letters(0xb80, 0xbff) + joiners],
  ['noto-sans-telugu', 'telugu', letters(0xc00, 0xc7f) + joiners],
  ['noto-sans-gujarati', 'gujarati', letters(0xa80, 0xaff) + joiners],
  ['noto-sans-kannada', 'kannada', letters(0xc80, 0xcff) + joiners],
  ['noto-sans-oriya', 'oriya', letters(0xb00, 0xb7f) + '।' + joiners],
  ['noto-sans-malayalam', 'malayalam', letters(0xd00, 0xd7f) + joiners],
  ['noto-sans-gurmukhi', 'gurmukhi', letters(0xa00, 0xa7f) + '।' + joiners],
  ['noto-nastaliq-urdu', 'arabic', ' ءآأؤئابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہھیےۓ،۔؟ًٌٍَُِّْ' + joiners],
];

mkdirSync(out, { recursive: true });

async function make(
  name: string,
  family: string,
  script: string,
  text: string,
  weight: number | { min: number; max: number },
) {
  const file = `node_modules/@fontsource-variable/${family}/files/${family}-${script}-wght-normal.woff2`;
  const font = await subsetFont(readFileSync(file), text, {
    targetFormat: 'woff2',
    variationAxes: { wght: weight },
  });
  writeFileSync(`${out}/${name}.woff2`, font);
  console.log(`${name}: ${Math.round(font.length / 1024)} KB`);
}

await make('brand', 'stack-sans-notch', 'latin', latin.replace('₹', ''), 600);
for (const [family, script, text] of main) {
  // Noto Nastaliq is large, so Urdu gets one weight for both headings and small text.
  await make(script, family, script, text, script === 'arabic' ? 500 : { min: 400, max: 600 });
}
