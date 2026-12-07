export default function HtmlAPI() {
  const codeHtml = `<a-filters
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
></a-filters>
<pre class="a_mt_3">appliedModel: {{ appliedModel }}</pre>`;

  return {
    codeHtml,
  };
}
