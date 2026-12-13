import {
  computed,
} from "vue";

export default function InteractionAPI(props) {
  const isBlocked = computed(() => props.isDisabled || props.isLoading);

  const blockInteraction = event => {
    if (isBlocked.value) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  return {
    blockInteraction,
    isBlocked,
  };
}
