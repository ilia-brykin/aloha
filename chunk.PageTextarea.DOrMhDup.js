import{t as e}from"./chunk.AlohaPage.DQ0eI47y.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaTableTranslate.DY_aX_us.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.Dwd-ExuT.js";import{Jt as i,Kt as ee,Qt as a,Xt as o,Yt as s,_n as c,hn as l,jn as u,pn as d,tn as f,wn as p,xn as m}from"./chunk.vendor.DfDYYihs.js";import{t as h}from"./chunk.AlohaExample.CgeyHRVA.js";import{l as g}from"./chunk.AFieldset.sUjnRhFC.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.D4jANxcB.js";function b(){return{codeHtml:`<a-textarea
  v-model="model"
  label="Textarea"
></a-textarea>
<div>model:</div>
<pre>{{ model }}</pre>`}}function x(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaBasic",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var S={name:`PageTextareaBasic`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,model:e}}};function C(e,t,n,r,i,ee){let a=c(`a-textarea`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Textarea`},null,8,[`modelValue`]),t[1]||=s(`div`,null,`model:`,-1),s(`pre`,null,u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=_(S,[[`render`,C]]);function T(){return{codeHtml:`<a-textarea
  :change="changeModel"
  :model-value="model"
  label="Textarea"
></a-textarea>
<div>model:</div>
<pre>{{ model }}</pre>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaChange",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    const changeModel = ({ model: _model, id, props }) => {
      model.value = _model;
      console.log(id, props);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var D={name:`PageTextareaChange`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),t=({model:t,id:n,props:r})=>{e.value=t,console.log(n,r)},{codeHtml:n}=T(),{codeJs:r}=E();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function O(e,t,n,r,i,ee){let a=c(`a-textarea`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:m(()=>[f(a,{change:e.changeModel,"model-value":e.model,label:`Textarea`},null,8,[`change`,`model-value`]),t[0]||=s(`div`,null,`model:`,-1),s(`pre`,null,u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var k=_(D,[[`render`,O]]);function A(){return{codeHtml:`<a-textarea
  v-model="model"
  :error-icon="errorIcon"
  errors="Aloha"
  label="Textarea"
></a-textarea>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaErrorIcon",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";
    
    return {
      errorIcon,
      model,
    };
  },
};`}}var M={name:`PageTextareaErrorIcon`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function N(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Textarea`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var P=_(M,[[`render`,N]]);function F(){return{codeHtml:`<a-textarea
  v-model="model"
  errors="Aloha"
  label="Textarea"
></a-textarea>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaErrors",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var L={name:`PageTextareaErrors`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,model:e}}};function R(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`Textarea`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var z=_(L,[[`render`,R]]);function B(){return{codeHtml:`<a-textarea
  v-model="model"
  help-text="Aloha"
  label="Textarea"
></a-textarea>`}}function V(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaHelpText",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var H={name:`PageTextareaHelpText`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=B(),{codeJs:n}=V();return{codeHtml:t,codeJs:n,model:e}}};function U(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`,label:`Textarea`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var W=_(H,[[`render`,U]]);function G(){return{codeHtml:`<a-textarea
  v-model="model"
  :is-scalable="true"
  label="Textarea"
></a-textarea>
<div>model:</div>
<pre>{{ model }}</pre>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaIsScalable",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var q={name:`PageTextareaIsScalable`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=G(),{codeJs:n}=K();return{codeHtml:t,codeJs:n,model:e}}};function J(e,t,n,r,i,ee){let a=c(`a-textarea`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TEXTAREA_GROUP_IS_SCALABLE_HEADER_`,description:`_A_TEXTAREA_GROUP_IS_SCALABLE_DESCRIPTION_`,props:[`is-scalable`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-scalable":!0,label:`Textarea`},null,8,[`modelValue`]),t[1]||=s(`div`,null,`model:`,-1),s(`pre`,null,u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Y=_(q,[[`render`,J]]);function X(){return{codeHtml:`<a-textarea
  v-model="model"
  label-position="top"
  label="Textarea"
  label-description="Aloha"
></a-textarea>`}}function Z(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaLabelDescription",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var Q={name:`PageTextareaLabelDescription`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=X(),{codeJs:n}=Z();return{codeHtml:t,codeJs:n,model:e}}};function te(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Textarea`,"label-description":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ne=_(Q,[[`render`,te]]);function re(){return{codeHtml:`<a-textarea
  v-model="model"
  label="label-position: float"
  label-position="float"
></a-textarea>
<a-textarea
  v-model="model"
  label="label-position: inset"
  label-position="inset"
></a-textarea>
<a-textarea
  v-model="model"
  label="label-position: top"
  label-position="top"
></a-textarea>
<div>model: {{ model }}</div>`}}function ie(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ATextarea,
} from "aloha-vue";

export default {
  name: "PageTextareaLabelPosition",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");

    return {
      model,
    };
  },
};`}}var ae={name:`PageTextareaLabelPosition`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),t=[`float`,`inset`,`top`],{codeHtml:n}=re(),{codeJs:r}=ie();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},oe={class:`a_columns a_columns_count_12`};function se(e,t,n,r,i,p){let h=c(`a-textarea`),g=c(`aloha-example`);return d(),o(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:m(()=>[s(`div`,oe,[(d(!0),a(ee,null,l(e.labelPositions,n=>(d(),a(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[f(h,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ce=_(ae,[[`render`,se]]);function le(){return{codeHtml:`<a-textarea
  v-model="model"
  label="Textarea"
></a-textarea>
<a-textarea
  v-model="model"
  class="a_mt_3"
  label-screen-reader="Textarea"
></a-textarea>`}}function ue(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaLabelScreenReader",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var de={name:`PageTextareaLabelScreenReader`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=le(),{codeJs:n}=ue();return{codeHtml:t,codeJs:n,model:e}}};function fe(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_SCREEN_READER_HEADER_`,description:`_A_UI_GROUP_LABEL_SCREEN_READER_DESCRIPTION_`,props:[`label-screen-reader`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Textarea`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"label-screen-reader":`Textarea`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var pe=_(de,[[`render`,fe]]);function me(){return{codeHtml:`<a-textarea
  :model-value="model1"
  :readonly="true"
  label="Textarea 1"
></a-textarea>
<a-textarea
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Textarea 2"
></a-textarea>
<a-textarea
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Textarea 3"
  readonly-default="-"
></a-textarea>`}}function he(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaReadonly",
  components: {
    ATextarea,
  },
  setup() {
    const model1 = ref("Aloha\\nHola");
    const model2 = ref(undefined);
    
    return {
      model1,
      model2,
    };
  },
};`}}var ge={name:`PageTextareaReadonly`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha
Hola`),t=p(void 0),{codeHtml:n}=me(),{codeJs:r}=he();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function _e(e,t,n,r,i,ee){let a=c(`a-textarea`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:m(()=>[f(a,{"model-value":e.model1,readonly:!0,label:`Textarea 1`},null,8,[`model-value`]),f(a,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Textarea 2`},null,8,[`model-value`]),f(a,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,"help-text":`Aloha`,label:`Textarea 3`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var ve=_(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-textarea
  v-model="model"
  label="resize='v'"
  resize="v"
></a-textarea>
<a-textarea
  v-model="model"
  class="a_mt_3"
  label="resize='h'"
  resize="h"
></a-textarea>
<a-textarea
  v-model="model"
  class="a_mt_3"
  label="resize='none'"
  resize="none"
></a-textarea>
<a-textarea
  v-model="model"
  class="a_mt_3"
  label="resize='auto'"
  resize="auto"
></a-textarea>
<div>model:</div>
<pre>{{ model }}</pre>`}}function be(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ATextarea,
} from "aloha-vue";
    
export default {
  name: "PageTextareaResize",
  components: {
    ATextarea,
  },
  setup() {
    const model = ref("Aloha");
    
    return {
      model,
    };
  },
};`}}var $={name:`PageTextareaResize`,components:{AlohaExample:h,ATextarea:g},setup(){let e=p(`Aloha`),{codeHtml:t}=ye(),{codeJs:n}=be();return{codeHtml:t,codeJs:n,model:e}}};function xe(e,t,n,r,i,ee){let a=c(`a-textarea`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TEXTAREA_GROUP_RESIZE_HEADER_`,description:`_A_TEXTAREA_GROUP_RESIZE_DESCRIPTION_`,props:[`resize`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`resize='v'`,resize:`v`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,label:`resize='h'`,resize:`h`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,label:`resize='none'`,resize:`none`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[3]||=t=>e.model=t,label:`resize='auto'`,resize:`auto`},null,8,[`modelValue`]),t[4]||=s(`div`,null,`model:`,-1),s(`pre`,null,u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Se=_($,[[`render`,xe]]);function Ce(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function we(){let e=i(()=>v({placeholder:`_A_TEXTAREA_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ATextarea${e.value?` (${e.value})`:``}`)}}function Te(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`autocomplete`,description:`_A_UI_PROPS_AUTOCOMPLETE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`clear-button-class`,description:`_A_UI_PROPS_CLEAR_BUTTON_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_textarea_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`is-clear-button`,description:`_A_UI_PROPS_IS_CLEAR_BUTTON_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-scalable`,description:`_A_TEXTAREA_PROPS_IS_SCALABLE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`maxlength`,description:`_A_UI_PROPS_MAXLENGTH_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:void 0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`placeholder`,description:`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`resize`,description:`_A_TEXTAREA_PROPS_RESIZE_DESCRIPTION_`,type:`String`,default:`v`,required:!1},{name:`rows`,description:`_A_TEXTAREA_PROPS_ROWS_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1}]}}var Ee={name:`PageTextarea`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:y,PageTextareaBasic:w,PageTextareaLabelPosition:ce,PageTextareaChange:k,PageTextareaErrors:z,PageTextareaErrorIcon:P,PageTextareaHelpText:W,PageTextareaIsScalable:Y,PageTextareaLabelDescription:ne,PageTextareaLabelScreenReader:pe,PageTextareaReadonly:ve,PageTextareaResize:Se},setup(){let{pageTitle:e}=we(),{dataProps:t}=Te(),{dataEvents:n}=Ce();return{dataEvents:n,dataProps:t,pageTitle:e}}};function De(e,t,n,r,i,ee){let a=c(`a-translation`),s=c(`page-textarea-basic`),l=c(`page-textarea-label-position`),u=c(`page-textarea-change`),p=c(`page-textarea-help-text`),h=c(`page-textarea-errors`),g=c(`page-textarea-error-icon`),_=c(`page-textarea-label-description`),v=c(`page-textarea-label-screen-reader`),y=c(`page-textarea-is-scalable`),b=c(`page-textarea-resize`),x=c(`page-textarea-readonly`),S=c(`aloha-translation-visibility-example`),C=c(`aloha-table-props`),w=c(`aloha-page`);return d(),o(w,{"page-title":e.pageTitle},{body:m(()=>[f(a,{tag:`p`,html:`_A_TEXTAREA_COMPONENT_DESCRIPTION_`}),f(s),f(l),f(u),f(p),f(h),f(g),f(_),f(v),f(y),f(b),f(x),f(S,{"component-name":`ATextarea`,"is-field":!0}),f(C,{data:e.dataProps},null,8,[`data`]),f(C,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var Oe=_(Ee,[[`render`,De]]);export{Oe as default};