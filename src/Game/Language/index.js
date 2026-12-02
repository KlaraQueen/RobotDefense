import { useEffect, useState } from "react";
import translations from "../../data/language";

const storageKey = "monkey-defense.language";

function readLanguage() {
  try {
    return window.localStorage.getItem(storageKey) === "en" ? "en" : "pl";
  } catch {
    return "pl";
  }
}

export function useGameLanguage() {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // The selected language still applies during this visit.
    }
  }, [language]);

  const nextLanguage = language === "pl" ? "en" : "pl";

  function toggleLanguage(target = nextLanguage) {
    if (target === "pl" || target === "en") {
      setLanguage(target);
    }
  }

  return {
    language,
    nextLanguage,
    text: translations[language],
    toggleLanguage,
  };
}
