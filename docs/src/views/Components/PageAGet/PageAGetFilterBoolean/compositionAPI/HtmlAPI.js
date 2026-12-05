export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="isActive"
  filter="boolean"
></a-get>
<a-get
  :data="user"
  key-label="isArchived"
  filter="boolean"
  :filter-parameters="{ trueValue: 'archived', falseValue: 'active' }"
></a-get>`;

  return {
    codeHtml,
  };
}
