import { createContext, useContext, useState } from "react";

const SettingsContext = createContext();

const translations = {
  az: {
    home: "Ana Səhifə",
    about: "Haqqında",
    title: "Salam!",
    description: "Bu React Context və Router nümunəsidir."
  },
  en: {
    home: "Home",
    about: "About",
    title: "Hello!",
    description: "This is a React Context and Router example."
  }
};

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("az");

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const changeLanguage = (language) => {
    setLang(language);
  };

  const value = {
    theme,
    lang,
    toggleTheme,
    changeLanguage,
    words: translations[lang]
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
