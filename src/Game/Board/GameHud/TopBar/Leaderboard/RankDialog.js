import { useEnglish } from "../../../../Language";
import { useEffect, useRef } from "react";
import { Panel } from "./styled";

export default function RankDialog({ children, label, id, dismiss }) {
  const ref = useRef(null);
  const english = useEnglish();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <Panel ref={ref} id={id} aria-label={label}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}>
      <header>
        <div><small>TOP 1000 · {english ? "Includes simulated scores" : "Zawiera wyniki symulowane"}</small><h2>{label}</h2></div>
        <button type="button" onClick={dismiss} aria-label={english ? "Close" : "Zamknij"}>×</button>
      </header>
      {children}
    </Panel>
  );
}
