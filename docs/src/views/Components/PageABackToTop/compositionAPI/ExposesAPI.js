export default function ExposesAPI() {
  const dataExposes = [
    {
      name: "isVisible",
      description: "_A_BACK_TO_TOP_EXPOSES_IS_VISIBLE_DESCRIPTION_",
      type: "Object",
    },
    {
      name: "scrollToTop",
      description: "_A_BACK_TO_TOP_EXPOSES_SCROLL_TO_TOP_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataExposes,
  };
}
