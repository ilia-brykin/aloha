export default function HtmlAPI() {
  const codeHtml = `<a-cloak :skeleton="true"></a-cloak>
<a-cloak class="a_mt_4" :skeleton="{ rows: 3 }"></a-cloak>
<a-cloak class="a_mt_4" :skeleton="{ rows: 2, title: true, avatar: true }"></a-cloak>`;

  return {
    codeHtml,
  };
}
