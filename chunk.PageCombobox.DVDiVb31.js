import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.DM0p29Hd.js";import{Jt as i,Xt as a,Yt as o,_n as s,jn as c,pn as l,tn as u,wn as d,xn as f,yn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk.AlohaExample.j9Vizbxj.js";import{R as h,o as g}from"./chunk.AFieldset.DpbZ822P.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.C7PPB2JP.js";function b(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="cities"
  label="_A_COMBOBOX_EXAMPLE_CITY_"
  @select="selected = $event"
/>
<pre>v-model: {{ model }}, select: {{ selected }}</pre>`}}function x(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    // select: { id, label, item } of the chosen suggestion; the text can also be own
    const selected = ref(undefined);
    const cities = [
      { id: "berlin", label: "Berlin" },
      { id: "bern", label: "Bern" },
      { id: "bremen", label: "Bremen" },
      { id: "hamburg", label: "Hamburg" },
      { id: "hannover", label: "Hannover" },
      { id: "munich", label: "München" },
      { id: "vienna", label: "Wien" },
      { id: "zurich", label: "Zürich" },
    ];

    return {
      cities,
      model,
      selected,
    };
  },
};`}}var S={name:`PageComboboxBasic`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=b(),{codeJs:t}=x();return{codeHtml:e,codeJs:t,cities:[{id:`berlin`,label:`Berlin`},{id:`bern`,label:`Bern`},{id:`bremen`,label:`Bremen`},{id:`hamburg`,label:`Hamburg`},{id:`hannover`,label:`Hannover`},{id:`munich`,label:`München`},{id:`vienna`,label:`Wien`},{id:`zurich`,label:`Zürich`}],model:d(``),selected:d(void 0)}}},C={class:`a_mt_3`};function ee(e,t,n,r,i,d){let p=s(`a-combobox`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_COMBOBOX_GROUP_BASIC_DESCRIPTION_`},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.cities,label:`_A_COMBOBOX_EXAMPLE_CITY_`,onSelect:t[1]||=t=>e.selected=t},null,8,[`modelValue`,`data`]),o(`pre`,C,`v-model: `+c(e.model)+`, select: `+c(e.selected),1)]),_:1},8,[`code-html`,`code-js`])}var w=_(S,[[`render`,ee]]);function T(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="cities"
  :inline-autocomplete="true"
  filter-mode="startsWith"
  label="_A_COMBOBOX_EXAMPLE_CITY_"
/>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    // "zur" finds "Zürich" (ignore-diacritics), the first suggestion completes the text
    const cities = [
      { id: "berlin", label: "Berlin" },
      { id: "bern", label: "Bern" },
      { id: "bremen", label: "Bremen" },
      { id: "hamburg", label: "Hamburg" },
      { id: "hannover", label: "Hannover" },
      { id: "munich", label: "München" },
      { id: "vienna", label: "Wien" },
      { id: "zurich", label: "Zürich" },
    ];

    return {
      cities,
      model,
    };
  },
};`}}var D={name:`PageComboboxFilter`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=T(),{codeJs:t}=E();return{codeHtml:e,codeJs:t,cities:[{id:`berlin`,label:`Berlin`},{id:`bern`,label:`Bern`},{id:`bremen`,label:`Bremen`},{id:`hamburg`,label:`Hamburg`},{id:`hannover`,label:`Hannover`},{id:`munich`,label:`München`},{id:`vienna`,label:`Wien`},{id:`zurich`,label:`Zürich`}],model:d(``)}}};function O(e,t,n,r,i,o){let c=s(`a-combobox`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_FILTER_HEADER_`,description:`_A_COMBOBOX_GROUP_FILTER_DESCRIPTION_`},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.cities,"inline-autocomplete":!0,"filter-mode":`startsWith`,label:`_A_COMBOBOX_EXAMPLE_CITY_`},null,8,[`modelValue`,`data`])]),_:1},8,[`code-html`,`code-js`])}var k=_(D,[[`render`,O]]);function A(){return{codeHtml:`<a-form
  v-model="model"
  :data="dataForm"
/>
<pre>{{ model }}</pre>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  components: {
    AForm,
  },
  setup() {
    const dataForm = [
      {
        type: "combobox",
        id: "city",
        label: "_A_COMBOBOX_EXAMPLE_CITY_",
        required: true,
        data: [
          { id: "berlin", label: "Berlin" },
          { id: "bern", label: "Bern" },
          { id: "bremen", label: "Bremen" },
          { id: "hamburg", label: "Hamburg" },
          { id: "hannover", label: "Hannover" },
          { id: "munich", label: "München" },
          { id: "vienna", label: "Wien" },
          { id: "zurich", label: "Zürich" },
        ],
      },
    ];
    const model = ref({
      city: "Hamburg",
    });

    return {
      dataForm,
      model,
    };
  },
};`}}var M={name:`PageComboboxForm`,components:{AForm:g,AlohaExample:m},setup(){let{codeHtml:e}=A(),{codeJs:t}=j();return{codeHtml:e,codeJs:t,dataForm:[{type:`combobox`,id:`city`,label:`_A_COMBOBOX_EXAMPLE_CITY_`,required:!0,data:[{id:`berlin`,label:`Berlin`},{id:`bern`,label:`Bern`},{id:`bremen`,label:`Bremen`},{id:`hamburg`,label:`Hamburg`},{id:`hannover`,label:`Hannover`},{id:`munich`,label:`München`},{id:`vienna`,label:`Wien`},{id:`zurich`,label:`Zürich`}]}],model:d({city:`Hamburg`})}}},N={class:`a_mt_3`};function P(e,t,n,r,i,d){let p=s(`a-form`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_FORM_HEADER_`,description:`_A_COMBOBOX_GROUP_FORM_DESCRIPTION_`},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.dataForm},null,8,[`modelValue`,`data`]),o(`pre`,N,c(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var F=_(M,[[`render`,P]]);function I(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="stations"
  :min-length="0"
  :open-on-focus="true"
  key-disabled="isClosed"
  key-group="line"
  label="_A_COMBOBOX_EXAMPLE_STATION_"
/>`}}function L(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    // options of a group stay together; a disabled option is shown, the arrows skip it
    const stations = [
      { id: 1, label: "Alexanderplatz", line: "U2" },
      { id: 2, label: "Hauptbahnhof", line: "S5" },
      { id: 3, label: "Potsdamer Platz", line: "U2" },
      { id: 4, label: "Ostkreuz", line: "S5", isClosed: true },
      { id: 5, label: "Zoologischer Garten", line: "U2" },
    ];

    return {
      model,
      stations,
    };
  },
};`}}var R={name:`PageComboboxGroups`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=I(),{codeJs:t}=L();return{codeHtml:e,codeJs:t,model:d(``),stations:[{id:1,label:`Alexanderplatz`,line:`U2`},{id:2,label:`Hauptbahnhof`,line:`S5`},{id:3,label:`Potsdamer Platz`,line:`U2`},{id:4,label:`Ostkreuz`,line:`S5`,isClosed:!0},{id:5,label:`Zoologischer Garten`,line:`U2`}]}}};function z(e,t,n,r,i,o){let c=s(`a-combobox`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_GROUPS_HEADER_`,description:`_A_COMBOBOX_GROUP_GROUPS_DESCRIPTION_`},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.stations,"min-length":0,"open-on-focus":!0,"key-disabled":`isClosed`,"key-group":`line`,label:`_A_COMBOBOX_EXAMPLE_STATION_`},null,8,[`modelValue`,`data`])]),_:1},8,[`code-html`,`code-js`])}var B=_(R,[[`render`,z]]);function V(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="languages"
  :is-data-simple-array="true"
  :max-items="5"
  :min-length="0"
  :open-on-focus="true"
  label="_A_COMBOBOX_EXAMPLE_LANGUAGE_"
/>`}}function H(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    const languages = ["Deutsch", "English", "Español", "Français", "Hrvatski", "Italiano", "Nederlands", "Polski", "Русский", "Українська", "العربية"];

    return {
      languages,
      model,
    };
  },
};`}}var U={name:`PageComboboxOptions`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=V(),{codeJs:t}=H();return{codeHtml:e,codeJs:t,languages:[`Deutsch`,`English`,`Español`,`Français`,`Hrvatski`,`Italiano`,`Nederlands`,`Polski`,`Русский`,`Українська`,`العربية`],model:d(``)}}};function te(e,t,n,r,i,o){let c=s(`a-combobox`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_OPTIONS_HEADER_`,description:`_A_COMBOBOX_GROUP_OPTIONS_DESCRIPTION_`},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.languages,"is-data-simple-array":!0,"max-items":5,"min-length":0,"open-on-focus":!0,label:`_A_COMBOBOX_EXAMPLE_LANGUAGE_`},null,8,[`modelValue`,`data`])]),_:1},8,[`code-html`,`code-js`])}var W=_(U,[[`render`,te]]);function G(){return{codeHtml:`<a-combobox
  v-model="model"
  :search-timeout="300"
  :url="url"
  label="_A_COMBOBOX_EXAMPLE_SEARCH_"
  search-api-key="search"
/>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    // GET url?search=<text> after a pause of 300 ms; an older answer does not replace a newer one
    const url = \`\${ import.meta.env.BASE_URL }assets/mock/select-base.json\`;

    return {
      model,
      url,
    };
  },
};`}}var q={name:`PageComboboxServer`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=G(),{codeJs:t}=K();return{codeHtml:e,codeJs:t,model:d(``),url:`/aloha/assets/mock/select-base.json`}}};function J(e,t,n,r,i,o){let c=s(`a-combobox`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_SERVER_HEADER_`,description:`_A_COMBOBOX_GROUP_SERVER_DESCRIPTION_`},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"search-timeout":300,url:e.url,label:`_A_COMBOBOX_EXAMPLE_SEARCH_`,"search-api-key":`search`},null,8,[`modelValue`,`url`])]),_:1},8,[`code-html`,`code-js`])}var Y=_(q,[[`render`,J]]);function X(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="people"
  :texts="texts"
  label="_A_COMBOBOX_EXAMPLE_PERSON_"
>
  <template #option="{ item, highlight }">
    <span class="a_d_block">
      <component :is="() => highlight" />
    </span>
    <small class="a_text_muted">{{ item.email }}</small>
  </template>
</a-combobox>`}}function Z(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const model = ref("");
    const people = [
      { id: 1, label: "Anna Schmidt", email: "anna@example.com" },
      { id: 2, label: "Andreas Wolf", email: "andreas@example.com" },
      { id: 3, label: "Maria Anders", email: "maria@example.com" },
    ];
    // own texts of the status; a missing key keeps its default
    const texts = {
      noResults: "_A_COMBOBOX_EXAMPLE_NO_PERSON_",
    };

    return {
      model,
      people,
      texts,
    };
  },
};`}}var Q={name:`PageComboboxSlot`,components:{ACombobox:h,AlohaExample:m},setup(){let{codeHtml:e}=X(),{codeJs:t}=Z();return{codeHtml:e,codeJs:t,model:d(``),people:[{id:1,label:`Anna Schmidt`,email:`anna@example.com`},{id:2,label:`Andreas Wolf`,email:`andreas@example.com`},{id:3,label:`Maria Anders`,email:`maria@example.com`}],texts:{noResults:`_A_COMBOBOX_EXAMPLE_NO_PERSON_`}}}},ne={class:`a_d_block`},re={class:`a_text_muted`};function ie(e,t,n,r,i,d){let m=s(`a-combobox`),h=s(`aloha-example`);return l(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COMBOBOX_GROUP_SLOT_HEADER_`,description:`_A_COMBOBOX_GROUP_SLOT_DESCRIPTION_`},{default:f(()=>[u(m,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.people,texts:e.texts,label:`_A_COMBOBOX_EXAMPLE_PERSON_`},{option:f(({item:e,highlight:t})=>[o(`span`,ne,[(l(),a(p(()=>t)))]),o(`small`,re,c(e.email),1)]),_:1},8,[`modelValue`,`data`,`texts`])]),_:1},8,[`code-html`,`code-js`])}var ae=_(Q,[[`render`,ie]]);function oe(){let e=i(()=>v({placeholder:`_A_COMBOBOX_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ACombobox${e.value?` (${e.value})`:``}`)}}var $=[[`hide-help-text-without-translation`,`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,`Boolean`,!1],[`hide-label-description-without-translation`,`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,`Boolean`,!1],[`always-translate`,`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,`Boolean`,void 0],[`change`,`_A_UI_PROPS_CHANGE_DESCRIPTION_`,`Function`,`() => {}`],[`dependencies`,`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,`Array / Object`,void 0],[`disabled`,`_A_UI_PROPS_DISABLED_DESCRIPTION_`,`Boolean`,void 0],[`errors`,`_A_UI_PROPS_ERRORS_DESCRIPTION_`,`String / Array`,void 0],[`exclude-render-attributes`,`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,`Array`,`[]`],[`extra`,`_A_TRANSLATION_PROPS_EXTRA_DESCRIPTION_`,`Object`,void 0],[`help-text`,`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,`String`,void 0],[`html-id`,`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,`String`,void 0],[`id`,`_A_UI_PROPS_ID_DESCRIPTION_`,`String / Number`,`uniqueId("a_combobox_")`],[`id-prefix`,`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,`String`,void 0],[`input-attributes`,`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,`Object`,`{}`],[`input-class`,`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,`String / Object`,void 0],[`is-hide`,`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,`Boolean`,void 0],[`is-render`,`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,`Boolean`,`true`],[`label`,`_A_UI_PROPS_LABEL_DESCRIPTION_`,`String / Number`,void 0],[`label-class`,`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,`String / Object`,void 0],[`label-description`,`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,`String`,void 0],[`label-screen-reader`,`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,`String / Number`,void 0],[`model-dependencies`,`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,`Object`,`{}`],[`model-undefined`,`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,`String / Number / Object / Array / Boolean`,`""`],[`placeholder`,`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,`String`,void 0],[`readonly`,`_A_UI_PROPS_READONLY_DESCRIPTION_`,`Boolean`,void 0],[`readonly-default`,`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,`String`,`""`],[`required`,`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,`Boolean`,`false`]],se=[[`data`,`_A_COMBOBOX_PROPS_DATA_DESCRIPTION_`,`Array`,`[]`],[`filter-callback`,`_A_COMBOBOX_PROPS_FILTER_CALLBACK_DESCRIPTION_`,`Function`,void 0],[`filter-mode`,`_A_COMBOBOX_PROPS_FILTER_MODE_DESCRIPTION_`,`String`,`"contains"`],[`ignore-diacritics`,`_A_COMBOBOX_PROPS_IGNORE_DIACRITICS_DESCRIPTION_`,`Boolean`,`true`],[`inline-autocomplete`,`_A_COMBOBOX_PROPS_INLINE_AUTOCOMPLETE_DESCRIPTION_`,`Boolean`,`false`],[`floating-flip`,`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,`Object`,`() => ({ use: true })`],[`floating-offset`,`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,`Number / Object`,`4`],[`floating-shift`,`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,`Object`,`() => ({ use: true, padding: 8 })`],[`placement`,`_A_GLOBAL_PROPS_PLACEMENT_DESCRIPTION_`,`String`,`"bottom-start"`],[`is-close-by-button-invisible-in-viewport`,`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,`Boolean`,`true`],[`key-disabled`,`_A_COMBOBOX_PROPS_KEY_DISABLED_DESCRIPTION_`,`String`,void 0],[`key-group`,`_A_COMBOBOX_PROPS_KEY_GROUP_DESCRIPTION_`,`String`,void 0],[`texts`,`_A_COMBOBOX_PROPS_TEXTS_DESCRIPTION_`,`Object`,`{ loading, noResults, results }`],[`in-body`,`_A_COMBOBOX_PROPS_IN_BODY_DESCRIPTION_`,`Boolean`,`true`],[`is-bottom-sheet-on-mobile`,`_A_COMBOBOX_PROPS_IS_BOTTOM_SHEET_ON_MOBILE_DESCRIPTION_`,`Boolean`,`true`],[`is-clear-button`,`_A_COMBOBOX_PROPS_IS_CLEAR_BUTTON_DESCRIPTION_`,`Boolean`,`true`],[`is-data-simple-array`,`_A_COMBOBOX_PROPS_IS_DATA_SIMPLE_ARRAY_DESCRIPTION_`,`Boolean`,void 0],[`key-id`,`_A_COMBOBOX_PROPS_KEY_ID_DESCRIPTION_`,`String`,`"id"`],[`key-label`,`_A_COMBOBOX_PROPS_KEY_LABEL_DESCRIPTION_`,`String`,`"label"`],[`key-label-callback`,`_A_COMBOBOX_PROPS_KEY_LABEL_CALLBACK_DESCRIPTION_`,`Function`,void 0],[`max-items`,`_A_COMBOBOX_PROPS_MAX_ITEMS_DESCRIPTION_`,`Number`,`10`],[`min-length`,`_A_COMBOBOX_PROPS_MIN_LENGTH_DESCRIPTION_`,`Number`,`1`],[`model-value`,`_A_COMBOBOX_PROPS_MODEL_VALUE_DESCRIPTION_`,`String / Number`,void 0],[`open-on-focus`,`_A_COMBOBOX_PROPS_OPEN_ON_FOCUS_DESCRIPTION_`,`Boolean`,`false`],[`popper-container-id`,`_A_COMBOBOX_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,`String`,`"a_tooltip_container"`],[`search-api-key`,`_A_COMBOBOX_PROPS_SEARCH_API_KEY_DESCRIPTION_`,`String`,`"search"`],[`search-timeout`,`_A_COMBOBOX_PROPS_SEARCH_TIMEOUT_DESCRIPTION_`,`Number`,`300`],[`translate-data`,`_A_COMBOBOX_PROPS_TRANSLATE_DATA_DESCRIPTION_`,`Boolean`,void 0],[`type`,`_A_COMBOBOX_PROPS_TYPE_DESCRIPTION_`,`String`,`"combobox"`],[`url`,`_A_COMBOBOX_PROPS_URL_DESCRIPTION_`,`String`,void 0],[`url-params`,`_A_COMBOBOX_PROPS_URL_PARAMS_DESCRIPTION_`,`Object`,void 0],[`url-template-data`,`_A_COMBOBOX_PROPS_URL_TEMPLATE_DATA_DESCRIPTION_`,`Object`,`{}`],[`z-index`,`_A_COMBOBOX_PROPS_Z_INDEX_DESCRIPTION_`,`Number / String`,void 0],[`is-virtual`,`_A_COMBOBOX_PROPS_IS_VIRTUAL_DESCRIPTION_`,`Boolean`,`false`],[`virtual-item-size`,`_A_SELECT_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_`,`Number`,void 0],[`virtual-min-items`,`_A_SELECT_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_`,`Number`,`100`],[`virtual-overscan`,`_A_SELECT_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_`,`Number`,`5`]];function ce(){return{dataEvents:[{name:`select`,type:`Function`,description:`_A_COMBOBOX_EVENTS_SELECT_DESCRIPTION_`},{name:`update:modelValue`,type:`Function`,description:`_A_COMBOBOX_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`}],dataProps:[...$,...se].map(([e,t,n,r])=>({name:e,description:t,type:n,default:r,required:!1})).sort((e,t)=>e.name.localeCompare(t.name)),dataSlots:[{name:`option`,description:`_A_COMBOBOX_SLOTS_OPTION_DESCRIPTION_`}],dataTranslate:[`_A_COMBOBOX_LOADING_`,`_A_COMBOBOX_NO_RESULTS_`,`_A_COMBOBOX_RESULTS_{{count}}_`]}}var le={name:`PageCombobox`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:y,PageComboboxBasic:w,PageComboboxOptions:W,PageComboboxServer:Y,PageComboboxForm:F,PageComboboxGroups:B,PageComboboxFilter:k,PageComboboxSlot:ae},setup(){let{pageTitle:e}=oe(),{dataEvents:t,dataProps:n,dataSlots:r,dataTranslate:i}=ce();return{dataEvents:t,dataProps:n,dataSlots:r,dataTranslate:i,pageTitle:e}}};function ue(e,t,n,r,i,o){let c=s(`a-translation`),d=s(`page-combobox-basic`),p=s(`page-combobox-options`),m=s(`page-combobox-server`),h=s(`page-combobox-form`),g=s(`page-combobox-groups`),_=s(`page-combobox-filter`),v=s(`page-combobox-slot`),y=s(`aloha-translation-visibility-example`),b=s(`aloha-table-props`),x=s(`aloha-table-translate`),S=s(`aloha-table-css-vars`),C=s(`aloha-page`);return l(),a(C,{"page-title":e.pageTitle},{body:f(()=>[u(c,{tag:`p`,html:`_A_COMBOBOX_COMPONENT_DESCRIPTION_`}),u(c,{class:`a_mb_4`,tag:`div`,html:`_A_COMBOBOX_ACCESSIBILITY_DESCRIPTION_`}),u(c,{class:`a_mb_4`,tag:`div`,html:`_A_COMBOBOX_ACCESSIBILITY_MORE_DESCRIPTION_`}),u(d),u(p),u(m),u(h),u(g),u(_),u(v),u(y,{"component-name":`ACombobox`,"is-field":!0}),u(b,{data:e.dataProps},null,8,[`data`]),u(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),u(b,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),u(x,{data:e.dataTranslate},null,8,[`data`]),u(S,{files:`components/ui/ACombobox`})]),_:1},8,[`page-title`])}var de=_(le,[[`render`,ue]]);export{de as default};