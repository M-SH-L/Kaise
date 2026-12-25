import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { textSchema } from '../../src/content-rules/schema.ts';
import { makeSearch } from '../../src/search/search.ts';

const find = makeSearch(
  readdirSync('content/guides').map((id) => {
    const file = readFileSync(`content/guides/${id}/en.json`, 'utf8');
    const { title, who, searchWords } = textSchema.parse(JSON.parse(file));
    return { id, title, words: [title, who, ...searchWords].join(' ') };
  }),
);

/** What people type, in English and in Hindi written with English letters. */
it.each([
  ['aadhar download', 'aadhaar-download'],
  ['aadhaar address change', 'aadhaar-update'],
  ['aadhar mobile number', 'aadhaar-mobile'],
  ['new aadhaar baby', 'aadhaar-enrol'],
  ['pan card', 'pan-apply'],
  ['pan aadhaar link', 'pan-aadhaar-link'],
  ['voter id', 'voter-register'],
  ['rashan card', 'ration-card'],
  ['driving licence in phone', 'digilocker'],
  ['janam praman patra', 'birth-certificate'],
  ['sarkari yojana', 'find-schemes'],
  ['pm kisan', 'pm-kisan'],
  ['ayushman card', 'ayushman-card'],
  ['income tax return', 'itr-file'],
  ['pf balance', 'epf-uan'],
  ['pf kaise nikale', 'epf-withdraw'],
  ['fir', 'police-complaint'],
  ['ambulance', 'emergency-numbers'],
  ['bank khata kholna', 'bank-open'],
  ['kyc', 'bank-kyc'],
  ['subsidy', 'bank-aadhaar-dbt'],
  ['atm se paise', 'atm-use'],
  ['upi pin', 'upi-setup'],
  ['qr code', 'upi-pay'],
  ['paise kat gaye', 'upi-failed'],
  ['galat number par paise', 'upi-wrong-person'],
  ['atm card kho gaya', 'card-block'],
  ['digital arrest', 'fraud-signs'],
  ['loan app', 'loan-app-check'],
  ['hindi keyboard', 'phone-language'],
  ['bada text', 'phone-easier-to-use'],
  ['wifi', 'phone-data-wifi'],
  ['app install', 'phone-install-apps'],
  ['storage full', 'phone-storage'],
  ['phone chori ho gaya', 'phone-lost-stolen'],
  ['kitne sim mere naam', 'phone-sims-in-my-name'],
  ['spam call', 'phone-spam-calls'],
  ['email id', 'net-email-account'],
  ['gmail password bhul gaya', 'net-recover-account'],
  ['whatsapp hack', 'net-whatsapp-hacked'],
  ['whatsapp install', 'net-whatsapp-start'],
  ['fake news', 'net-fake-news'],
  ['pdf banana', 'net-scan-upload'],
  ['chatgpt', 'ai-start'],
  ['deepfake', 'ai-deepfakes'],
  ['application likhna', 'ai-write-letter'],
  ['train ticket', 'daily-train-ticket'],
  ['ticket cancel', 'daily-train-cancel'],
  ['gas booking', 'daily-gas-cylinder'],
  ['naukri', 'daily-find-job'],
])('finds "%s" in the first three', (query, id) => {
  expect(find(query)?.slice(0, 3)).toContain(id);
});
