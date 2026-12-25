import type { LanguageCode } from './languages.ts';

/** Words of the site itself. Guide text lives in content/guides. */
export interface UiText {
  tagline: string;
  comingSoon: string;
  notOfficial: string;
  otherLanguages: string;
  /** Shown while a native speaker has not checked the page. */
  unchecked: string;
}

export const ui: Record<LanguageCode, UiText> = {
  en: {
    tagline: 'How to do it, in simple words.',
    comingSoon: 'Simple guides are coming soon.',
    notOfficial: 'Kaise is a free guide. We are not the government, a bank or a company.',
    otherLanguages: 'Other languages',
    unchecked: 'A person has not checked this translation yet.',
  },
  hi: {
    tagline: 'काम कैसे करें, आसान शब्दों में।',
    comingSoon: 'आसान गाइड जल्द आ रही हैं।',
    notOfficial: 'Kaise एक मुफ़्त गाइड है। हम सरकार, बैंक या कंपनी नहीं हैं।',
    otherLanguages: 'दूसरी भाषाएँ',
    unchecked: 'इस अनुवाद को अभी किसी व्यक्ति ने नहीं जाँचा है।',
  },
  bn: {
    tagline: 'কীভাবে করবেন, সহজ কথায়।',
    comingSoon: 'সহজ গাইড শীঘ্রই আসছে।',
    notOfficial: 'Kaise একটি বিনামূল্যের গাইড। আমরা সরকার, ব্যাঙ্ক বা কোম্পানি নই।',
    otherLanguages: 'অন্যান্য ভাষা',
    unchecked: 'এই অনুবাদ এখনও কোনও মানুষ যাচাই করেননি।',
  },
  mr: {
    tagline: 'काम कसे करावे, सोप्या शब्दांत.',
    comingSoon: 'सोपी मार्गदर्शिका लवकरच येत आहे.',
    notOfficial: 'Kaise ही एक मोफत मार्गदर्शिका आहे. आम्ही सरकार, बँक किंवा कंपनी नाही.',
    otherLanguages: 'इतर भाषा',
    unchecked: 'हे भाषांतर अजून कोणत्याही व्यक्तीने तपासलेले नाही.',
  },
  te: {
    tagline: 'ఎలా చేయాలో, సులభమైన మాటల్లో.',
    comingSoon: 'సులభమైన గైడ్‌లు త్వరలో వస్తున్నాయి.',
    notOfficial: 'Kaise ఒక ఉచిత గైడ్. మేము ప్రభుత్వం, బ్యాంకు లేదా కంపెనీ కాదు.',
    otherLanguages: 'ఇతర భాషలు',
    unchecked: 'ఈ అనువాదాన్ని ఇంకా ఎవరూ తనిఖీ చేయలేదు.',
  },
  ta: {
    tagline: 'எப்படி செய்வது, எளிய சொற்களில்.',
    comingSoon: 'எளிய வழிகாட்டிகள் விரைவில் வருகின்றன.',
    notOfficial: 'Kaise ஒரு இலவச வழிகாட்டி. நாங்கள் அரசோ, வங்கியோ, நிறுவனமோ அல்ல.',
    otherLanguages: 'பிற மொழிகள்',
    unchecked: 'இந்த மொழிபெயர்ப்பை இன்னும் யாரும் சரிபார்க்கவில்லை.',
  },
  gu: {
    tagline: 'કેવી રીતે કરવું, સરળ શબ્દોમાં.',
    comingSoon: 'સરળ ગાઇડ જલ્દી આવી રહી છે.',
    notOfficial: 'Kaise એક મફત ગાઇડ છે. અમે સરકાર, બેંક કે કંપની નથી.',
    otherLanguages: 'બીજી ભાષાઓ',
    unchecked: 'આ અનુવાદ હજી કોઈ વ્યક્તિએ તપાસ્યો નથી.',
  },
  ur: {
    tagline: 'کام کیسے کریں، آسان لفظوں میں۔',
    comingSoon: 'آسان گائیڈ جلد آ رہی ہیں۔',
    notOfficial: 'Kaise ایک مفت گائیڈ ہے۔ ہم حکومت، بینک یا کمپنی نہیں ہیں۔',
    otherLanguages: 'دوسری زبانیں',
    unchecked: 'اس ترجمے کو ابھی کسی شخص نے نہیں جانچا۔',
  },
  kn: {
    tagline: 'ಹೇಗೆ ಮಾಡುವುದು, ಸರಳ ಮಾತುಗಳಲ್ಲಿ.',
    comingSoon: 'ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ.',
    notOfficial: 'Kaise ಒಂದು ಉಚಿತ ಮಾರ್ಗದರ್ಶಿ. ನಾವು ಸರ್ಕಾರ, ಬ್ಯಾಂಕ್ ಅಥವಾ ಕಂಪನಿ ಅಲ್ಲ.',
    otherLanguages: 'ಇತರ ಭಾಷೆಗಳು',
    unchecked: 'ಈ ಅನುವಾದವನ್ನು ಇನ್ನೂ ಯಾರೂ ಪರಿಶೀಲಿಸಿಲ್ಲ.',
  },
  or: {
    tagline: 'କେମିତି କରିବେ, ସରଳ ଭାଷାରେ।',
    comingSoon: 'ସରଳ ଗାଇଡ୍ ଶୀଘ୍ର ଆସୁଛି।',
    notOfficial: 'Kaise ଏକ ମାଗଣା ଗାଇଡ୍। ଆମେ ସରକାର, ବ୍ୟାଙ୍କ କିମ୍ବା କମ୍ପାନୀ ନୁହଁ।',
    otherLanguages: 'ଅନ୍ୟ ଭାଷା',
    unchecked: 'ଏହି ଅନୁବାଦକୁ ଏପର୍ଯ୍ୟନ୍ତ କେହି ଯାଞ୍ଚ କରିନାହାନ୍ତି।',
  },
  ml: {
    tagline: 'എങ്ങനെ ചെയ്യാം, ലളിതമായ വാക്കുകളിൽ.',
    comingSoon: 'ലളിതമായ ഗൈഡുകൾ ഉടൻ വരുന്നു.',
    notOfficial: 'Kaise ഒരു സൗജന്യ ഗൈഡ് ആണ്. ഞങ്ങൾ സർക്കാരോ ബാങ്കോ കമ്പനിയോ അല്ല.',
    otherLanguages: 'മറ്റ് ഭാഷകൾ',
    unchecked: 'ഈ വിവർത്തനം ഇതുവരെ ആരും പരിശോധിച്ചിട്ടില്ല.',
  },
  pa: {
    tagline: 'ਕੰਮ ਕਿਵੇਂ ਕਰੀਏ, ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ।',
    comingSoon: 'ਸੌਖੀਆਂ ਗਾਈਡਾਂ ਜਲਦੀ ਆ ਰਹੀਆਂ ਹਨ।',
    notOfficial: 'Kaise ਇੱਕ ਮੁਫ਼ਤ ਗਾਈਡ ਹੈ। ਅਸੀਂ ਸਰਕਾਰ, ਬੈਂਕ ਜਾਂ ਕੰਪਨੀ ਨਹੀਂ ਹਾਂ।',
    otherLanguages: 'ਹੋਰ ਭਾਸ਼ਾਵਾਂ',
    unchecked: 'ਇਸ ਅਨੁਵਾਦ ਦੀ ਅਜੇ ਕਿਸੇ ਨੇ ਜਾਂਚ ਨਹੀਂ ਕੀਤੀ।',
  },
  as: {
    tagline: 'কেনেকৈ কৰিব, সহজ ভাষাত।',
    comingSoon: 'সহজ গাইড সোনকালে আহি আছে।',
    notOfficial: 'Kaise এখন বিনামূলীয়া গাইড। আমি চৰকাৰ, বেংক বা কোম্পানী নহয়।',
    otherLanguages: 'অন্য ভাষা',
    unchecked: 'এই অনুবাদ এতিয়ালৈকে কোনেও পৰীক্ষা কৰা নাই।',
  },
};
