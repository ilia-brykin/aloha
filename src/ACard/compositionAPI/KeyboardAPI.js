export default function KeyboardAPI(props, {
  isBlocked,
}) {
  let spacePressed = false;

  const isKeyboardTarget = event => event.target === event.currentTarget
    && !props.to && !props.href && props.tag !== "button"
    && !isBlocked.value
    && event.currentTarget.hasAttribute("tabindex")
    && ["button", "link"].includes(event.currentTarget.getAttribute("role"));

  const onKeydown = event => {
    if (!isKeyboardTarget(event)) {
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (!event.repeat) {
        event.currentTarget.click();
      }
    } else if (event.key === " " && event.currentTarget.getAttribute("role") === "button") {
      event.preventDefault();
      spacePressed = true;
    }
  };

  const onKeyup = event => {
    if (event.key === " ") {
      const WAS_PRESSED = spacePressed;
      spacePressed = false;
      if (WAS_PRESSED && isKeyboardTarget(event)) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }
  };

  const onBlur = () => {
    spacePressed = false;
  };

  return {
    onBlur,
    onKeydown,
    onKeyup,
  };
}
