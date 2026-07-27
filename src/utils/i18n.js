const STORAGE_KEY = 'pdfforge-language';
const DEFAULT_LANGUAGE = 'en';

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'es', label: 'Español', native: 'Español' },
  { code: 'hi', label: 'हिन्दी', native: 'हिन्दी' },
  { code: 'fr', label: 'Français', native: 'Français' },
];

const translations = {
  en: {
    appName: 'PDFForge',
    navHome: 'Home',
    navAllTools: 'All Tools',
    navCta: 'Get Started',
    languageLabel: 'Choose language',
    themeToggleLabel: 'Switch to light mode',
    themeToggleLabelLight: 'Switch to dark mode',
    heroBadge: '100% Private — Files never leave your browser',
    heroTitle: 'Every PDF tool you need,',
    heroTitleAccent: 'right in your browser',
    heroSubtitle: 'Merge, split, compress, convert, and edit PDF files with ease. All processing happens locally — your documents stay private and secure.',
    heroPrimaryCta: 'Start with Merge PDF',
    heroSecondaryCta: 'Browse All Tools',
    toolsSectionTitle: 'All PDF Tools',
    toolsSectionDesc: 'Select a tool to get started — it is free and requires no sign-up',
    featurePrivacyTitle: '100% Private',
    featurePrivacyDesc: 'All processing happens in your browser. Your files never get uploaded to any server.',
    featureFastTitle: 'Lightning Fast',
    featureFastDesc: 'No waiting for uploads or downloads. Everything processes instantly on your device.',
    featureFreeTitle: 'Completely Free',
    featureFreeDesc: 'No sign-up, no limits, no watermarks. Use all tools as much as you want.',
    footerAbout: 'About',
    footerTools: 'Tools',
    footerMoreTools: 'More Tools',
    footerHome: 'Home',
    footerPrivacy: 'Privacy — files stay local',
    footerNoSignup: 'No sign-up needed',
    footerFree: '100% Free',
    backToTools: 'Back to all tools',
    optionsTitle: 'Options',
    htmlTitle: 'Enter HTML Content',
    htmlLabel: 'Paste your HTML code below',
    htmlPlaceholder: '<html>\n<body>\n  <h1>Hello World</h1>\n  <p>Your content here...</p>\n</body>\n</html>',
    uploadPrompt: 'Please select a file first.',
    processing: 'Processing...',
    errorTitle: 'Something went wrong',
    errorMessage: 'An error occurred while processing your file.',
    retry: 'Try Again',
    processButton: 'Convert to PDF',
    mobileTools: 'Tools',
  },
  es: {
    appName: 'PDFForge',
    navHome: 'Inicio',
    navAllTools: 'Todas las herramientas',
    navCta: 'Comenzar',
    languageLabel: 'Elegir idioma',
    themeToggleLabel: 'Cambiar a modo claro',
    themeToggleLabelLight: 'Cambiar a modo oscuro',
    heroBadge: '100% Privado — Los archivos nunca salen de tu navegador',
    heroTitle: 'Cada herramienta de PDF que necesitas,',
    heroTitleAccent: 'justo en tu navegador',
    heroSubtitle: 'Combina, divide, comprime, convierte y edita archivos PDF con facilidad. Todo el procesamiento ocurre localmente — tus documentos permanecen privados y seguros.',
    heroPrimaryCta: 'Comienza con Combinar PDF',
    heroSecondaryCta: 'Explorar todas las herramientas',
    toolsSectionTitle: 'Todas las herramientas de PDF',
    toolsSectionDesc: 'Selecciona una herramienta para comenzar — es gratis y no requiere registro',
    featurePrivacyTitle: '100% Privado',
    featurePrivacyDesc: 'Todo el procesamiento ocurre en tu navegador. Tus archivos nunca se suben a ningún servidor.',
    featureFastTitle: 'Rápido como un rayo',
    featureFastDesc: 'Sin esperas para subir o descargar. Todo se procesa al instante en tu dispositivo.',
    featureFreeTitle: 'Completamente gratis',
    featureFreeDesc: 'Sin registro, sin límites, sin marcas de agua. Usa todas las herramientas tantas veces como quieras.',
    footerAbout: 'Acerca de',
    footerTools: 'Herramientas',
    footerMoreTools: 'Más herramientas',
    footerHome: 'Inicio',
    footerPrivacy: 'Privacidad — los archivos se quedan locales',
    footerNoSignup: 'No se necesita registro',
    footerFree: '100% Gratis',
    backToTools: 'Volver a todas las herramientas',
    optionsTitle: 'Opciones',
    htmlTitle: 'Introducir contenido HTML',
    htmlLabel: 'Pega tu código HTML abajo',
    htmlPlaceholder: '<html>\n<body>\n  <h1>Hola Mundo</h1>\n  <p>Tu contenido aquí...</p>\n</body>\n</html>',
    uploadPrompt: 'Por favor selecciona un archivo primero.',
    processing: 'Procesando...',
    errorTitle: 'Algo salió mal',
    errorMessage: 'Ocurrió un error al procesar tu archivo.',
    retry: 'Intentar de nuevo',
    processButton: 'Convertir a PDF',
    mobileTools: 'Herramientas',
  },
  hi: {
    appName: 'पीडीएफफोर्ज',
    navHome: 'होम',
    navAllTools: 'सभी टूल्स',
    navCta: 'शुरू करें',
    languageLabel: 'भाषा चुनें',
    themeToggleLabel: 'लाइट मोड पर स्विच करें',
    themeToggleLabelLight: 'डार्क मोड पर स्विच करें',
    heroBadge: '100% निजी — फाइलें आपके ब्राउज़र से बाहर नहीं जातीं',
    heroTitle: 'आपको हर PDF टूल चाहिए,',
    heroTitleAccent: 'सीधे आपके ब्राउज़र में',
    heroSubtitle: 'PDF फ़ाइलों को आसानी से मर्ज, स्प्लिट, कम्प्रेस, कन्वर्ट और एडिट करें। सब कुछ स्थानीय रूप से होता है — आपकी दस्तावेज़ें निजी और सुरक्षित रहती हैं।',
    heroPrimaryCta: 'PDF मर्ज के साथ शुरू करें',
    heroSecondaryCta: 'सभी टूल्स देखें',
    toolsSectionTitle: 'सभी PDF टूल्स',
    toolsSectionDesc: 'शुरू करने के लिए कोई टूल चुनें — यह मुफ्त है और रजिस्ट्रेशन की जरूरत नहीं है',
    featurePrivacyTitle: '100% निजी',
    featurePrivacyDesc: 'सभी प्रोसेसिंग आपके ब्राउज़र में होती है। आपकी फाइलें किसी भी सर्वर पर अपलोड नहीं होतीं।',
    featureFastTitle: 'तेज़ी से तेज',
    featureFastDesc: 'अपलोड या डाउनलोड के लिए इंतज़ार नहीं। सब कुछ आपके डिवाइस पर तुरंत प्रोसेस हो जाता है।',
    featureFreeTitle: 'पूरी तरह मुफ्त',
    featureFreeDesc: 'कोई साइन-अप नहीं, कोई सीमा नहीं, कोई वॉटरमार्क नहीं। जितना चाहें उतना इस्तेमाल करें।',
    footerAbout: 'के बारे में',
    footerTools: 'टूल्स',
    footerMoreTools: 'अधिक टूल्स',
    footerHome: 'होम',
    footerPrivacy: 'गोपनीयता — फाइलें स्थानीय रहती हैं',
    footerNoSignup: 'कोई साइन-अप नहीं',
    footerFree: '100% मुफ्त',
    backToTools: 'सभी टूल्स पर वापस',
    optionsTitle: 'विकल्प',
    htmlTitle: 'HTML सामग्री दर्ज करें',
    htmlLabel: 'नीचे अपना HTML कोड पेस्ट करें',
    htmlPlaceholder: '<html>\n<body>\n  <h1>नमस्ते दुनिया</h1>\n  <p>आपकी सामग्री यहाँ...</p>\n</body>\n</html>',
    uploadPrompt: 'कृपया पहले एक फाइल चुनें।',
    processing: 'प्रोसेस किया जा रहा है...',
    errorTitle: 'कुछ गलत हो गया',
    errorMessage: 'आपकी फाइल प्रोसेस करते समय कोई त्रुटि हुई।',
    retry: 'फिर से कोशिश करें',
    processButton: 'PDF में बदलें',
    mobileTools: 'टूल्स',
  },
  fr: {
    appName: 'PDFForge',
    navHome: 'Accueil',
    navAllTools: 'Tous les outils',
    navCta: 'Commencer',
    languageLabel: 'Choisir la langue',
    themeToggleLabel: 'Passer en mode clair',
    themeToggleLabelLight: 'Passer en mode sombre',
    heroBadge: '100% privé — Les fichiers ne quittent jamais votre navigateur',
    heroTitle: 'Chaque outil PDF dont vous avez besoin,',
    heroTitleAccent: 'directement dans votre navigateur',
    heroSubtitle: 'Fusionnez, découpez, compressez, convertissez et modifiez facilement des fichiers PDF. Tout le traitement se fait localement — vos documents restent privés et sécurisés.',
    heroPrimaryCta: 'Commencer avec Fusionner PDF',
    heroSecondaryCta: 'Parcourir tous les outils',
    toolsSectionTitle: 'Tous les outils PDF',
    toolsSectionDesc: 'Sélectionnez un outil pour commencer — c’est gratuit et ne nécessite aucune inscription',
    featurePrivacyTitle: '100% privé',
    featurePrivacyDesc: 'Tout le traitement se fait dans votre navigateur. Vos fichiers ne sont jamais téléchargés sur un serveur.',
    featureFastTitle: 'Ultra rapide',
    featureFastDesc: 'Pas d’attente pour les téléchargements ou les chargements. Tout se traite instantanément sur votre appareil.',
    featureFreeTitle: 'Entièrement gratuit',
    featureFreeDesc: 'Aucune inscription, aucune limite, aucun filigrane. Utilisez tous les outils autant que vous le souhaitez.',
    footerAbout: 'À propos',
    footerTools: 'Outils',
    footerMoreTools: 'Plus d’outils',
    footerHome: 'Accueil',
    footerPrivacy: 'Confidentialité — les fichiers restent locaux',
    footerNoSignup: 'Aucune inscription requise',
    footerFree: '100% gratuit',
    backToTools: 'Retour à tous les outils',
    optionsTitle: 'Options',
    htmlTitle: 'Saisir du contenu HTML',
    htmlLabel: 'Collez votre code HTML ci-dessous',
    htmlPlaceholder: '<html>\n<body>\n  <h1>Bonjour le monde</h1>\n  <p>Votre contenu ici...</p>\n</body>\n</html>',
    uploadPrompt: 'Veuillez d’abord sélectionner un fichier.',
    processing: 'Traitement...',
    errorTitle: 'Quelque chose a mal tourné',
    errorMessage: 'Une erreur s’est produite lors du traitement de votre fichier.',
    retry: 'Réessayer',
    processButton: 'Convertir en PDF',
    mobileTools: 'Outils',
  },
};

export function getCurrentLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved && translations[saved] ? saved : DEFAULT_LANGUAGE;
}

export function initializeLanguage() {
  applyLanguage(getCurrentLanguage());
}

export function applyLanguage(languageCode) {
  const lang = translations[languageCode] ? languageCode : DEFAULT_LANGUAGE;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, lang);
    window.dispatchEvent(new CustomEvent('languagechange'));
  }
}

export function setLanguage(languageCode) {
  applyLanguage(languageCode);
}

export function t(key, fallback = '') {
  const lang = getCurrentLanguage();
  return translations[lang]?.[key] || translations[DEFAULT_LANGUAGE][key] || fallback || key;
}

export function getLanguageLabel(code) {
  return LANGUAGES.find((language) => language.code === code)?.native || code;
}
