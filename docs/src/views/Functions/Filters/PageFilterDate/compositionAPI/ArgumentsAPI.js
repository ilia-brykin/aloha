export default function ArgumentsAPI() {
  const argumentsText = [
    {
      value: "value",
      types: [
        "Any",
      ],
      text: "_PAGE_FILTER_DATE_ARGUMENTS_VALUE_",
    },
    {
      value: "[format=\"date\"]",
      types: [
        "String",
      ],
      text: "_PAGE_FILTER_DATE_ARGUMENTS_FORMAT_",
    },
    {
      value: "[locale]",
      types: [
        "String",
      ],
      text: "_PAGE_FILTER_DATE_ARGUMENTS_LOCALE_",
    },
  ];

  return {
    argumentsText,
  };
}
