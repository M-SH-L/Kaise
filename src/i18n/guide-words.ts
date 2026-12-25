import type { SectionId } from '../content/sections.ts';
import type { LanguageCode } from './languages.ts';

/** Words around a guide. A language needs these before it can have guides. */
export interface GuideWords {
  /** On every page, in the bar at the top. */
  notOfficial: string;
  language: string;
  help: string;
  start: string;
  next: string;
  needs: string;
  cost: string;
  time: string;
  /** {n} is this step, {total} is the number of steps. */
  step: string;
  safe: string;
  problem: string;
  official: string;
  call: string;
  open: string;
  checkedOn: string;
  sources: string;
  /** Rules can change. */
  change: string;
  /** Kaise never asks for secrets or money. */
  neverAsks: string;
  allGuides: string;
  draft: string;
  /** The three parts of the site. */
  sections: Record<SectionId, string>;
  /** Shown on a part that has no guides yet. */
  soon: string;
  search: string;
  searchHint: string;
  /** {n} is how many. */
  found: string;
  notFound: string;
}

export const guideWords: Partial<Record<LanguageCode, GuideWords>> = {
  en: {
    notOfficial: 'Free guide, not a government website',
    language: 'Language',
    help: 'What do you need help with?',
    start: 'Start',
    next: 'Next',
    needs: 'Keep these ready',
    cost: 'Cost',
    time: 'Time',
    step: 'Step {n} of {total}',
    safe: 'Stay safe',
    problem: 'Something went wrong?',
    official: 'Official help',
    call: 'Call',
    open: 'Open',
    checkedOn: 'We checked this on',
    sources: 'Where this comes from',
    change: 'Rules and fees can change. Check the official website before you pay.',
    neverAsks: 'Kaise never asks for your OTP, PIN, password or money.',
    allGuides: 'All guides',
    draft: 'Draft. We are still checking this guide.',
    sections: {
      official: 'Government and bank',
      tech: 'Phone, internet and AI',
      everyday: 'Everyday life',
    },
    soon: 'Coming soon',
    search: 'Search all guides',
    searchHint: 'Type a word, like Aadhaar',
    found: 'Guides found: {n}',
    notFound: 'No guide found. Try another word.',
  },
  hi: {
    notOfficial: 'मुफ़्त गाइड, सरकारी वेबसाइट नहीं',
    language: 'भाषा',
    help: 'आपको किसमें मदद चाहिए?',
    start: 'शुरू करें',
    next: 'आगे',
    needs: 'ये तैयार रखें',
    cost: 'खर्च',
    time: 'समय',
    step: 'कदम {n} / {total}',
    safe: 'सावधान रहें',
    problem: 'कोई दिक्कत आई?',
    official: 'सरकारी मदद',
    call: 'कॉल करें',
    open: 'खोलें',
    checkedOn: 'जाँच की तारीख',
    sources: 'जानकारी कहाँ से ली',
    change: 'नियम और फ़ीस बदल सकते हैं। पैसे देने से पहले सरकारी वेबसाइट देखें।',
    neverAsks: 'Kaise कभी OTP, PIN, पासवर्ड या पैसे नहीं माँगता।',
    allGuides: 'सारी गाइड',
    draft: 'ड्राफ़्ट। इस गाइड की जाँच अभी चल रही है।',
    sections: { official: 'सरकारी काम और बैंक', tech: 'फ़ोन, इंटरनेट और AI', everyday: 'रोज़मर्रा के काम' },
    soon: 'जल्द आ रहा है',
    search: 'गाइड खोजें',
    searchHint: 'कोई शब्द लिखें, जैसे आधार',
    found: 'गाइड मिलीं: {n}',
    notFound: 'कोई गाइड नहीं मिली। दूसरा शब्द लिखें।',
  },
  bn: {
    notOfficial: 'বিনামূল্যের গাইড, সরকারি ওয়েবসাইট নয়',
    language: 'ভাষা',
    help: 'কীসে সাহায্য চান?',
    start: 'শুরু করুন',
    next: 'এরপর',
    needs: 'এগুলি হাতের কাছে রাখুন',
    cost: 'খরচ',
    time: 'সময়',
    step: 'ধাপ {n} / {total}',
    safe: 'সাবধানে থাকুন',
    problem: 'কোনও সমস্যা হয়েছে?',
    official: 'সরকারি সাহায্য',
    call: 'ফোন করুন',
    open: 'খুলুন',
    checkedOn: 'যাচাইয়ের তারিখ',
    sources: 'তথ্য কোথা থেকে নেওয়া',
    change: 'নিয়ম ও ফি বদলাতে পারে। টাকা দেওয়ার আগে সরকারি ওয়েবসাইট দেখুন।',
    neverAsks: 'Kaise কখনও OTP, PIN, পাসওয়ার্ড বা টাকা চায় না।',
    allGuides: 'সব গাইড',
    draft: 'খসড়া। এই গাইড এখনও যাচাই করা হচ্ছে।',
    sections: {
      official: 'সরকারি কাজ ও ব্যাঙ্ক',
      tech: 'ফোন, ইন্টারনেট ও AI',
      everyday: 'রোজকার কাজ',
    },
    soon: 'শীঘ্রই আসছে',
    search: 'গাইড খুঁজুন',
    searchHint: 'একটি শব্দ লিখুন, যেমন আধার',
    found: 'গাইড পাওয়া গেছে: {n}',
    notFound: 'কোনও গাইড পাওয়া যায়নি। অন্য শব্দ লিখুন।',
  },
  ta: {
    notOfficial: 'இலவச வழிகாட்டி, அரசு தளம் அல்ல',
    language: 'மொழி',
    help: 'உங்களுக்கு எதில் உதவி வேண்டும்?',
    start: 'தொடங்கு',
    next: 'அடுத்து',
    needs: 'இவற்றைத் தயாராக வையுங்கள்',
    cost: 'செலவு',
    time: 'நேரம்',
    step: 'படி {n} / {total}',
    safe: 'பாதுகாப்பாக இருங்கள்',
    problem: 'ஏதாவது சிக்கலா?',
    official: 'அரசு உதவி',
    call: 'அழைக்கவும்',
    open: 'திறக்கவும்',
    checkedOn: 'சரிபார்த்த நாள்',
    sources: 'தகவல் எங்கிருந்து வந்தது',
    change: 'விதிகளும் கட்டணமும் மாறலாம். பணம் கட்டும் முன் அரசு தளத்தைப் பாருங்கள்.',
    neverAsks: 'Kaise ஒருபோதும் OTP, PIN, கடவுச்சொல், பணம் கேட்காது.',
    allGuides: 'எல்லா வழிகாட்டிகளும்',
    draft: 'வரைவு. இந்த வழிகாட்டியை இன்னும் சரிபார்க்கிறோம்.',
    sections: { official: 'அரசு மற்றும் வங்கி', tech: 'போன், இணையம், AI', everyday: 'அன்றாட வாழ்க்கை' },
    soon: 'விரைவில் வரும்',
    search: 'வழிகாட்டி தேடு',
    searchHint: 'ஒரு சொல் எழுதுங்கள். உதாரணம்: ஆதார்',
    found: 'கிடைத்த வழிகாட்டிகள்: {n}',
    notFound: 'வழிகாட்டி கிடைக்கவில்லை. வேறு சொல் எழுதுங்கள்.',
  },
  ur: {
    notOfficial: 'مفت گائیڈ، سرکاری ویب سائٹ نہیں',
    language: 'زبان',
    help: 'آپ کو کس میں مدد چاہیے؟',
    start: 'شروع کریں',
    next: 'آگے',
    needs: 'یہ تیار رکھیں',
    cost: 'خرچ',
    time: 'وقت',
    step: '{total} میں سے قدم {n}',
    safe: 'محتاط رہیں',
    problem: 'کوئی مشکل آئی؟',
    official: 'سرکاری مدد',
    call: 'کال کریں',
    open: 'کھولیں',
    checkedOn: 'جانچ کی تاریخ',
    sources: 'معلومات کہاں سے لی',
    change: 'قاعدے اور فیس بدل سکتے ہیں۔ پیسے دینے سے پہلے سرکاری ویب سائٹ دیکھیں۔',
    neverAsks: 'Kaise کبھی OTP، PIN، پاس ورڈ یا پیسے نہیں مانگتا۔',
    allGuides: 'ساری گائیڈ',
    draft: 'مسودہ۔ اس گائیڈ کی جانچ ابھی جاری ہے۔',
    sections: {
      official: 'سرکاری کام اور بینک',
      tech: 'فون، انٹرنیٹ اور AI',
      everyday: 'روزمرہ کے کام',
    },
    soon: 'جلد آ رہا ہے',
    search: 'گائیڈ تلاش کریں',
    searchHint: 'کوئی لفظ لکھیں، جیسے آدھار',
    found: 'گائیڈ ملیں: {n}',
    notFound: 'کوئی گائیڈ نہیں ملی۔ دوسرا لفظ لکھیں۔',
  },
};
