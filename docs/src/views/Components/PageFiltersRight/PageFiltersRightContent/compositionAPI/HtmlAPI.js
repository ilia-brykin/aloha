export default function HtmlAPI() {
  const codeHtml = `<a-filters
  v-if="isMounted"
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
  view-right-teleport-selector="#filters_right_content_aside"
></a-filters>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_8 a_column_12_mobile">
    <ul
      v-if="citiesFiltered.length"
      class="a_mb_0"
    >
      <li
        v-for="city in citiesFiltered"
        :key="city.name"
      >{{ city.name }} ({{ city.country }})</li>
    </ul>
    <a-translation
      v-else
      tag="p"
      text="_A_FILTERS_RIGHT_EXAMPLE_NOT_FOUND_"
    ></a-translation>
  </div>
  <div class="a_column a_column_4 a_column_12_mobile">
    <aside id="filters_right_content_aside"></aside>
  </div>
</div>`;

  return {
    codeHtml,
  };
}
