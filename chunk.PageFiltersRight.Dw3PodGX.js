import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{Jt as r,Kt as i,Qt as a,Xt as o,Yt as s,Zt as c,_n as l,hn as u,jn as d,pn as f,tn as p,un as m,wn as h,xn as g}from"./chunk.vendor.DfDYYihs.js";import{t as _}from"./chunk.AlohaExample.j9Vizbxj.js";import{t as v}from"./chunk.AFilters.ChXlPh1S.js";import{t as y}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as b,t as x}from"./chunk.ATranslation.C7PPB2JP.js";function S(){return{codeHtml:`<a-filters
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
></a-filters>
<pre class="a_mt_3">appliedModel: {{ appliedModel }}</pre>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightCenter",
  components: {
    AFilters,
  },
  setup() {
    const data = [
      { id: "aloha_1", label: "Aloha 1" },
      { id: "aloha_2", label: "Aloha 2" },
      { id: "aloha_3", label: "Aloha 3" },
    ];

    const filters = [
      {
        type: "select",
        id: "pinned",
        label: "hasNotClose",
        hasNotClose: true,
        keyId: "id",
        keyLabel: "label",
        deselectable: false,
        data,
      },
      {
        type: "text",
        id: "hidden",
        label: "hideFilterCenter",
        hideFilterCenter: true,
      },
      {
        type: "checkbox",
        id: "checkbox",
        label: "checkbox",
        keyId: "id",
        keyLabel: "label",
        data,
      },
    ];

    const appliedModel = ref({
      pinned: "aloha_1",
      hidden: "Aloha",
      checkbox: ["aloha_2", "aloha_3"],
    });

    return {
      appliedModel,
      filters,
    };
  },
};`}}var w={name:`PageFiltersRightCenter`,components:{AFilters:v,AlohaExample:_},setup(){let{codeHtml:e}=S(),{codeJs:t}=C(),n=[{id:`aloha_1`,label:`Aloha 1`},{id:`aloha_2`,label:`Aloha 2`},{id:`aloha_3`,label:`Aloha 3`}],r=[{type:`select`,id:`pinned`,label:`hasNotClose`,hasNotClose:!0,keyId:`id`,keyLabel:`label`,deselectable:!1,data:n},{type:`text`,id:`hidden`,label:`hideFilterCenter`,hideFilterCenter:!0},{type:`checkbox`,id:`checkbox`,label:`checkbox`,keyId:`id`,keyLabel:`label`,data:n}];return{appliedModel:h({pinned:`aloha_1`,hidden:`Aloha`,checkbox:[`aloha_2`,`aloha_3`]}),codeHtml:e,codeJs:t,filters:r}}},T={class:`a_mt_3`};function E(e,t,n,r,i,a){let c=l(`a-filters`),u=l(`aloha-example`);return f(),o(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_FILTERS_RIGHT_GROUP_CENTER_HEADER_`,description:`_A_FILTERS_RIGHT_GROUP_CENTER_DESCRIPTION_`,props:[`filters`,`v-model:applied-model`]},{default:g(()=>[p(c,{"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,filters:e.filters,view:`right`},null,8,[`applied-model`,`filters`]),s(`pre`,T,`appliedModel: `+d(e.appliedModel),1)]),_:1},8,[`code-html`,`code-js`])}var D=y(w,[[`render`,E]]);function O(){return{codeHtml:`<a-filters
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
</div>`}}function k(){return{codeJs:`import {
  computed,
  onMounted,
  ref,
} from "vue";

import {
  AFilters,
  ATranslation,
} from "aloha-vue";

export default {
  name: "PageFiltersRightContent",
  components: {
    AFilters,
    ATranslation,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "city",
        label: "_A_FILTERS_RIGHT_EXAMPLE_CITY_",
      },
      {
        type: "checkbox",
        id: "country",
        label: "_A_FILTERS_RIGHT_EXAMPLE_COUNTRY_",
        keyId: "id",
        keyLabel: "label",
        data: [
          { id: "AT", label: "AT" },
          { id: "CH", label: "CH" },
          { id: "DE", label: "DE" },
        ],
      },
    ];

    const cities = [
      { name: "Berlin", country: "DE" },
      { name: "Bern", country: "CH" },
      { name: "Graz", country: "AT" },
      { name: "Hamburg", country: "DE" },
      { name: "Köln", country: "DE" },
      { name: "Wien", country: "AT" },
      { name: "Zürich", country: "CH" },
    ];

    const appliedModel = ref({});
    const isMounted = ref(false);

    const citiesFiltered = computed(() => {
      const CITY = (appliedModel.value.city || "").toLowerCase();
      const COUNTRIES = appliedModel.value.country || [];
      return cities.filter(city => {
        return city.name.toLowerCase().includes(CITY) &&
          (!COUNTRIES.length || COUNTRIES.includes(city.country));
      });
    });

    // The target of the teleport must exist before AFilters is rendered.
    onMounted(() => {
      isMounted.value = true;
    });

    return {
      appliedModel,
      citiesFiltered,
      filters,
      isMounted,
    };
  },
};`}}var A={name:`PageFiltersRightContent`,components:{AFilters:v,AlohaExample:_,ATranslation:x},setup(){let{codeHtml:e}=O(),{codeJs:t}=k(),n=[{type:`text`,id:`city`,label:`_A_FILTERS_RIGHT_EXAMPLE_CITY_`},{type:`checkbox`,id:`country`,label:`_A_FILTERS_RIGHT_EXAMPLE_COUNTRY_`,keyId:`id`,keyLabel:`label`,data:[{id:`AT`,label:`AT`},{id:`CH`,label:`CH`},{id:`DE`,label:`DE`}]}],i=[{name:`Berlin`,country:`DE`},{name:`Bern`,country:`CH`},{name:`Graz`,country:`AT`},{name:`Hamburg`,country:`DE`},{name:`Köln`,country:`DE`},{name:`Wien`,country:`AT`},{name:`Zürich`,country:`CH`}],a=h({}),o=h(!1),s=r(()=>{let e=(a.value.city||``).toLowerCase(),t=a.value.country||[];return i.filter(n=>n.name.toLowerCase().includes(e)&&(!t.length||t.includes(n.country)))});return m(()=>{o.value=!0}),{appliedModel:a,citiesFiltered:s,codeHtml:e,codeJs:t,filters:n,isMounted:o}}},j={class:`a_columns a_columns_count_12`},M={class:`a_column a_column_8 a_column_12_mobile`},N={key:0,class:`a_mb_0`};function P(e,t,n,r,p,m){let h=l(`a-filters`),_=l(`a-translation`),v=l(`aloha-example`);return f(),o(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_FILTERS_RIGHT_GROUP_CONTENT_HEADER_`,description:`_A_FILTERS_RIGHT_GROUP_CONTENT_DESCRIPTION_`,props:[`view`,`view-right-teleport-selector`]},{default:g(()=>[e.isMounted?(f(),o(h,{key:0,"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,filters:e.filters,view:`right`,"view-right-teleport-selector":`#filters_right_content_aside`},null,8,[`applied-model`,`filters`])):c(``,!0),s(`div`,j,[s(`div`,M,[e.citiesFiltered.length?(f(),a(`ul`,N,[(f(!0),a(i,null,u(e.citiesFiltered,e=>(f(),a(`li`,{key:e.name},d(e.name)+` (`+d(e.country)+`)`,1))),128))])):(f(),o(_,{key:1,tag:`p`,text:`_A_FILTERS_RIGHT_EXAMPLE_NOT_FOUND_`}))]),t[1]||=s(`div`,{class:`a_column a_column_4 a_column_12_mobile`},[s(`aside`,{id:`filters_right_content_aside`})],-1)])]),_:1},8,[`code-html`,`code-js`])}var F=y(A,[[`render`,P]]);function I(){return{codeHtml:`<a-filters
  v-model:applied-model="appliedModel"
  :filters="filters"
  view="right"
></a-filters>
<pre class="a_mt_3">appliedModel: {{ appliedModel }}</pre>`}}function L(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AFilters,
} from "aloha-vue";

export default {
  name: "PageFiltersRightExample",
  components: {
    AFilters,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "aloha",
        label: "_A_PAGE_FILTER_TEXT_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_PAGE_FILTER_DATE_",
      },
      {
        type: "integer",
        id: "integer",
        label: "_A_PAGE_FILTER_INTEGER_",
      },
    ];

    const appliedModel = ref({});

    return {
      appliedModel,
      filters,
    };
  },
};`}}var R={name:`PageFiltersRightExample`,components:{AFilters:v,AlohaExample:_},setup(){let{codeHtml:e}=I(),{codeJs:t}=L();return{appliedModel:h({}),codeHtml:e,codeJs:t,filters:[{type:`text`,id:`aloha`,label:`_A_PAGE_FILTER_TEXT_`},{type:`date`,id:`date`,label:`_A_PAGE_FILTER_DATE_`},{type:`integer`,id:`integer`,label:`_A_PAGE_FILTER_INTEGER_`}]}}},z={class:`a_mt_3`};function B(e,t,n,r,i,a){let c=l(`a-filters`),u=l(`aloha-example`);return f(),o(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_FILTERS_RIGHT_GROUP_BASIC_DESCRIPTION_`,props:[`view`,`filters`,`v-model:applied-model`]},{default:g(()=>[p(c,{"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,filters:e.filters,view:`right`},null,8,[`applied-model`,`filters`]),s(`pre`,z,`appliedModel: `+d(e.appliedModel),1)]),_:1},8,[`code-html`,`code-js`])}var V=y(R,[[`render`,B]]);function H(){return{dataEvents:[{name:`update:applied-model`,description:`_A_FILTERS_RIGHT_EVENTS_UPDATE_APPLIED_MODEL_DESCRIPTION_`,type:`Function`},{name:`update:unapplied-model`,description:`_A_FILTERS_RIGHT_EVENTS_UPDATE_UNAPPLIED_MODEL_DESCRIPTION_`,type:`Function`}]}}function U(){let e=r(()=>b({placeholder:`_A_FILTERS_RIGHT_COMPONENT_NAME_`}));return{pageTitle:r(()=>`AFilters${e.value?` (${e.value})`:``}`)}}function W(){return{dataFilterOptions:[{name:`id`,description:`_A_FILTERS_OPTIONS_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!0},{name:`type`,description:`_A_FILTERS_OPTIONS_TYPE_DESCRIPTION_`,type:`String`,default:void 0,required:!0},{name:`label`,description:`_A_FILTERS_OPTIONS_LABEL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`children`,description:`_A_FILTERS_OPTIONS_CHILDREN_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`hasNotClose`,description:`_A_FILTERS_OPTIONS_HAS_NOT_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`hideFilterCenter`,description:`_A_FILTERS_OPTIONS_HIDE_FILTER_CENTER_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`slotName`,description:`_A_FILTERS_OPTIONS_SLOT_NAME_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`...`,description:`_A_FILTERS_OPTIONS_OTHER_DESCRIPTION_`,type:``,default:void 0,required:!1}],dataProps:[{name:`applied-model`,description:`_A_FILTERS_RIGHT_PROPS_APPLIED_MODEL_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`filter-center-btn-close-all-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_ALL_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_link a_btn_small`,required:!1},{name:`filter-center-btn-close-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filter-center-btn-go-to-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_GO_TO_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filter-center-btn-not-close-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_NOT_CLOSE_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filters`,description:`_A_FILTERS_PROPS_FILTERS_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_filters_")`,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`view`,description:`_A_FILTERS_PROPS_VIEW_DESCRIPTION_`,type:`"top" / "right"`,default:`"top"`,required:!1},{name:`view-right-teleport-selector`,description:`_A_FILTERS_PROPS_VIEW_RIGHT_TELEPORT_SELECTOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function G(){return{dataSlots:[{name:`[filter.slotName]`,description:`_A_FILTERS_SLOTS_SLOT_NAME_DESCRIPTION_`}]}}function K(){return{dataTranslate:[`_A_FILTERS_DESELECT_ALL_`,`_A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_`,`_A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_`,`_A_FILTERS_SELECTED_{{count}}_`]}}var q={name:`PageFiltersRight`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:x,PageFiltersRightCenter:D,PageFiltersRightContent:F,PageFiltersRightExample:V},setup(){let{pageTitle:e}=U(),{dataFilterOptions:t,dataProps:n}=W(),{dataSlots:r}=G(),{dataEvents:i}=H(),{dataTranslate:a}=K();return{dataEvents:i,dataFilterOptions:t,dataProps:n,dataSlots:r,dataTranslate:a,pageTitle:e}}};function J(e,t,n,r,i,a){let s=l(`a-translation`),c=l(`page-filters-right-example`),u=l(`page-filters-right-content`),d=l(`page-filters-right-center`),m=l(`aloha-table-props`),h=l(`aloha-table-translate`),_=l(`aloha-table-css-vars`),v=l(`aloha-page`);return f(),o(v,{"page-title":e.pageTitle},{body:g(()=>[p(s,{tag:`p`,html:`_A_FILTERS_RIGHT_COMPONENT_DESCRIPTION_`}),p(s,{tag:`p`,html:`_A_FILTERS_RIGHT_COMPONENT_DIFFERENCES_`}),p(c),p(u),p(d),p(m,{data:e.dataProps},null,8,[`data`]),p(m,{"table-label":`Filter`,data:e.dataFilterOptions},null,8,[`data`]),p(m,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),p(m,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),p(h,{data:e.dataTranslate},null,8,[`data`]),p(_,{files:`components/AFilters`})]),_:1},8,[`page-title`])}var Y=y(q,[[`render`,J]]);export{Y as default};