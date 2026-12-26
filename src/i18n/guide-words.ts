import type { Guide } from '../content-rules/schema.ts';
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
  /** On a live guide that nobody has tried yet. */
  untested: string;
  /** Takes the place of checkedOn on an untested guide. */
  readOn: string;
  /** Under a helpline that nobody at Kaise has called. */
  notCalled: string;
  /** The three parts of the site. */
  sections: Record<SectionId, string>;
  /** Headings inside a part with many guides. */
  areas: Record<Guide['area'], string>;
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
    untested: 'Not tested yet. Nobody has tried these steps.',
    readOn: 'We read the sources on',
    notCalled: 'We have not called this number yet',
    areas: {
      'identity-papers': 'Identity papers',
      certificates: 'Certificates',
      'schemes-benefits': 'Government schemes',
      'land-home-vehicle': 'Land, home and vehicle',
      'rights-complaints': 'Police and emergencies',
      'work-tax-pension': 'Work, tax and PF',
      'bank-account': 'Bank account',
      'upi-online-banking': 'UPI payments',
      'fraud-complaints': 'Fraud and complaints',
      'loans-savings-insurance': 'Loans and savings',
      phone: 'Phone',
      internet: 'Internet and WhatsApp',
      ai: 'AI',
      everyday: 'Everyday life',
    },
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
    untested: 'अभी परखी नहीं गई। ये कदम किसी ने करके नहीं देखे।',
    readOn: 'स्रोत पढ़ने की तारीख',
    notCalled: 'इस नंबर पर हमने अभी कॉल नहीं किया है',
    areas: {
      'identity-papers': 'पहचान के काग़ज़',
      certificates: 'प्रमाण पत्र',
      'schemes-benefits': 'सरकारी योजनाएँ',
      'land-home-vehicle': 'ज़मीन, घर और गाड़ी',
      'rights-complaints': 'पुलिस और आपात मदद',
      'work-tax-pension': 'काम, टैक्स और PF',
      'bank-account': 'बैंक खाता',
      'upi-online-banking': 'UPI पेमेंट',
      'fraud-complaints': 'ठगी और शिकायत',
      'loans-savings-insurance': 'लोन और बचत',
      phone: 'फ़ोन',
      internet: 'इंटरनेट और WhatsApp',
      ai: 'AI',
      everyday: 'रोज़मर्रा के काम',
    },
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
    untested: 'এখনও পরীক্ষা করা হয়নি। কেউ এই ধাপগুলি করে দেখেননি।',
    readOn: 'সূত্র পড়ার তারিখ',
    notCalled: 'এই নম্বরে আমরা এখনও ফোন করিনি',
    areas: {
      'identity-papers': 'পরিচয়পত্র',
      certificates: 'সার্টিফিকেট',
      'schemes-benefits': 'সরকারি প্রকল্প',
      'land-home-vehicle': 'জমি, বাড়ি ও গাড়ি',
      'rights-complaints': 'পুলিশ ও জরুরি সাহায্য',
      'work-tax-pension': 'কাজ, কর ও PF',
      'bank-account': 'ব্যাঙ্ক অ্যাকাউন্ট',
      'upi-online-banking': 'UPI পেমেন্ট',
      'fraud-complaints': 'প্রতারণা ও অভিযোগ',
      'loans-savings-insurance': 'ঋণ ও সঞ্চয়',
      phone: 'ফোন',
      internet: 'ইন্টারনেট ও WhatsApp',
      ai: 'AI',
      everyday: 'রোজকার কাজ',
    },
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
    untested: 'இன்னும் சோதிக்கவில்லை. இந்தப் படிகளை யாரும் செய்து பார்க்கவில்லை.',
    readOn: 'ஆதாரங்களைப் படித்த நாள்',
    notCalled: 'இந்த எண்ணை நாங்கள் இன்னும் அழைக்கவில்லை',
    areas: {
      'identity-papers': 'அடையாள ஆவணங்கள்',
      certificates: 'சான்றிதழ்கள்',
      'schemes-benefits': 'அரசு திட்டங்கள்',
      'land-home-vehicle': 'நிலம், வீடு, வாகனம்',
      'rights-complaints': 'காவல் மற்றும் அவசர உதவி',
      'work-tax-pension': 'வேலை, வரி, PF',
      'bank-account': 'வங்கிக் கணக்கு',
      'upi-online-banking': 'UPI கட்டணம்',
      'fraud-complaints': 'மோசடி மற்றும் புகார்',
      'loans-savings-insurance': 'கடன் மற்றும் சேமிப்பு',
      phone: 'போன்',
      internet: 'இணையம் மற்றும் WhatsApp',
      ai: 'AI',
      everyday: 'அன்றாட வாழ்க்கை',
    },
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
    untested: 'ابھی آزمائی نہیں گئی۔ یہ قدم کسی نے کر کے نہیں دیکھے۔',
    readOn: 'ذرائع پڑھنے کی تاریخ',
    notCalled: 'اس نمبر پر ہم نے ابھی کال نہیں کی',
    areas: {
      'identity-papers': 'شناختی کاغذات',
      certificates: 'سرٹیفکیٹ',
      'schemes-benefits': 'سرکاری اسکیمیں',
      'land-home-vehicle': 'زمین، گھر اور گاڑی',
      'rights-complaints': 'پولیس اور ہنگامی مدد',
      'work-tax-pension': 'کام، ٹیکس اور PF',
      'bank-account': 'بینک اکاؤنٹ',
      'upi-online-banking': 'UPI پیمنٹ',
      'fraud-complaints': 'ٹھگی اور شکایت',
      'loans-savings-insurance': 'قرض اور بچت',
      phone: 'فون',
      internet: 'انٹرنیٹ اور WhatsApp',
      ai: 'AI',
      everyday: 'روزمرہ کے کام',
    },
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
