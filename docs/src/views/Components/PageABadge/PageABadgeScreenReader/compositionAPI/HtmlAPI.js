export default function HtmlAPI() {
  const codeHtml = `<a-badge
  color="danger"
  :count="3"
  text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
></a-badge>`;

  return {
    codeHtml,
  };
}
