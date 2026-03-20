import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// This is our translation dictionary
const resources = {
  en: {
    translation: {
      "explore": "Explore",
      "ai_guide": "AI Guide",
      "virtual_tour": "360° Tour",
      "smart_qr": "Smart QR",
      "offline": "Offline",
      "welcome": "Smart Tourism & Heritage Preservation",
      "subtitle": "Explore India's rich culture, monuments, and traditions.",
      "cultural_stories": "Cultural Stories & Traditions"
    }
  },
  hi: {
    translation: {
      "explore": "अन्वेषण करें",
      "ai_guide": "एआई गाइड",
      "virtual_tour": "360° टूर",
      "smart_qr": "स्मार्ट क्यूआर",
      "offline": "ऑफ़लाइन",
      "welcome": "स्मार्ट पर्यटन और विरासत संरक्षण",
      "subtitle": "भारत की समृद्ध संस्कृति, स्मारकों और परंपराओं का अन्वेषण करें।",
      "cultural_stories": "सांस्कृतिक कहानियाँ और परंपराएँ"
    }
  },
  gu: {
    translation: {
      "explore": "અન્વેષણ કરો",
      "ai_guide": "એઆઈ માર્ગદર્શક",
      "virtual_tour": "360° પ્રવાસ",
      "smart_qr": "સ્માર્ટ ક્યૂઆર",
      "offline": "ઑફલાઇન",
      "welcome": "સ્માર્ટ ટુરિઝમ અને હેરિટેજ પ્રિઝર્વેશન",
      "subtitle": "ભારતની સમૃદ્ધ સંસ્કૃતિ, સ્મારકો અને પરંપરાઓનું અન્વેષણ કરો.",
      "cultural_stories": "સાંસ્કૃતિક વાર્તાઓ અને પરંપરાઓ"
    }
  },
  ta: {
    translation: {
      "explore": "ஆராயுங்கள்",
      "ai_guide": "AI வழிகாட்டி",
      "virtual_tour": "360° சுற்றுலா",
      "smart_qr": "ஸ்மார்ட் QR",
      "offline": "ஆஃப்லைன்",
      "welcome": "ஸ்மார்ட் சுற்றுலா மற்றும் பாரம்பரிய பாதுகாப்பு",
      "subtitle": "இந்தியாவின் வளமான கலாச்சாரம், நினைவுச்சின்னங்கள் மற்றும் மரபுகளை ஆராயுங்கள்.",
      "cultural_stories": "கலாச்சார கதைகள் மற்றும் மரபுகள்"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // React already escapes values safely
    }
  });

export default i18n;