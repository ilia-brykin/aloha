export default function HtmlAPI() {
  const codeHtml = `<a-badge color="danger" :count="5"></a-badge>
<a-badge color="danger" :count="120"></a-badge>
<a-badge color="danger" :count="120" :max="999"></a-badge>
<a-badge color="danger" :count="0" show-zero></a-badge>`;

  return {
    codeHtml,
  };
}
