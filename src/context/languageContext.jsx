import { createContext, useEffect, useState } from "react";

const tr = {
  en: {
    title: "Rafiq Al-Salat",
    Fajr: "Fajr",
    Dhuhr: "Dhuhr",
    Asr: "Asr",
    Maghrib: "Maghrib",
    Isha: "Isha",
    todayPrayers: "Today's Prayers",
    timeLeft: "Time Left",
    nextPrayer: "Next Prayer",
  },
  ar: {
    title: "رفيق الصلاة",
    Fajr: "الفجر",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
    todayPrayers: "صلوات اليوم",
    timeLeft: "الوقت المتبقي",
    nextPrayer: "الصلاة القادمة",
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState({ id: 1, name: "English", value: "en" });
  const [translations, setTranslations] = useState(tr.en);

  // Charger la langue depuis chrome.storage au démarrage
  useEffect(() => {
    chrome.storage.local.get("language", (data) => {
      if (data.language) {
        setLang(data.language);
        setTranslations(tr[data.language.value] || tr.en);
      }
    });
  }, []);

  // Sauvegarder dans chrome.storage quand on change la langue
  useEffect(() => {
    chrome.storage.local.set({ language: lang }, () => {
      console.log("Language set to", lang);
      setTranslations(tr[lang.value] || tr.en);
    });
  }, [lang]);

  //   const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations }}>
      {children}
    </LanguageContext.Provider>
  );
};
export default LanguageContext;
