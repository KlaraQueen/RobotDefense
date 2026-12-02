import { useEffect, useRef } from "react";
import { Actions, CancelButton, ConfirmButton, Heading } from "./styled";

export default function ResetConfirmation({
  titleId,
  text,
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  return (
    <>
      <Heading id={titleId}>{text.confirmReset}</Heading>

      <Actions>
        <ConfirmButton type="button" onClick={onConfirm}>
          {text.confirmYes}
        </ConfirmButton>

        <CancelButton ref={cancelRef} type="button" onClick={onCancel}>
          {text.confirmNo}
        </CancelButton>
      </Actions>
    </>
  );
}
