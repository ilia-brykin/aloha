export default function HtmlAPI() {
  const codeHtml = `<a-cloak :skeleton="true"></a-cloak>
<a-cloak class="a_mt_4" :skeleton="{ rows: 5, avatar: true }"></a-cloak>`;

  return {
    codeHtml,
  };
}
