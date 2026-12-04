export default function HtmlAPI() {
  const codeHtml = `<a-radio
  v-model="variant"
  :data="dataVariant"
  label="skeleton"
  :inline="true"
></a-radio>
<a-radio
  v-model="rows"
  :data="dataRows"
  label="rows"
></a-radio>
<a-switch v-model="title" label="title"></a-switch>
<a-switch v-model="avatar" label="avatar"></a-switch>
<a-switch v-model="animated" label="animated"></a-switch>

<a-cloak :skeleton="skeleton"></a-cloak>`;

  return {
    codeHtml,
  };
}
