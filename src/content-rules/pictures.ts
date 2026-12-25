/** Every picture a step or guide can use. They are drawn in src/components/Picture.astro. */
export const pictures = [
  'aadhaar',
  'money-stuck',
  'alarm',
  'website',
  'tap',
  'code',
  'file-locked',
  'password',
  'wait',
  'payment',
  'money-back',
  'help',
  'save-number',
  'call',
  'call-now',
  'tell',
  'block',
  'report',
  'keep',
  // Sections of the site
  'building',
  'phone',
  'basket',
] as const;

export type PictureName = (typeof pictures)[number];
