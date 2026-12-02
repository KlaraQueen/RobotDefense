import { Flag, FlagButton } from "./styled";

export default function LanguageButton({ nextLanguage, label, onClick }) {
  return (
    <FlagButton
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Flag aria-hidden="true" $language={nextLanguage} />
    </FlagButton>
  );
}
