export default function HtmlAPI() {
  const codeHtml = `<a-get
  :data="user"
  key-label="title"
  :filter="['upperCase', 'limitTo']"
  :filter-parameters="[undefined, { limit: 10 }]"
></a-get>
<a-get
  :data="user"
  key-label="title"
  :filter="[{ name: 'titleCase' }, { name: 'limitTo', parameters: { limit: 12 } }]"
></a-get>`;

  return {
    codeHtml,
  };
}
