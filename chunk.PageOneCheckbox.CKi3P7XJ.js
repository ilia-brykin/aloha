import{t as e}from"./chunk.AlohaPage.CSukKDLO.js";import{t}from"./chunk.AlohaTableProps.Z771qRzK.js";import{t as n}from"./chunk.AlohaTranslationVisibilityExample.Ch7VcDgz.js";import{Ht as r,Jt as i,Sn as ee,Ut as a,Vt as o,_n as s,mn as c,on as l,un as u,wn as d}from"./chunk.vendor.DbolJ89Z.js";import{t as f}from"./chunk.AlohaExample.DzqpArTl.js";import{_ as p}from"./chunk.AFieldset.BkwuM__I.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{r as h}from"./chunk.AButton.Cym-CWGs.js";import{l as g,t as _}from"./chunk.ATranslation.CNjMTgJ7.js";function v(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  label="Aloha"
></a-one-checkbox>
<div>model: {{ model }}</div>`}}function y(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxBasic",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var b={name:`PageJsonBasic`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=v(),{codeJs:n}=y();return{codeHtml:t,codeJs:n,model:e}}};function x(e,t,n,ee,o,s){let f=u(`a-one-checkbox`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:c(()=>[i(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`},null,8,[`modelValue`]),r(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var S=m(b,[[`render`,x]]);function C(){return{codeHtml:`<a-one-checkbox
  :change="changeModel"
  :model-value="model"
  label="Aloha"
></a-one-checkbox>
<div>model: {{ model }}</div>`}}function w(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxChange",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    const changeModel = ({ model: _model, id, props }) => {
      model.value = _model;
      console.log(id, props);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var T={name:`PageOneCheckboxChange`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),t=({model:t,id:n,props:r})=>{e.value=t,console.log(n,r)},{codeHtml:n}=C(),{codeJs:r}=w();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function E(e,t,n,ee,o,s){let f=u(`a-one-checkbox`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:c(()=>[i(f,{change:e.changeModel,"model-value":e.model,label:`Aloha`},null,8,[`change`,`model-value`]),r(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var D=m(T,[[`render`,E]]);function O(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  errors="Aloha"
  label="Aloha"
></a-one-checkbox>`}}function k(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxErrors",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var A={name:`PageOneCheckboxErrors`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=O(),{codeJs:n}=k();return{codeHtml:t,codeJs:n,model:e}}};function j(e,t,n,r,ee,o){let s=u(`a-one-checkbox`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`]},{default:c(()=>[i(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var M=m(A,[[`render`,j]]);function N(){return{codeHtml:`<a-one-checkbox
  v-model="model1"
  :false-value="false"
  label="false-value='false'"
></a-one-checkbox>
<div>model1: {{ model1 }}</div>
<a-one-checkbox
  v-model="model2"
  :false-value="0"
  class="a_mt_3"
  label="false-value='0'"
></a-one-checkbox>
<div>model2: {{ model2 }}</div>`}}function P(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxFalseValue",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model1 = ref(true);
    const model2 = ref(true);
    
    return {
      model1,
      model2,
    };
  },
};`}}var F={name:`PageOneCheckboxFalseValue`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(!0),t=s(!0),{codeHtml:n}=N(),{codeJs:r}=P();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function I(e,t,n,ee,o,s){let f=u(`a-one-checkbox`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ONE_CHECKBOX_GROUP_FALSE_VALUE_HEADER_`,description:`_A_ONE_CHECKBOX_GROUP_FALSE_VALUE_DESCRIPTION_`,props:[`false-value`]},{default:c(()=>[i(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"false-value":!1,label:`false-value='false'`},null,8,[`modelValue`]),r(`div`,null,`model1: `+d(e.model1),1),i(f,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"false-value":0,label:`false-value='0'`},null,8,[`modelValue`]),r(`div`,null,`model2: `+d(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var L=m(F,[[`render`,I]]);function R(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  help-text="Aloha"
  label="Aloha"
></a-one-checkbox>`}}function z(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxHelpText",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var B={name:`PageOneCheckboxHelpText`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=R(),{codeJs:n}=z();return{codeHtml:t,codeJs:n,model:e}}};function V(e,t,n,r,ee,o){let s=u(`a-one-checkbox`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:c(()=>[i(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`,label:`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var H=m(B,[[`render`,V]]);function U(){return{codeHtml:`<a-one-checkbox
  v-model="model"
    :indeterminate="true"
    label="Aloha"
></a-one-checkbox>`}}function W(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxIndeterminate",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var G={name:`PageOneCheckboxIndeterminate`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=U(),{codeJs:n}=W();return{codeHtml:t,codeJs:n,model:e}}};function K(e,t,n,r,ee,o){let s=u(`a-one-checkbox`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ONE_CHECKBOX_GROUP_INDETERMINATE_HEADER_`,description:`_A_ONE_CHECKBOX_GROUP_INDETERMINATE_DESCRIPTION_`,props:[`indeterminate`]},{default:c(()=>[i(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,indeterminate:!0,label:`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var q=m(G,[[`render`,K]]);function te(){return{codeHtml:`<a-one-checkbox
  :model-value="model1"
  :readonly="true"
  label="Checkbox 1"
></a-one-checkbox>
<a-one-checkbox
  :false-value="false"
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Checkbox 2"
></a-one-checkbox>
<a-one-checkbox
  :false-value="false"
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Checkbox 3"
></a-one-checkbox>
<a-one-checkbox
  :false-value="false"
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Checkbox 4"
  readonly-default="-"
></a-one-checkbox>`}}function J(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxReadonly",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model1 = ref(true);
    const model2 = ref(false);
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var Y={name:`PageOneCheckboxReadonly`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(!0),t=s(!1),n=s(void 0),{codeHtml:r}=te(),{codeJs:i}=J();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function X(e,t,n,r,ee,o){let s=u(`a-one-checkbox`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:c(()=>[i(s,{"model-value":e.model1,readonly:!0,label:`Checkbox 1`},null,8,[`model-value`]),i(s,{class:`a_mt_3`,"false-value":!1,"model-value":e.model2,readonly:!0,label:`Checkbox 2`},null,8,[`model-value`]),i(s,{class:`a_mt_3`,"false-value":!1,"model-value":e.model3,readonly:!0,label:`Checkbox 3`},null,8,[`model-value`]),i(s,{class:`a_mt_3`,"false-value":!1,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Checkbox 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var Z=m(Y,[[`render`,X]]);function Q(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  label="Aloha"
  slot-name="aloha"
>
  <template
    v-slot:aloha="{ id, labelClass, label, labelScreenReader, required, props }"
  >
    <span
      :class="labelClass"
    >
      <span>{{ label }}</span>
      <a-element
        :is-title-html="true"
        class="a_ml_2"
        icon-left="Window"
        tabindex="0"
        text-screen-reader="Aloha"
        title="Aloha"
        type="text"
      ></a-element>
    </span>
  </template>
</a-one-checkbox>`}}function ne(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AElement,
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxSlotName",
  components: {
    AElement,
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var re={name:`PageOneCheckboxSlotName`,components:{AElement:h,AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=Q(),{codeJs:n}=ne();return{codeHtml:t,codeJs:n,model:e}}};function ie(e,t,n,o,s,f){let p=u(`a-element`),m=u(`a-one-checkbox`),h=u(`aloha-example`);return l(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_SLOT_NAME_HEADER_`,description:`_A_UI_GROUP_SLOT_NAME_DESCRIPTION_`,props:[`slot-name`]},{default:c(()=>[i(m,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,"slot-name":`aloha`},{aloha:c(({id:e,labelClass:t,label:n,labelScreenReader:a,required:o,props:s})=>[r(`span`,{class:ee(t)},[r(`span`,null,d(n),1),i(p,{class:`a_ml_2`,"is-title-html":!0,"icon-left":`Window`,tabindex:`0`,"text-screen-reader":`Aloha`,title:`Aloha`,type:`text`})],2)]),_:1},8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ae=m(re,[[`render`,ie]]);function oe(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  :true-value="1"
  class="a_mt_3"
  label="Aloha"
></a-one-checkbox>
<div>model: {{ model }}</div>`}}function se(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxTrueValue",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var ce={name:`PageOneCheckboxTrueValue`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=oe(),{codeJs:n}=se();return{codeHtml:t,codeJs:n,model:e}}};function le(e,t,n,ee,o,s){let f=u(`a-one-checkbox`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ONE_CHECKBOX_GROUP_TRUE_VALUE_HEADER_`,description:`_A_ONE_CHECKBOX_GROUP_TRUE_VALUE_DESCRIPTION_`,props:[`true-value`]},{default:c(()=>[i(f,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"true-value":1,label:`Aloha`},null,8,[`modelValue`]),r(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ue=m(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-one-checkbox
  v-model="model"
  :is-width-auto="true"
  label="is-width-auto='true'"
></a-one-checkbox>
<a-one-checkbox
  v-model="model"
  :is-width-auto="false"
  class="a_mt_3"
  label="is-width-auto='false'"
></a-one-checkbox>`}}function fe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AOneCheckbox,
} from "aloha-vue";
    
export default {
  name: "PageOneCheckboxWidthAuto",
  components: {
    AOneCheckbox,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var pe={name:`PageOneCheckboxWidthAuto`,components:{AlohaExample:f,AOneCheckbox:p},setup(){let e=s(void 0),{codeHtml:t}=de(),{codeJs:n}=fe();return{codeHtml:t,codeJs:n,model:e}}};function $(e,t,n,r,ee,o){let s=u(`a-one-checkbox`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ONE_CHECKBOX_GROUP_WIDTH_AUTO_HEADER_`,description:`_A_ONE_CHECKBOX_GROUP_WIDTH_AUTO_DESCRIPTION_`,props:[`is-width-auto`]},{default:c(()=>[i(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-width-auto":!0,label:`is-width-auto='true'`},null,8,[`modelValue`]),i(s,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"is-width-auto":!1,label:`is-width-auto='false'`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var me=m(pe,[[`render`,$]]);function he(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function ge(){let e=o(()=>g({placeholder:`_A_ONE_CHECKBOX_COMPONENT_NAME_`}));return{pageTitle:o(()=>`AOneCheckbox${e.value?` (${e.value})`:``}`)}}function _e(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`false-value`,description:`_A_ONE_CHECKBOX_PROPS_FALSE_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_one_checkbox_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`indeterminate`,description:`_A_ONE_CHECKBOX_PROPS_INDETERMINATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-title`,description:`_A_ONE_CHECKBOX_PROPS_IS_LABEL_TITLE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-width-auto`,description:`_A_ONE_CHECKBOX_PROPS_IS_WIDTH_AUTO_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-attributes`,description:`_A_ONE_CHECKBOX_PROPS_LABEL_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:void 0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`slot-name`,description:`_A_ONE_CHECKBOX_PROPS_SLOT_NAME_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`true-value`,description:`_A_ONE_CHECKBOX_PROPS_TRUE_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:!0,required:!1}]}}var ve={name:`PageOneCheckbox`,components:{AlohaTranslationVisibilityExample:n,AlohaPage:e,AlohaTableProps:t,ATranslation:_,PageOneCheckboxBasic:S,PageOneCheckboxChange:D,PageOneCheckboxErrors:M,PageOneCheckboxFalseValue:L,PageOneCheckboxHelpText:H,PageOneCheckboxIndeterminate:q,PageOneCheckboxReadonly:Z,PageOneCheckboxSlotName:ae,PageOneCheckboxTrueValue:ue,PageOneCheckboxWidthAuto:me},setup(){let{pageTitle:e}=ge(),{dataProps:t}=_e(),{dataEvents:n}=he();return{dataEvents:n,dataProps:t,pageTitle:e}}};function ye(e,t,n,r,ee,o){let s=u(`a-translation`),d=u(`aloha-translation-visibility-example`),f=u(`page-one-checkbox-basic`),p=u(`page-one-checkbox-change`),m=u(`page-one-checkbox-help-text`),h=u(`page-one-checkbox-errors`),g=u(`page-one-checkbox-width-auto`),_=u(`page-one-checkbox-false-value`),v=u(`page-one-checkbox-true-value`),y=u(`page-one-checkbox-indeterminate`),b=u(`page-one-checkbox-slot-name`),x=u(`page-one-checkbox-readonly`),S=u(`aloha-table-props`),C=u(`aloha-page`);return l(),a(C,{"page-title":e.pageTitle},{body:c(()=>[i(s,{tag:`p`,html:`_A_ONE_CHECKBOX_COMPONENT_DESCRIPTION_`}),i(d,{"component-name":`AOneCheckbox`,"is-field":!0}),i(f),i(p),i(m),i(h),i(g),i(_),i(v),i(y),i(b),i(x),i(S,{data:e.dataProps},null,8,[`data`]),i(S,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var be=m(ve,[[`render`,ye]]);export{be as default};