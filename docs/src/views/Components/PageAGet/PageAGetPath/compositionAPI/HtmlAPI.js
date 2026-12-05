export default function HtmlAPI() {
  const codeHtml = `<a-get :data="user" key-label="tags[1]"></a-get>
<a-get :data="user" :key-label="['tags', 0]"></a-get>`;

  return {
    codeHtml,
  };
}
