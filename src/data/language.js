import * as game from "./LanguageTexts/game";
import * as shop from "./LanguageTexts/shop";
import * as ads from "./LanguageTexts/ads";

const language = {
  pl: { ...game.pl, ...shop.pl, ...ads.pl },
  en: { ...game.en, ...shop.en, ...ads.en },
};

export default language;
