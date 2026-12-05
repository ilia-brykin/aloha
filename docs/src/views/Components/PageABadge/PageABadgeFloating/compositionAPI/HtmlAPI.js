export default function HtmlAPI() {
  const codeHtml = `<a-badge color="danger" :count="3">
  <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
</a-badge>
<a-badge color="success" is-dot placement="top-start">
  <a-button class="a_btn a_btn_secondary" text="Online"></a-button>
</a-badge>`;

  return {
    codeHtml,
  };
}
