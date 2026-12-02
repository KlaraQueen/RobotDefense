import { FlagButton, PolishFlag, BritishFlag } from "./styled";

export default function LanguageFlag({ language, label, onClick }) {
  return (
    <FlagButton
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {language === "pl" ? (
        <PolishFlag viewBox="0 0 30 20" aria-hidden="true">
          <path d="M0 0h30v10H0z" />
          <path d="M0 10h30v10H0z" />
        </PolishFlag>
      ) : (
        <BritishFlag viewBox="0 0 30 20" aria-hidden="true">
          <path d="M0 0h30v20H0z" />
          <path d="M0 0l30 20M30 0L0 20" />
          <path d="M0 0l30 20M30 0L0 20" />
          <path d="M15 0v20M0 10h30" />
          <path d="M15 0v20M0 10h30" />
        </BritishFlag>
      )}
    </FlagButton>
  );
}
