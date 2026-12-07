import{t as e}from"./chunk.AlohaPage.C6foIcTe.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaTableTranslate.DY_aX_us.js";import{Jt as r,Xt as i,_n as a,pn as o,tn as s,wn as c,xn as l}from"./chunk.vendor.DfDYYihs.js";import{t as u}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as d}from"./chunk.AlohaPaginationItems.Cxq1bPa1.js";import{r as f}from"./chunk.ATable.vD_eVHz6.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.ASwitch.CO96VLAB.js";import{d as h,v as g}from"./chunk.AFieldset.sUjnRhFC.js";import{l as _,t as v}from"./chunk.ATranslation.D4jANxcB.js";function y(){return{codeHtml:`<div 
  class="page_pagination__items"
>
  <div 
    v-for="blockNumber in blockNumbers"
    :key="blockNumber"
    class="page_pagination__item"
  >
    <span class="page_pagination__item_index">{{ blockNumber }}</span>
  </div>
</div>
<a-pagination
  :limit="limit"
  :limits-per-page="limitsPerPage"
  :max-pages="maxPages"
  :offset="offset"
  :rows-length="rowsLength"
  :total-count="totalCount"
  @update:limit="updateLimit"
  @update:offset="updateOffset"
></a-pagination>`}}function b(){return{codeJs:`import {
  computed,
  ref,
} from "vue";
import {
  APagination,
} from "aloha-vue";
    
export default {
  name: "PagePaginationBasic",
  components: {
    APagination,
  },
  setup() {
    const totalCount = ref(87);
    const limit = ref(10);
    const maxPages = ref(5);
    const offset = ref(0);
    
    const limitsPerPage = [
      "10",
      "25",
      "50",
      "100",
    ];
    
    const rowsLength = computed(() => {
      const remaining = totalCount.value - offset.value;
    
      if (remaining <= 0) {
        return 0;
      }
    
      return Math.min(remaining, limit.value);
    });
    
    const blockNumbers = computed(() => Array.from(
      {
        length: rowsLength.value,
      },
      (_, index) => offset.value + index + 1,
    ));
    
    const updateLimit = value => {
      limit.value = value;
      offset.value = 0;
    };
    
    const updateOffset = value => {
      offset.value = value;
    };
    
    return {
      blockNumbers,
      totalCount,
      limit,
      limitsPerPage,
      maxPages,
      offset,
      rowsLength,
      updateLimit,
      updateOffset,
    };
  },
};`}}var x={name:`PagePaginationBasic`,components:{AlohaExample:u,AlohaPaginationItems:d,APagination:f},setup(){let e=c(87),t=c(10),n=c(5),i=c(0),a=[`10`,`25`,`50`,`100`],o=r(()=>{let n=e.value-i.value;return n<=0?0:Math.min(n,t.value)}),s=e=>{t.value=e,i.value=0},l=e=>{i.value=e},{codeHtml:u}=y(),{codeJs:d}=b();return{codeHtml:u,codeJs:d,totalCount:e,limit:t,limitsPerPage:a,maxPages:n,offset:i,rowsLength:o,updateLimit:s,updateOffset:l}}};function S(e,t,n,r,c,u){let d=a(`aloha-pagination-items`),f=a(`a-pagination`),p=a(`aloha-example`);return o(),i(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:l(()=>[s(d,{length:e.rowsLength,offset:e.offset},null,8,[`length`,`offset`]),s(f,{limit:e.limit,"limits-per-page":e.limitsPerPage,"max-pages":e.maxPages,offset:e.offset,"rows-length":e.rowsLength,"total-count":e.totalCount,"onUpdate:limit":e.updateLimit,"onUpdate:offset":e.updateOffset},null,8,[`limit`,`limits-per-page`,`max-pages`,`offset`,`rows-length`,`total-count`,`onUpdate:limit`,`onUpdate:offset`])]),_:1},8,[`code-html`,`code-js`])}var C=p(x,[[`render`,S]]);function w(){return{codeHtml:`<a-switch
  class="a_mb_4"
  v-model="isDisabled"
  label="_LBL_DISABLED_"
></a-switch>
<div 
  class="page_pagination__items"
>
  <div 
    v-for="blockNumber in blockNumbers"
    :key="blockNumber"
    class="page_pagination__item"
  >
    <span class="page_pagination__item_index">{{ blockNumber }}</span>
  </div>
</div>
<a-pagination
  :disabled="isDisabled"
  :limit="limit"
  :limits-per-page="limitsPerPage"
  :max-pages="maxPages"
  :offset="offset"
  :rows-length="rowsLength"
  :total-count="totalCount"
  @update:limit="updateLimit"
  @update:offset="updateOffset"
></a-pagination>`}}function T(){return{codeJs:`import {
  computed,
  ref,
} from "vue";
import {
  APagination,
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PagePaginationDisabled",
  components: {
    APagination,
    ASwitch,
  },
  setup() {
    const totalCount = ref(123);
    const isDisabled = ref(true);
    const limit = ref(10);
    const maxPages = ref(5);
    const offset = ref(0);
        
    const limitsPerPage = [
      "10",
      "25",
      "50",
      "100",
    ];
    
    const rowsLength = computed(() => {
      const remaining = totalCount.value - offset.value;
    
      if (remaining <= 0) {
        return 0;
      }
    
      return Math.min(remaining, limit.value);
    });
    
    const blockNumbers = computed(() => Array.from(
      {
        length: rowsLength.value,
      },
      (_, index) => offset.value + index + 1,
    ));
    
    const updateLimit = value => {
      limit.value = value;
      offset.value = 0;
    };
    
    const updateOffset = value => {
      offset.value = value;
    };
    
    return {
      blockNumbers,
      totalCount,
      isDisabled,
      limit,
      limitsPerPage,
      maxPages,
      offset,
      rowsLength,
      updateLimit,
      updateOffset,
    };
  },
};`}}var E={name:`PagePaginationDisabled`,components:{AlohaExample:u,AlohaPaginationItems:d,APagination:f,ASwitch:m},setup(){let e=c(123),t=c(!0),n=c(10),i=c(5),a=c(0),o=[`10`,`25`,`50`,`100`],s=r(()=>{let t=e.value-a.value;return t<=0?0:Math.min(t,n.value)}),l=e=>{n.value=e,a.value=0},u=e=>{a.value=e},{codeHtml:d}=w(),{codeJs:f}=T();return{codeHtml:d,codeJs:f,totalCount:e,isDisabled:t,limit:n,limitsPerPage:o,maxPages:i,offset:a,rowsLength:s,updateLimit:l,updateOffset:u}}};function D(e,t,n,r,c,u){let d=a(`a-switch`),f=a(`aloha-pagination-items`),p=a(`a-pagination`),m=a(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_PAGINATION_GROUP_DISABLED_HEADER_`,description:`_A_PAGINATION_GROUP_DISABLED_DESCRIPTION_`,props:[`disabled`]},{default:l(()=>[s(d,{class:`a_mb_4`,modelValue:e.isDisabled,"onUpdate:modelValue":t[0]||=t=>e.isDisabled=t,label:`_LBL_DISABLED_`},null,8,[`modelValue`]),s(f,{length:e.rowsLength,offset:e.offset},null,8,[`length`,`offset`]),s(p,{disabled:e.isDisabled,limit:e.limit,"limits-per-page":e.limitsPerPage,"max-pages":e.maxPages,offset:e.offset,"rows-length":e.rowsLength,"total-count":e.totalCount,"onUpdate:limit":e.updateLimit,"onUpdate:offset":e.updateOffset},null,8,[`disabled`,`limit`,`limits-per-page`,`max-pages`,`offset`,`rows-length`,`total-count`,`onUpdate:limit`,`onUpdate:offset`])]),_:1},8,[`code-html`,`code-js`])}var O=p(E,[[`render`,D]]);function k(){return{codeHtml:`<a-multiselect-ordered
  v-model="limitsPerPageModel"
  :data="limitsPerPageOptions"
  :is-data-simple-array="true"
  class="a_mb_4"
  label="_A_PAGINATION_LIMITS_PER_PAGE_LABEL_"
></a-multiselect-ordered>
<div 
  class="page_pagination__items"
>
  <div 
    v-for="blockNumber in blockNumbers"
    :key="blockNumber"
    class="page_pagination__item"
  >
    <span class="page_pagination__item_index">{{ blockNumber }}</span>
  </div>
</div>
<a-pagination
  :limit="limit"
  :limits-per-page="limitsPerPageModel"
  :max-pages="maxPages"
  :offset="offset"
  :rows-length="rowsLength"
  :total-count="totalCount"
  @update:limit="updateLimit"
  @update:offset="updateOffset"
></a-pagination>`}}function A(){return{codeJs:`import {
  computed,
  ref,
} from "vue";
import {
  AMultiselectOrdered,
  APagination,
} from "aloha-vue";
    
export default {
  name: "PagePaginationLimitsPerPage",
  components: {
    AMultiselectOrdered,
    APagination,
  },
  setup() {
    const totalCount = ref(143);
    const limit = ref(10);
    const maxPages = ref(5);
    const offset = ref(0);
    const limitsPerPageOptions = [
      "5",
      "10",
      "25",
      "50",
      "75",
      "100",
    ];
    const limitsPerPageModel = ref([...limitsPerPageOptions]);

    const rowsLength = computed(() => {
      const remaining = totalCount.value - offset.value;

      if (remaining <= 0) {
        return 0;
      }

      return Math.min(remaining, limit.value);
    });
    
    const blockNumbers = computed(() => Array.from(
      {
        length: rowsLength.value,
      },
      (_, index) => offset.value + index + 1,
    ));
    
    const updateLimit = value => {
      limit.value = value;
      offset.value = 0;
    };
    
    const updateOffset = value => {
      offset.value = value;
    };
    
    return {
      blockNumbers,
      totalCount,
      limit,
      limitsPerPageModel,
      limitsPerPageOptions,
      maxPages,
      offset,
      rowsLength,
      updateLimit,
      updateOffset,
    };
  },
};`}}var j={name:`PagePaginationLimitsPerPage`,components:{AlohaExample:u,AlohaPaginationItems:d,AMultiselectOrdered:g,APagination:f},setup(){let e=c(143),t=c(10),n=c(5),i=c(0),a=[`5`,`10`,`25`,`50`,`75`,`100`],o=c([...a]),s=r(()=>{let n=e.value-i.value;return n<=0?0:Math.min(n,t.value)}),l=e=>{t.value=e,i.value=0},u=e=>{i.value=e},{codeHtml:d}=k(),{codeJs:f}=A();return{codeHtml:d,codeJs:f,totalCount:e,limit:t,limitsPerPageModel:o,limitsPerPageOptions:a,maxPages:n,offset:i,rowsLength:s,updateLimit:l,updateOffset:u}}};function M(e,t,n,r,c,u){let d=a(`a-multiselect-ordered`),f=a(`aloha-pagination-items`),p=a(`a-pagination`),m=a(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_PAGINATION_GROUP_LIMITS_PER_PAGE_HEADER_`,description:`_A_PAGINATION_GROUP_LIMITS_PER_PAGE_DESCRIPTION_`,props:[`limits-per-page`]},{default:l(()=>[s(d,{class:`a_mb_4`,modelValue:e.limitsPerPageModel,"onUpdate:modelValue":t[0]||=t=>e.limitsPerPageModel=t,data:e.limitsPerPageOptions,"is-data-simple-array":!0,label:`_A_PAGINATION_LIMITS_PER_PAGE_LABEL_`},null,8,[`modelValue`,`data`]),s(f,{length:e.rowsLength,offset:e.offset},null,8,[`length`,`offset`]),s(p,{limit:e.limit,"limits-per-page":e.limitsPerPageModel,"max-pages":e.maxPages,offset:e.offset,"rows-length":e.rowsLength,"total-count":e.totalCount,"onUpdate:limit":e.updateLimit,"onUpdate:offset":e.updateOffset},null,8,[`limit`,`limits-per-page`,`max-pages`,`offset`,`rows-length`,`total-count`,`onUpdate:limit`,`onUpdate:offset`])]),_:1},8,[`code-html`,`code-js`])}var N=p(j,[[`render`,M]]);function P(){return{codeHtml:`<a-slider
  v-model="maxPages"
  :max="10"
  :min="1"
  :step="1"
  class="a_mb_4"
  label="_A_PAGINATION_MAX_PAGES_LABEL_"
></a-slider>
<div 
  class="page_pagination__items"
>
  <div 
    v-for="blockNumber in blockNumbers"
    :key="blockNumber"
    class="page_pagination__item"
  >
    <span class="page_pagination__item_index">{{ blockNumber }}</span>
  </div>
</div>
<a-pagination
  :limit="limit"
  :limits-per-page="limitsPerPage"
  :max-pages="maxPages"
  :offset="offset"
  :rows-length="rowsLength"
  :total-count="totalCount"
  @update:limit="updateLimit"
  @update:offset="updateOffset"
></a-pagination>`}}function F(){return{codeJs:`import {
  computed,
  ref,
} from "vue";
import {
  APagination,
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PagePaginationMaxPages",
  components: {
    APagination,
    ASlider,
  },
  setup() {
    const totalCount = ref(143);
    const limit = ref(10);
    const maxPages = ref(5);
    const offset = ref(0);
    const limitsPerPage = [
      "10",
      "25",
      "50",
      "100",
    ];
    
    const rowsLength = computed(() => {
      const remaining = totalCount.value - offset.value;
    
      if (remaining <= 0) {
        return 0;
      }
    
      return Math.min(remaining, limit.value);
    });
    
    const blockNumbers = computed(() => Array.from(
      {
        length: rowsLength.value,
      },
      (_, index) => offset.value + index + 1,
    ));
    
    const updateLimit = value => {
      limit.value = value;
      offset.value = 0;
    };
    
    const updateOffset = value => {
      offset.value = value;
    };
    
    return {
      blockNumbers,
      totalCount,
      limit,
      limitsPerPage,
      maxPages,
      offset,
      rowsLength,
      updateLimit,
      updateOffset,
    };
  },
};`}}var I={name:`PagePaginationMaxPages`,components:{AlohaExample:u,AlohaPaginationItems:d,APagination:f,ASlider:h},setup(){let e=c(143),t=c(10),n=c(5),i=c(0),a=[`10`,`25`,`50`,`100`],o=r(()=>{let n=e.value-i.value;return n<=0?0:Math.min(n,t.value)}),s=e=>{t.value=e,i.value=0},l=e=>{i.value=e},{codeHtml:u}=P(),{codeJs:d}=F();return{codeHtml:u,codeJs:d,totalCount:e,limit:t,limitsPerPage:a,maxPages:n,offset:i,rowsLength:o,updateLimit:s,updateOffset:l}}};function L(e,t,n,r,c,u){let d=a(`a-slider`),f=a(`aloha-pagination-items`),p=a(`a-pagination`),m=a(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_PAGINATION_GROUP_MAX_PAGES_HEADER_`,description:`_A_PAGINATION_GROUP_MAX_PAGES_DESCRIPTION_`,props:[`max-pages`]},{default:l(()=>[s(d,{class:`a_mb_4`,modelValue:e.maxPages,"onUpdate:modelValue":t[0]||=t=>e.maxPages=t,max:10,min:1,step:1,label:`_A_PAGINATION_MAX_PAGES_LABEL_`},null,8,[`modelValue`]),s(f,{length:e.rowsLength,offset:e.offset},null,8,[`length`,`offset`]),s(p,{limit:e.limit,"limits-per-page":e.limitsPerPage,"max-pages":e.maxPages,offset:e.offset,"rows-length":e.rowsLength,"total-count":e.totalCount,"onUpdate:limit":e.updateLimit,"onUpdate:offset":e.updateOffset},null,8,[`limit`,`limits-per-page`,`max-pages`,`offset`,`rows-length`,`total-count`,`onUpdate:limit`,`onUpdate:offset`])]),_:1},8,[`code-html`,`code-js`])}var R=p(I,[[`render`,L]]);function z(){let e=r(()=>_({placeholder:`_A_PAGINATION_COMPONENT_NAME_`}));return{pageTitle:r(()=>`APagination${e.value?` (${e.value})`:``}`)}}function B(){return{dataProps:[{name:`disabled`,description:`_A_PAGINATION_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`limit`,description:`_A_PAGINATION_PROPS_LIMIT_DESCRIPTION_`,type:`Number`,default:void 0,required:!0},{name:`limits-per-page`,description:`_A_PAGINATION_PROPS_LIMITS_PER_PAGE_DESCRIPTION_`,type:`Array`,default:`() => ["10", "25", "50", "100"]`,required:!1},{name:`max-pages`,description:`_A_PAGINATION_PROPS_MAX_PAGES_DESCRIPTION_`,type:`Number`,default:5,required:!1},{name:`offset`,description:`_A_PAGINATION_PROPS_OFFSET_DESCRIPTION_`,type:`Number`,default:void 0,required:!0},{name:`rows-length`,description:`_A_PAGINATION_PROPS_ROWS_LENGTH_DESCRIPTION_`,type:`Number`,default:void 0,required:!0},{name:`modes`,description:`_A_PAGINATION_PROPS_MODES_DESCRIPTION_`,type:`Object`,default:`() => ({
  perPage: {
    mode: "group",
    position: 0,
    showTextCountFromTo: true,
  },
  pagination: {
    mode: "normal",
    position: 1,
  },
})`,required:!1},{name:`texts`,description:`_A_PAGINATION_PROPS_TEXTS_DESCRIPTION_`,type:`Object`,default:`() => ({
  pagesFirstPage: "_A_PAGINATION_FIRST_PAGE_",
  pagesJumperButton: "_A_PAGINATION_JUMPER_BUTTON_",
  pagesJumperError: "_A_PAGINATION_JUMPER_ERROR_{{allPages}}_",
  pagesJumperLabel: "_A_PAGINATION_JUMPER_LABEL_",
  pagesJumperOf: "_A_PAGINATION_JUMPER_OF_{{allPages}}_",
  pagesLastPage: "_A_PAGINATION_LAST_PAGE_",
  pagesLoadMore: "_A_PAGINATION_LOAD_MORE_",
  pagesMobile: "_A_PAGINATION_MOBILE_{{currentPage}}_{{allPages}}_",
  pagesNavigation: "_A_PAGINATION_NAVIGATION_",
  pagesNextPage: "_A_PAGINATION_NEXT_PAGE_",
  pagesPreviousPage: "_A_PAGINATION_PREVIOUS_PAGE_",
  pagesToPage: "_A_PAGINATION_TO_PAGE_{{page}}_",
  countFromTo: "_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_",
  countPerPage: "_A_COUNT_PER_PAGE_",
  countPerPageItem: "_A_COUNT_PER_PAGE_ITEM_{{count}}_",
})`,required:!1},{name:`total-count`,description:`_A_PAGINATION_PROPS_TOTAL_COUNT_DESCRIPTION_`,type:`Number`,default:void 0,required:!0}]}}function V(){return{dataTranslate:[`_A_COUNT_PER_PAGE_`,`_A_COUNT_PER_PAGE_ITEM_{{count}}_`,`_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_`,`_A_PAGINATION_FIRST_PAGE_`,`_A_PAGINATION_JUMPER_BUTTON_`,`_A_PAGINATION_JUMPER_ERROR_{{allPages}}_`,`_A_PAGINATION_JUMPER_LABEL_`,`_A_PAGINATION_JUMPER_OF_{{allPages}}_`,`_A_PAGINATION_LAST_PAGE_`,`_A_PAGINATION_LOAD_MORE_`,`_A_PAGINATION_MOBILE_{{currentPage}}_{{allPages}}_`,`_A_PAGINATION_NAVIGATION_`,`_A_PAGINATION_NEXT_PAGE_`,`_A_PAGINATION_PREVIOUS_PAGE_`,`_A_PAGINATION_TO_PAGE_{{page}}_`]}}var H={name:`PagePagination`,components:{ATranslation:v,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,PagePaginationBasic:C,PagePaginationDisabled:O,PagePaginationLimitsPerPage:N,PagePaginationMaxPages:R},setup(){let{pageTitle:e}=z(),{dataProps:t}=B(),{dataTranslate:n}=V();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function U(e,t,n,r,c,u){let d=a(`a-translation`),f=a(`page-pagination-basic`),p=a(`page-pagination-limits-per-page`),m=a(`page-pagination-max-pages`),h=a(`page-pagination-disabled`),g=a(`aloha-table-props`),_=a(`aloha-table-translate`),v=a(`aloha-table-css-vars`),y=a(`aloha-page`);return o(),i(y,{"page-title":e.pageTitle},{body:l(()=>[s(d,{tag:`p`,html:`_A_PAGINATION_COMPONENT_DESCRIPTION_`}),s(f),s(p),s(m),s(h),s(g,{data:e.dataProps},null,8,[`data`]),s(_,{data:e.dataTranslate},null,8,[`data`]),s(v,{files:[`utils/pagination`,`components/APagination`]})]),_:1},8,[`page-title`])}var W=p(H,[[`render`,U]]);export{W as default};