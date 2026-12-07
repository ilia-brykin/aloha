import {
  toRef,
} from "vue";

export default function StartSearchAPI(props, { emit }, {
  onUpdateModelFilters = () => {},
}) {
  const appliedModel = toRef(props, "appliedModel");
  const unappliedModel = toRef(props, "unappliedModel");

  const startSearch = () => {
    emit("update:appliedModel", unappliedModel.value);
    emit("startSearch", { model: unappliedModel.value });

    setTimeout(() => {
      onUpdateModelFilters({ fullModel: appliedModel.value });
    });
  };

  return {
    startSearch,
  };
}
