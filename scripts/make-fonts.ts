/**
 * Makes the small font files in public/fonts, one for each script. All are OFL 1.1.
 * Stack Sans Notch is the brand font, for the logo only. It has Latin letters and no others.
 * Baloo 2 is the main font: one family drawn for every script we use, so all languages look alike.
 * Browsers keep these files for a year. After a change, raise the folder number here,
 * in src/styles/fonts.css and in src/layouts/Base.astro.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';

const out = 'public/fonts/2';
const letters = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
const latin = letters(0x20, 0x7e) + '·‘’“”–…₹';
const joiners = '\u200c\u200d';

const main: [family: string, script: string, letters: string][] = [
  ['baloo-2', 'latin', latin],
  ['baloo-2', 'devanagari', letters(0x900, 0x97f) + joiners],
  ['baloo-da-2', 'bengali', letters(0x980, 0x9ff) + '।' + joiners],
  ['baloo-thambi-2', 'tamil', letters(0xb80, 0xbff) + joiners],
  ['baloo-tammudu-2', 'telugu', letters(0xc00, 0xc7f) + joiners],
  ['baloo-bhai-2', 'gujarati', letters(0xa80, 0xaff) + joiners],
  ['baloo-tamma-2', 'kannada', letters(0xc80, 0xcff) + joiners],
  ['baloo-bhaina-2', 'oriya', letters(0xb00, 0xb7f) + '।' + joiners],
  ['baloo-chettan-2', 'malayalam', letters(0xd00, 0xd7f) + joiners],
  ['baloo-paaji-2', 'gurmukhi', letters(0xa00, 0xa7f) + '।' + joiners],
  ['baloo-bhaijaan-2', 'arabic', ' ءآأؤئابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہھیےۓ،۔؟ًٌٍَُِّْ' + joiners],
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
  await make(script, family, script, text, { min: 400, max: 600 });
}
