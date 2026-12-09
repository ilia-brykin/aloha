import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.DM0p29Hd.js";import{Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,_n as l,hn as u,jn as d,pn as f,tn as p,wn as m,xn as h}from"./chunk.vendor.DfDYYihs.js";import{t as g}from"./chunk.AlohaExample.j9Vizbxj.js";import{f as _}from"./chunk.AFieldset.DpbZ822P.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.AList.BDk8ETW0.js";import{l as b,t as x}from"./chunk.ATranslation.C7PPB2JP.js";function S(){return{codeHtml:`<a-select-style
  v-model="model1"
  label="Select"
  type="select"
></a-select-style>
<div>model1: {{ model1 }}</div>
<a-select-style
  v-model="model2"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-style>
<div>model2: {{ model2 }}</div>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleBasic",
  components: {
    ASelectStyle,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var w={name:`PageSelectStyleBasic`,components:{AlohaExample:g,ASelectStyle:_},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t,model1:m(void 0),model2:m(void 0)}}};function ee(e,t,n,r,i,a){let o=l(`a-select-style`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`type`]},{default:h(()=>[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`Select`,type:`select`},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1),p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`Multiselect`,type:`multiselect`},null,8,[`modelValue`]),c(`div`,null,`model2: `+d(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var T=v(w,[[`render`,ee]]);function E(){return{codeHtml:`<a-select-style
  :change="changeModel1"
  :model-value="model1"
  label="Select 1"
></a-select-style>
<div>model1: {{ model1 }}</div>
<a-select-style
  :change="changeModel2"
  :model-value="model2"
  class="a_mt_3"
  label="Select 2"
  type="multiselect"
></a-select-style>
<div>model1: {{ model1 }}</div>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleChange",
  components: {
    ASelectStyle,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    const changeModel1 = ({ model: _model, id, props, item, currentModel }) => {
      model1.value = _model;
      console.log(id, props, item, currentModel);
    };
    const changeModel2 = ({ model: _model, id, props, item, currentModel }) => {
      model2.value = _model;
      console.log(id, props, item, currentModel);
    };
    
    return {
      changeModel1,
      changeModel2,
      model1,
      model2,
    };
  },
};`}}var O={name:`PageSelectStyleChange`,components:{AlohaExample:g,ASelectStyle:_},setup(){let e=m(void 0),t=m(void 0),n=({model:t,id:n,props:r,item:i,currentModel:a})=>{e.value=t,console.log(n,r,i,a)},r=({model:e,id:n,props:r,item:i,currentModel:a})=>{t.value=e,console.log(n,r,i,a)},{codeHtml:i}=E(),{codeJs:a}=D();return{changeModel1:n,changeModel2:r,codeHtml:i,codeJs:a,model1:e,model2:t}}};function k(e,t,n,r,i,a){let o=l(`a-select-style`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:h(()=>[p(o,{change:e.changeModel1,"model-value":e.model1,label:`Select 1`},null,8,[`change`,`model-value`]),c(`div`,null,`model1: `+d(e.model1),1),p(o,{class:`a_mt_3`,change:e.changeModel2,"model-value":e.model2,label:`Select 2`,type:`multiselect`},null,8,[`change`,`model-value`]),c(`div`,null,`model2: `+d(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var A=v(O,[[`render`,k]]);function j(){return{codeHtml:`<a-select-style
  v-model="model1"
  :data-extended="dataExtended"
  :filter-groups="['display', 'color']"
  label="Select"
  type="select"
></a-select-style>
<div>model1: {{ model1 }}</div>`}}function M(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleDataExtended",
  components: {
    ASelectStyle,
  },
  setup() {
    const dataExtended = [
      {
        label: "_A_SELECT_STYLES_VALUE_BG_ALOHA_",
        value: "a_bg_aloha",
        group: "background_color",
        groupName: "_A_SELECT_STYLES_GROUP_BACKGROUND_COLOR_",
      },
    ];
    const model1 = ref(undefined);

    return {
      dataExtended,
      model1,
    };
  },
};`}}var N={name:`PageSelectStyleDataExtended`,components:{AlohaExample:g,ASelectStyle:_},setup(){let{codeHtml:e}=j(),{codeJs:t}=M();return{codeHtml:e,codeJs:t,dataExtended:[{label:`_A_SELECT_STYLES_VALUE_BG_ALOHA_`,value:`a_bg_aloha`,group:`background_color`,groupName:`_A_SELECT_STYLES_GROUP_BACKGROUND_COLOR_`}],model1:m(void 0)}}};function P(e,t,n,r,i,a){let o=l(`a-select-style`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_STYLE_GROUP_DATA_EXTENDED_HEADER_`,description:`_A_SELECT_STYLE_GROUP_DATA_EXTENDED_DESCRIPTION_`,props:[`data-extended`]},{default:h(()=>[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"data-extended":e.dataExtended,"filter-groups":[`background_color`],label:`Select`,type:`select`},null,8,[`modelValue`,`data-extended`]),c(`div`,null,`model1: `+d(e.model1),1)]),_:1},8,[`code-html`,`code-js`])}var F=v(N,[[`render`,P]]);function I(){return{codeHtml:`<a-select-style
  v-model="model"
  errors="Aloha"
  label="Select"
></a-select-style>`}}function L(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectIcon,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleErrors",
  components: {
    ASelectIcon,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var R={name:`PageSelectStyleErrors`,components:{AlohaExample:g,ASelectStyle:_},setup(){let e=m(void 0),{codeHtml:t}=I(),{codeJs:n}=L();return{codeHtml:t,codeJs:n,model:e}}};function z(e,t,n,r,i,a){let o=l(`a-select-style`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`Select`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var B=v(R,[[`render`,z]]);function V(){return{codeHtml:`<a-select-style
  v-model="model1"
  :filter-groups="['display', 'color']"
  label="Select"
  type="select"
></a-select-style>
<div>model1: {{ model1 }}</div>
<a-select-style
  v-model="model2"
  :filter-groups="{ flex: ['align_items', 'justify_content'], background_color: true}"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-style>
<div>model2: {{ model2 }}</div>`}}function H(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleFilterGroups",
  components: {
    ASelectStyle,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var U={name:`PageSelectStyleFilterGroups`,components:{AList:y,AlohaExample:g,ASelectStyle:_},setup(){let{codeHtml:e}=V(),{codeJs:t}=H();return{codeHtml:e,codeJs:t,groups:[[`display`,[`mobile`,`tablet`,`touch`,`desktop`,`widescreen`,`fullhd`,`large`]],[`flex`,[`flex_direction`,`justify_content`,`align_items`,`align_self`,`justify_self`,`flex_wrap`,`align_content`]],[`text_align`,[`mobile`,`tablet`,`touch`,`desktop`,`widescreen`,`fullhd`,`large`]],[`button`,[`basic`,`outline`,`transparent`,`size`]],`text_wrapping`,`line_limiting`,`text_transform`,`font_weight`,`line_height`,`font_size`,`margin`,`padding`,`color`,`background_color`,`badge`,`border`],model1:m(void 0),model2:m(void 0)}}};function W(e,t,n,r,i,a){let o=l(`a-list`),u=l(`a-select-style`),m=l(`aloha-example`);return f(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_STYLE_GROUP_FILTER_GROUPS_HEADER_`,description:`_A_SELECT_STYLE_GROUP_FILTER_GROUPS_DESCRIPTION_`,props:[`filter-groups`]},{prepend:h(()=>[p(o,{data:e.groups,"is-data-simple-array":!0},null,8,[`data`])]),default:h(()=>[p(u,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"filter-groups":[`display`,`color`],label:`Select`,type:`select`},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1),p(u,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"filter-groups":{flex:[`align_items`,`justify_content`],background_color:!0},label:`Multiselect`,type:`multiselect`},null,8,[`modelValue`]),c(`div`,null,`model2: `+d(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var G=v(U,[[`render`,W]]);function K(){return{codeHtml:`<a-select-style
  v-model="model"
  help-text="Aloha"
  label="Select"
></a-select-style>`}}function q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleHelpText",
  components: {
    ASelectStyle,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var J={name:`PageSelectStyleHelpText`,components:{AlohaExample:g,ASelectStyle:_},setup(){let e=m(void 0),{codeHtml:t}=K(),{codeJs:n}=q();return{codeHtml:t,codeJs:n,model:e}}};function te(e,t,n,r,i,a){let o=l(`a-select-style`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`,label:`Select`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var Y=v(J,[[`render`,te]]);function X(){return{codeHtml:`<a-select-style
  v-model="model"
  label-position="top"
  label="Select"
  label-description="Aloha"
  type="select"
></a-select-style>`}}function Z(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleLabelDescription",
  components: {
    ASelectStyle,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var Q={name:`PageSelectStyleLabelDescription`,components:{AlohaExample:g,ASelectStyle:_},setup(){let{codeHtml:e}=X(),{codeJs:t}=Z();return{codeHtml:e,codeJs:t,model:m(void 0)}}};function ne(e,t,n,r,i,a){let o=l(`a-select-style`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Select`,"label-description":`Aloha`,type:`select`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var re=v(Q,[[`render`,ne]]);function ie(){return{codeHtml:`<a-select-style
  v-model="model"
  label="label-position: float"
  label-position="float"
  type="select"
></a-select-style>
<a-select-style
  v-model="model"
  label="label-position: inset"
  label-position="inset"
  type="select"
></a-select-style>
<a-select-style
  v-model="model"
  label="label-position: top"
  label-position="top"
  type="select"
></a-select-style>
<div>model: {{ model }}</div>`}}function ae(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelectStyle,
} from "aloha-vue";

export default {
  name: "PageSelectStyleLabelPosition",
  components: {
    ASelectStyle,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var oe={name:`PageSelectStyleLabelPosition`,components:{AlohaExample:g,ASelectStyle:_},setup(){let e=m(void 0),t=[`float`,`inset`,`top`],{codeHtml:n}=ie(),{codeJs:r}=ae();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},se={class:`a_columns a_columns_count_12`};function ce(e,t,n,r,i,m){let g=l(`a-select-style`),_=l(`aloha-example`);return f(),s(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:h(()=>[c(`div`,se,[(f(!0),o(a,null,u(e.labelPositions,n=>(f(),o(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[p(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n,type:`select`},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),c(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var le=v(oe,[[`render`,ce]]);function ue(){return{codeHtml:`<a-select-style
  :model-value="model1"
  :readonly="true"
  label="Select 1"
  type="select"
></a-select-style>
<a-select-style
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Select 2"
  type="multiselect"
></a-select-style>
<a-select-style
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Select 3"
  type="select"
></a-select-style>
<a-select-style
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Select 4"
  type="multiselect"
></a-select-style>
<a-select-style
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Select 5"
  readonly-default="-"
  type="select"
></a-select-style>`}}function de(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectStyle,
} from "aloha-vue";
    
export default {
  name: "PageSelectStyleReadonly",
  components: {
    ASelectStyle,
  },
  setup() {
    const model1 = ref("a_color_primary");
    const model2 = ref(["a_d_flex", "a_bg_secondary"]);
    const model3 = ref(undefined);

    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var fe={name:`PageSelectStyleReadonly`,components:{AlohaExample:g,ASelectStyle:_},setup(){let{codeHtml:e}=ue(),{codeJs:t}=de();return{codeHtml:e,codeJs:t,model1:m(`a_color_primary`),model2:m([`a_d_flex`,`a_bg_secondary`]),model3:m(void 0)}}};function pe(e,t,n,r,i,a){let o=l(`a-select-style`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:h(()=>[p(o,{"model-value":e.model1,readonly:!0,label:`Select 1`,type:`select`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Select 2`,type:`multiselect`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Select 3`,type:`select`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Select 4`,type:`multiselect`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Select 5`,"readonly-default":`-`,type:`select`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var $=v(fe,[[`render`,pe]]);function me(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`},{name:`open`,description:`_A_SELECT_EVENTS_OPEN_DESCRIPTION_`,type:`Function`}]}}function he(){let e=i(()=>b({placeholder:`_A_SELECT_STYLE_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ASelectStyle${e.value?` (${e.value})`:``}`)}}function ge(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`button-class`,description:`_A_SELECT_PROPS_BUTTON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`button-class-default`,description:`_A_SELECT_PROPS_BUTTON_CLASS_DEFAULT_DESCRIPTION_`,type:`String / Object`,default:`a_form_control a_select_toggle`,required:!1},{name:`caret-icon`,description:`_A_SELECT_PROPS_CARET_ICON_DESCRIPTION_`,type:`String / Object`,default:`ChevronDown`,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`class`,description:`_A_SELECT_PROPS_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`count-multiselect`,description:`_A_SELECT_PROPS_COUNT_MULTISELECT_DESCRIPTION_`,type:`Number`,default:4,required:!1},{name:`data`,description:`_A_UI_PROPS_DATA_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`data-extended`,description:`_A_SELECT_STYLE_PROPS_DATA_EXTENDED_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`deselectable`,description:`_A_SELECT_PROPS_DESELECTABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exceeded-items-deletable`,description:`_A_SELECT_PROPS_EXCEEDED_ITEMS_DELETABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`filter-groups`,description:`_A_SELECT_STYLE_PROPS_FILTER_GROUPS_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`has-caret`,description:`_A_SELECT_PROPS_HAS_CARET_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_select_styles_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`in-body`,description:`_A_SELECT_PROPS_IN_BODY_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-close-by-click`,description:`_A_SELECT_PROPS_IS_CLOSE_BY_CLICK_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-deselect-all`,description:`_A_UI_PROPS_IS_DESELECT_ALL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-select-all`,description:`_A_UI_PROPS_IS_SELECT_ALL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-selection-closeable`,description:`_A_SELECT_PROPS_IS_SELECTION_CLOSEABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`key-disabled`,description:`_A_UI_PROPS_KEY_DISABLED_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-disabled-callback`,description:`_A_UI_PROPS_KEY_DISABLED_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-group`,description:`_A_UI_PROPS_KEY_GROUP_DESCRIPTION_`,type:`String / Number / Array`,default:`() => ["groupName", "subGroupName"]`,required:!1},{name:`key-group-label-callback`,description:`_A_UI_PROPS_KEY_GROUP_LABEL_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-id`,description:`_A_UI_PROPS_KEY_ID_DESCRIPTION_`,type:`String`,default:`value`,required:!1},{name:`key-label`,description:`_A_UI_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String`,default:`label`,required:!1},{name:`key-label-callback`,description:`_A_UI_PROPS_KEY_LABEL_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-title-callback`,description:`_A_UI_PROPS_KEY_TITLE_CALLBACK_DESCRIPTION_`,type:`Function`,default:`({ item }) => getTranslatedText({
        placeholder: item.label,
      })`,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`max-count-multiselect`,description:`_A_SELECT_PROPS_MAX_COUNT_MULTISELECT_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`menu-width-type`,description:`_A_SELECT_PROPS_MENU_WIDTH_TYPE_DESCRIPTION_`,type:`String`,default:`as_button`,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`options`,description:`_A_UI_PROPS_OPTIONS_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`placeholder`,description:`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`placement`,description:`_A_SELECT_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`bottom-end`,required:!1},{name:`popper-container-id`,description:`_A_SELECT_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,type:`String`,default:`a_select_container`,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`search`,description:`_A_UI_PROPS_SEARCH_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`search-timeout`,description:`_A_UI_PROPS_SEARCH_TIMEOUT_DESCRIPTION_`,type:`Number`,default:0,required:!1},{name:`select-menu-class`,description:`_A_SELECT_PROPS_SELECT_MENU_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`slot-name`,description:`_A_UI_PROPS_SLOT_NAME_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`sort-order`,description:`_A_UI_PROPS_SORT_ORDER_DESCRIPTION_`,type:`String`,default:`asc`,required:!1},{name:`sort-order-group`,description:`_A_UI_PROPS_SORT_ORDER_GROUP_DESCRIPTION_`,type:`String`,default:`asc`,required:!1},{name:`text-deselect-all`,description:`_A_CHECKBOX_PROPS_TEXT_DESELECT_ALL_DESCRIPTION_`,type:`String`,default:`_A_SELECT_DESELECT_ALL_`,required:!1},{name:`text-select-all`,description:`_A_CHECKBOX_PROPS_TEXT_SELECT_ALL_DESCRIPTION_`,type:`String`,default:`_A_SELECT_SELECT_ALL_`,required:!1},{name:`type`,description:`_A_SELECT_STYLE_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`select`,required:!1},{name:`is-virtual`,description:`_A_SELECT_STYLE_PROPS_IS_VIRTUAL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`virtual-item-size`,description:`_A_SELECT_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`virtual-min-items`,description:`_A_SELECT_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`virtual-overscan`,description:`_A_SELECT_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_`,type:`Number`,default:5,required:!1}]}}function _e(){return{dataTranslate:`_A_SELECT_STYLES_GROUP_DISPLAY_._A_SELECT_STYLES_SUB_GROUP_MOBILE_._A_SELECT_STYLES_SUB_GROUP_TABLET_._A_SELECT_STYLES_SUB_GROUP_TOUCH_._A_SELECT_STYLES_SUB_GROUP_DESKTOP_._A_SELECT_STYLES_SUB_GROUP_WIDESCREEN_._A_SELECT_STYLES_SUB_GROUP_FULLHD_._A_SELECT_STYLES_SUB_GROUP_LARGE_._A_SELECT_STYLES_GROUP_FLEX_._A_SELECT_STYLES_SUB_GROUP_FLEX_DIRECTION_._A_SELECT_STYLES_SUB_GROUP_JUSTIFY_CONTENT_._A_SELECT_STYLES_SUB_GROUP_ALIGN_ITEMS_._A_SELECT_STYLES_SUB_GROUP_ALIGN_SELF_._A_SELECT_STYLES_SUB_GROUP_JUSTIFY_SELF_._A_SELECT_STYLES_SUB_GROUP_FLEX_WRAP_._A_SELECT_STYLES_SUB_GROUP_ALIGN_CONTENT_._A_SELECT_STYLES_GROUP_TEXT_ALIGN_._A_SELECT_STYLES_GROUP_TEXT_WRAPPING_._A_SELECT_STYLES_GROUP_LINE_LIMITING_._A_SELECT_STYLES_GROUP_TEXT_TRANSFORM_._A_SELECT_STYLES_GROUP_FONT_WEIGHT_._A_SELECT_STYLES_GROUP_LINE_HEIGHT_._A_SELECT_STYLES_GROUP_FONT_SIZE_._A_SELECT_STYLES_GROUP_MARGIN_._A_SELECT_STYLES_GROUP_PADDING_._A_SELECT_STYLES_GROUP_COLOR_._A_SELECT_STYLES_GROUP_BACKGROUND_COLOR_._A_SELECT_STYLES_VALUE_D_INLINE_._A_SELECT_STYLES_VALUE_D_INLINE_BLOCK_._A_SELECT_STYLES_VALUE_D_BLOCK_._A_SELECT_STYLES_VALUE_D_FLEX_._A_SELECT_STYLES_VALUE_D_INLINE_FLEX_._A_SELECT_STYLES_VALUE_D_NONE_._A_SELECT_STYLES_VALUE_FLEX_ROW_._A_SELECT_STYLES_VALUE_FLEX_COLUMN_._A_SELECT_STYLES_VALUE_FLEX_ROW_REVERSE_._A_SELECT_STYLES_VALUE_FLEX_COLUMN_REVERSE_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_START_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_END_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_CENTER_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_BETWEEN_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_AROUND_._A_SELECT_STYLES_VALUE_JUSTIFY_CONTENT_EVENLY_._A_SELECT_STYLES_VALUE_ALIGN_ITEMS_START_._A_SELECT_STYLES_VALUE_ALIGN_ITEMS_END_._A_SELECT_STYLES_VALUE_ALIGN_ITEMS_CENTER_._A_SELECT_STYLES_VALUE_ALIGN_ITEMS_BASELINE_._A_SELECT_STYLES_VALUE_ALIGN_ITEMS_STRETCH_._A_SELECT_STYLES_VALUE_ALIGN_SELF_AUTO_._A_SELECT_STYLES_VALUE_ALIGN_SELF_START_._A_SELECT_STYLES_VALUE_ALIGN_SELF_END_._A_SELECT_STYLES_VALUE_ALIGN_SELF_CENTER_._A_SELECT_STYLES_VALUE_ALIGN_SELF_BASELINE_._A_SELECT_STYLES_VALUE_ALIGN_SELF_STRETCH_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_AUTO_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_START_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_END_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_CENTER_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_BASELINE_._A_SELECT_STYLES_VALUE_JUSTIFY_SELF_STRETCH_._A_SELECT_STYLES_VALUE_FLEX_WRAP_._A_SELECT_STYLES_VALUE_FLEX_NOWRAP_._A_SELECT_STYLES_VALUE_FLEX_WRAP_REVERSE_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_START_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_END_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_CENTER_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_BETWEEN_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_AROUND_._A_SELECT_STYLES_VALUE_ALIGN_CONTENT_STRETCH_._A_SELECT_STYLES_VALUE_TEXT_LEFT_._A_SELECT_STYLES_VALUE_TEXT_CENTER_._A_SELECT_STYLES_VALUE_TEXT_RIGHT_._A_SELECT_STYLES_VALUE_TEXT_JUSTIFY_._A_SELECT_STYLES_VALUE_TEXT_WRAP_._A_SELECT_STYLES_VALUE_TEXT_NOWRAP_._A_SELECT_STYLES_VALUE_TEXT_BREAK_._A_SELECT_STYLES_VALUE_TEXT_WRAP_HYPHENS_._A_SELECT_STYLES_VALUE_TEXT_TRUNCATE_._A_SELECT_STYLES_VALUE_TEXT_CLAMP_._A_SELECT_STYLES_VALUE_TEXT_CLAMP_2_._A_SELECT_STYLES_VALUE_TEXT_CLAMP_3_._A_SELECT_STYLES_VALUE_TEXT_CLAMP_4_._A_SELECT_STYLES_VALUE_TEXT_CLAMP_5_._A_SELECT_STYLES_VALUE_TEXT_LOWERCASE_._A_SELECT_STYLES_VALUE_TEXT_UPPERCASE_._A_SELECT_STYLES_VALUE_TEXT_CAPITALIZE_._A_SELECT_STYLES_VALUE_TEXT_UNDERLINE_._A_SELECT_STYLES_VALUE_TEXT_LINE_THROUGH_._A_SELECT_STYLES_VALUE_TEXT_DECORATION_NONE_._A_SELECT_STYLES_VALUE_TEXT_BOLD_._A_SELECT_STYLES_VALUE_TEXT_BOLDER_._A_SELECT_STYLES_VALUE_TEXT_SEMIBOLD_._A_SELECT_STYLES_VALUE_TEXT_LIGHT_._A_SELECT_STYLES_VALUE_TEXT_LIGHTER_._A_SELECT_STYLES_VALUE_TEXT_ITALIC_._A_SELECT_STYLES_VALUE_TEXT_NORMAL_._A_SELECT_STYLES_VALUE_LINE_HEIGHT_1_._A_SELECT_STYLES_VALUE_LINE_HEIGHT_SMALL_._A_SELECT_STYLES_VALUE_LINE_HEIGHT_BASE_._A_SELECT_STYLES_VALUE_LINE_HEIGHT_LARGE_._A_SELECT_STYLES_VALUE_FS_1_._A_SELECT_STYLES_VALUE_FS_2_._A_SELECT_STYLES_VALUE_FS_3_._A_SELECT_STYLES_VALUE_FS_4_._A_SELECT_STYLES_VALUE_FS_5_._A_SELECT_STYLES_VALUE_FS_6_._A_SELECT_STYLES_VALUE_FS_7_._A_SELECT_STYLES_VALUE_P_1_._A_SELECT_STYLES_VALUE_PT_1_._A_SELECT_STYLES_VALUE_PR_1_._A_SELECT_STYLES_VALUE_PB_1_._A_SELECT_STYLES_VALUE_PL_1_._A_SELECT_STYLES_VALUE_PX_1_._A_SELECT_STYLES_VALUE_PY_1_._A_SELECT_STYLES_VALUE_P_2_._A_SELECT_STYLES_VALUE_PT_2_._A_SELECT_STYLES_VALUE_PR_2_._A_SELECT_STYLES_VALUE_PB_2_._A_SELECT_STYLES_VALUE_PL_2_._A_SELECT_STYLES_VALUE_PX_2_._A_SELECT_STYLES_VALUE_PY_2_._A_SELECT_STYLES_VALUE_P_3_._A_SELECT_STYLES_VALUE_PT_3_._A_SELECT_STYLES_VALUE_PR_3_._A_SELECT_STYLES_VALUE_PB_3_._A_SELECT_STYLES_VALUE_PL_3_._A_SELECT_STYLES_VALUE_PX_3_._A_SELECT_STYLES_VALUE_PY_3_._A_SELECT_STYLES_VALUE_P_4_._A_SELECT_STYLES_VALUE_PT_4_._A_SELECT_STYLES_VALUE_PR_4_._A_SELECT_STYLES_VALUE_PB_4_._A_SELECT_STYLES_VALUE_PL_4_._A_SELECT_STYLES_VALUE_PX_4_._A_SELECT_STYLES_VALUE_PY_4_._A_SELECT_STYLES_VALUE_P_5_._A_SELECT_STYLES_VALUE_PT_5_._A_SELECT_STYLES_VALUE_PR_5_._A_SELECT_STYLES_VALUE_PB_5_._A_SELECT_STYLES_VALUE_PL_5_._A_SELECT_STYLES_VALUE_PX_5_._A_SELECT_STYLES_VALUE_PY_5_._A_SELECT_STYLES_VALUE_P_6_._A_SELECT_STYLES_VALUE_PT_6_._A_SELECT_STYLES_VALUE_PR_6_._A_SELECT_STYLES_VALUE_PB_6_._A_SELECT_STYLES_VALUE_PL_6_._A_SELECT_STYLES_VALUE_PX_6_._A_SELECT_STYLES_VALUE_PY_6_._A_SELECT_STYLES_VALUE_P_AUTO_._A_SELECT_STYLES_VALUE_PT_AUTO_._A_SELECT_STYLES_VALUE_PR_AUTO_._A_SELECT_STYLES_VALUE_PB_AUTO_._A_SELECT_STYLES_VALUE_PL_AUTO_._A_SELECT_STYLES_VALUE_PX_AUTO_._A_SELECT_STYLES_VALUE_PY_AUTO_._A_SELECT_STYLES_VALUE_P_0_._A_SELECT_STYLES_VALUE_PT_0_._A_SELECT_STYLES_VALUE_PR_0_._A_SELECT_STYLES_VALUE_PB_0_._A_SELECT_STYLES_VALUE_PL_0_._A_SELECT_STYLES_VALUE_PX_0_._A_SELECT_STYLES_VALUE_PY_0_._A_SELECT_STYLES_VALUE_M_1_._A_SELECT_STYLES_VALUE_MT_1_._A_SELECT_STYLES_VALUE_MR_1_._A_SELECT_STYLES_VALUE_MB_1_._A_SELECT_STYLES_VALUE_ML_1_._A_SELECT_STYLES_VALUE_MX_1_._A_SELECT_STYLES_VALUE_MY_1_._A_SELECT_STYLES_VALUE_M_2_._A_SELECT_STYLES_VALUE_MT_2_._A_SELECT_STYLES_VALUE_MR_2_._A_SELECT_STYLES_VALUE_MB_2_._A_SELECT_STYLES_VALUE_ML_2_._A_SELECT_STYLES_VALUE_MX_2_._A_SELECT_STYLES_VALUE_MY_2_._A_SELECT_STYLES_VALUE_M_3_._A_SELECT_STYLES_VALUE_MT_3_._A_SELECT_STYLES_VALUE_MR_3_._A_SELECT_STYLES_VALUE_MB_3_._A_SELECT_STYLES_VALUE_ML_3_._A_SELECT_STYLES_VALUE_MX_3_._A_SELECT_STYLES_VALUE_MY_3_._A_SELECT_STYLES_VALUE_M_4_._A_SELECT_STYLES_VALUE_MT_4_._A_SELECT_STYLES_VALUE_MR_4_._A_SELECT_STYLES_VALUE_MB_4_._A_SELECT_STYLES_VALUE_ML_4_._A_SELECT_STYLES_VALUE_MX_4_._A_SELECT_STYLES_VALUE_MY_4_._A_SELECT_STYLES_VALUE_M_5_._A_SELECT_STYLES_VALUE_MT_5_._A_SELECT_STYLES_VALUE_MR_5_._A_SELECT_STYLES_VALUE_MB_5_._A_SELECT_STYLES_VALUE_ML_5_._A_SELECT_STYLES_VALUE_MX_5_._A_SELECT_STYLES_VALUE_MY_5_._A_SELECT_STYLES_VALUE_M_6_._A_SELECT_STYLES_VALUE_MT_6_._A_SELECT_STYLES_VALUE_MR_6_._A_SELECT_STYLES_VALUE_MB_6_._A_SELECT_STYLES_VALUE_ML_6_._A_SELECT_STYLES_VALUE_MX_6_._A_SELECT_STYLES_VALUE_MY_6_._A_SELECT_STYLES_VALUE_M_AUTO_._A_SELECT_STYLES_VALUE_MT_AUTO_._A_SELECT_STYLES_VALUE_MR_AUTO_._A_SELECT_STYLES_VALUE_MB_AUTO_._A_SELECT_STYLES_VALUE_ML_AUTO_._A_SELECT_STYLES_VALUE_MX_AUTO_._A_SELECT_STYLES_VALUE_MY_AUTO_._A_SELECT_STYLES_VALUE_M_0_._A_SELECT_STYLES_VALUE_MT_0_._A_SELECT_STYLES_VALUE_MR_0_._A_SELECT_STYLES_VALUE_MB_0_._A_SELECT_STYLES_VALUE_ML_0_._A_SELECT_STYLES_VALUE_MX_0_._A_SELECT_STYLES_VALUE_MY_0_._A_SELECT_STYLES_VALUE_COLOR_PRIMARY_._A_SELECT_STYLES_VALUE_COLOR_SECONDARY_._A_SELECT_STYLES_VALUE_COLOR_TERTIARY_._A_SELECT_STYLES_VALUE_COLOR_TEXT_._A_SELECT_STYLES_VALUE_COLOR_INFO_._A_SELECT_STYLES_VALUE_COLOR_SUCCESS_._A_SELECT_STYLES_VALUE_COLOR_WARNING_._A_SELECT_STYLES_VALUE_COLOR_DANGER_._A_SELECT_STYLES_VALUE_COLOR_LINK_._A_SELECT_STYLES_VALUE_COLOR_WHITE_._A_SELECT_STYLES_VALUE_COLOR_BLACK_._A_SELECT_STYLES_VALUE_COLOR_GRAY_100_._A_SELECT_STYLES_VALUE_COLOR_GRAY_200_._A_SELECT_STYLES_VALUE_COLOR_GRAY_300_._A_SELECT_STYLES_VALUE_COLOR_GRAY_400_._A_SELECT_STYLES_VALUE_COLOR_GRAY_500_._A_SELECT_STYLES_VALUE_COLOR_GRAY_600_._A_SELECT_STYLES_VALUE_COLOR_GRAY_700_._A_SELECT_STYLES_VALUE_COLOR_GRAY_800_._A_SELECT_STYLES_VALUE_COLOR_GRAY_900_._A_SELECT_STYLES_VALUE_COLOR_TRANSPARENT_._A_SELECT_STYLES_VALUE_BG_PRIMARY_._A_SELECT_STYLES_VALUE_BG_SECONDARY_._A_SELECT_STYLES_VALUE_BG_TERTIARY_._A_SELECT_STYLES_VALUE_BG_TEXT_._A_SELECT_STYLES_VALUE_BG_INFO_._A_SELECT_STYLES_VALUE_BG_SUCCESS_._A_SELECT_STYLES_VALUE_BG_WARNING_._A_SELECT_STYLES_VALUE_BG_DANGER_._A_SELECT_STYLES_VALUE_BG_LINK_._A_SELECT_STYLES_VALUE_BG_WHITE_._A_SELECT_STYLES_VALUE_BG_BLACK_._A_SELECT_STYLES_VALUE_BG_GRAY_100_._A_SELECT_STYLES_VALUE_BG_GRAY_200_._A_SELECT_STYLES_VALUE_BG_GRAY_300_._A_SELECT_STYLES_VALUE_BG_GRAY_400_._A_SELECT_STYLES_VALUE_BG_GRAY_500_._A_SELECT_STYLES_VALUE_BG_GRAY_600_._A_SELECT_STYLES_VALUE_BG_GRAY_700_._A_SELECT_STYLES_VALUE_BG_GRAY_800_._A_SELECT_STYLES_VALUE_BG_GRAY_900_._A_SELECT_STYLES_VALUE_BG_TRANSPARENT_`.split(`.`)}}var ve={name:`PageSelectStyle`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:x,PageSelectStyleBasic:T,PageSelectStyleLabelPosition:le,PageSelectStyleChange:A,PageSelectStyleDataExtended:F,PageSelectStyleErrors:B,PageSelectStyleFilterGroups:G,PageSelectStyleHelpText:Y,PageSelectStyleLabelDescription:re,PageSelectStyleReadonly:$},setup(){let{pageTitle:e}=he(),{dataProps:t}=ge(),{dataTranslate:n}=_e(),{dataEvents:r}=me();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function ye(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`page-select-style-basic`),u=l(`page-select-style-label-position`),d=l(`page-select-style-change`),m=l(`page-select-style-help-text`),g=l(`page-select-style-errors`),_=l(`page-select-style-label-description`),v=l(`page-select-style-filter-groups`),y=l(`page-select-style-data-extended`),b=l(`page-select-style-readonly`),x=l(`aloha-translation-visibility-example`),S=l(`aloha-table-props`),C=l(`aloha-table-translate`),w=l(`aloha-page`);return f(),s(w,{"page-title":e.pageTitle},{body:h(()=>[p(o,{tag:`p`,html:`_A_SELECT_STYLE_COMPONENT_DESCRIPTION_`}),p(c),p(u),p(d),p(m),p(g),p(_),p(v),p(y),p(b),p(x,{"component-name":`ASelectStyle`,"is-field":!0}),p(S,{data:e.dataProps},null,8,[`data`]),p(S,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),p(C,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var be=v(ve,[[`render`,ye]]);export{be as default};