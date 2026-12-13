export default function ClickAPI(props, { emit }, {
  blockInteraction,
  isBlocked,
}) {
  const onClick = (event, fromCapture = false) => {
    if (isBlocked.value) {
      return;
    }
    const ROOT = event.currentTarget;
    const TARGET = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
    const CONTROL = TARGET?.closest("a, button, input, select, textarea, label, summary, [role='button'], [role='link'], [tabindex], [contenteditable], .a_card");
    const IS_CARD_LINK = !!(CONTROL?.classList.contains("a_card__link") && CONTROL.parentElement === ROOT);
    if (IS_CARD_LINK !== fromCapture || (CONTROL && CONTROL !== ROOT && !IS_CARD_LINK)) {
      return;
    }
    emit("click", { props, $event: event });
  };

  const onClickCapture = event => {
    blockInteraction(event);
    // Emit before RouterLink handles the event so preventDefault can cancel navigation.
    onClick(event, true);
  };

  return {
    onClick,
    onClickCapture,
  };
}
