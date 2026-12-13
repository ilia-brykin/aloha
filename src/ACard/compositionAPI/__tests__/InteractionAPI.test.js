import {
  reactive,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import InteractionAPI from "../InteractionAPI";

describe("ACard InteractionAPI", () => {
  it.each([
    { isDisabled: false, isLoading: false, blocked: false },
    { isDisabled: true, isLoading: false, blocked: true },
    { isDisabled: false, isLoading: true, blocked: true },
    { isDisabled: true, isLoading: true, blocked: true },
  ])("blocks interaction for disabled=$isDisabled, loading=$isLoading", ({ isDisabled, isLoading, blocked }) => {
    const props = reactive({ isDisabled, isLoading });
    const { blockInteraction, isBlocked } = InteractionAPI(props);
    const element = document.createElement("div");
    const nextListener = vi.fn();
    element.addEventListener("click", blockInteraction);
    element.addEventListener("click", nextListener);
    const event = new MouseEvent("click", { cancelable: true });

    const result = element.dispatchEvent(event);

    expect(isBlocked.value).toBe(blocked);
    expect(event.defaultPrevented).toBe(blocked);
    expect(result).toBe(!blocked);
    expect(nextListener).toHaveBeenCalledTimes(blocked ? 0 : 1);
  });

  it("reacts to both flags and stays blocked until both are cleared", () => {
    const props = reactive({ isDisabled: false, isLoading: false });
    const { blockInteraction, isBlocked } = InteractionAPI(props);
    const event = { preventDefault: vi.fn(), stopImmediatePropagation: vi.fn() };

    expect(isBlocked.value).toBe(false);
    props.isLoading = true;
    expect(isBlocked.value).toBe(true);
    props.isDisabled = true;
    props.isLoading = false;
    expect(isBlocked.value).toBe(true);
    blockInteraction(event);
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(event.stopImmediatePropagation).toHaveBeenCalledOnce();

    props.isDisabled = false;
    expect(isBlocked.value).toBe(false);
    blockInteraction(event);
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(event.stopImmediatePropagation).toHaveBeenCalledOnce();
  });
});
