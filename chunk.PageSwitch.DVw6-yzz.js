import{t as e}from"./chunk.AlohaPage.DFmcjjqP.js";import{t}from"./chunk.AlohaTableProps.CdnWMtD0.js";import{t as n}from"./chunk.AlohaTableTranslate.CKw5KMGK.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.BATrU_6y.js";import{Ht as i,Jt as a,Ut as o,Vt as s,_n as c,mn as l,on as u,un as d,wn as f}from"./chunk.vendor.DbolJ89Z.js";import{t as p}from"./chunk.AlohaExample.BajwyNq-.js";import{t as m}from"./chunk.ASwitch.B2VDh4Ip.js";import{t as h}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as g,t as _}from"./chunk.ATranslation.CNjMTgJ7.js";function v(){return{codeHtml:`<a-switch
  v-model="model"
></a-switch>
<div>model: {{ model }}</div>`}}function y(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchBasic",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var b={name:`PageSwitchBasic`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=v(),{codeJs:n}=y();return{codeHtml:t,codeJs:n,model:e}}};function x(e,t,n,r,s,c){let p=d(`a-switch`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`]},{default:l(()=>[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t},null,8,[`modelValue`]),i(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var S=h(b,[[`render`,x]]);function C(){return{codeHtml:`<a-switch
  :change="changeModel"
  :model-value="model"
></a-switch>
<div>model: {{ model }}</div>`}}function w(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchChange",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    const changeModel = ({ model: _model, id, props }) => {
      model.value = _model;
      console.log(id, props);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var T={name:`PageSwitchChange`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),t=({model:t,id:n,props:r})=>{e.value=t,console.log(n,r)},{codeHtml:n}=C(),{codeJs:r}=w();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function E(e,t,n,r,s,c){let p=d(`a-switch`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:l(()=>[a(p,{change:e.changeModel,"model-value":e.model},null,8,[`change`,`model-value`]),i(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var D=h(T,[[`render`,E]]);function O(){return{codeHtml:`<a-switch
  v-model="model"
  :change="changeModel"
  :default="true"
></a-switch>
<div>model: {{ model }}</div>`}}function k(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchChange",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(undefined);

    const changeModel = ({ init }) => {
      console.log("changeModel init", init);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var ee={name:`PageSwitchDefault`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(void 0),t=({init:e})=>{console.log(`changeModel init`,e)},{codeHtml:n}=O(),{codeJs:r}=k();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function te(e,t,n,r,s,c){let p=d(`a-switch`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_DEFAULT_HEADER_`,description:`_A_UI_GROUP_DEFAULT_DESCRIPTION_`,props:[`default`]},{default:l(()=>[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,change:e.changeModel,default:!0},null,8,[`modelValue`,`change`]),i(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var A=h(ee,[[`render`,te]]);function j(){return{codeHtml:`<a-switch
  v-model="model"
  :error-icon="errorIcon"
  errors="Aloha"
  label="ASwitch"
></a-switch>`}}function M(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
} from "aloha-vue";

export default {
  name: "PageSwitchErrorIcon",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";

    return {
      errorIcon,
      model,
    };
  },
};`}}var N={name:`PageSwitchErrorIcon`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=j(),{codeJs:n}=M();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function P(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`ASwitch`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var F=h(N,[[`render`,P]]);function I(){return{codeHtml:`<a-switch
  v-model="model"
  errors="Aloha"
  label="ASwitch"
></a-switch>`}}function L(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchErrors",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var R={name:`PageSwitchErrors`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=I(),{codeJs:n}=L();return{codeHtml:t,codeJs:n,model:e}}};function z(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`,`label`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`ASwitch`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var B=h(R,[[`render`,z]]);function V(){return{codeHtml:`<a-switch
  v-model="model"
  help-text="Aloha"
></a-switch>`}}function H(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchHelpText",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var U={name:`PageSwitchHelpText`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=V(),{codeJs:n}=H();return{codeHtml:t,codeJs:n,model:e}}};function W(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var G=h(U,[[`render`,W]]);function K(){return{codeHtml:`<a-switch
  v-model="model"
  label="Switch"
  label-description="Aloha"
></a-switch>`}}function q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchLabelDescription",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var J={name:`PageSwitchLabelDescription`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=K(),{codeJs:n}=q();return{codeHtml:t,codeJs:n,model:e}}};function Y(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Switch`,"label-description":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var X=h(J,[[`render`,Y]]);function Z(){return{codeHtml:`<a-switch
  v-model="model"
  label="ASwitch"
></a-switch>
<a-switch
  v-model="model"
  class="a_mt_3"
  label-screen-reader="ASwitch"
></a-switch>`}}function Q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchLabelScreenReader",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var ne={name:`PageSwitchLabelScreenReader`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=Z(),{codeJs:n}=Q();return{codeHtml:t,codeJs:n,model:e}}};function re(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_SCREEN_READER_HEADER_`,description:`_A_UI_GROUP_LABEL_SCREEN_READER_DESCRIPTION_`,props:[`label-screen-reader`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`ASwitch`},null,8,[`modelValue`]),a(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"label-screen-reader":`ASwitch`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ie=h(ne,[[`render`,re]]);function ae(){return{codeHtml:`<a-switch
  :model-value="model1"
  :readonly="true"
  label="Switch 1"
></a-switch>
<a-switch
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Switch 2"
></a-switch>
<a-switch
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Switch 3"
></a-switch>
<a-switch
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Switch 4"
  readonly-default="-"
></a-switch>`}}function oe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchReadonly",
  components: {
    ASwitch,
  },
  setup() {
    const model1 = ref(false);
    const model2 = ref(true);
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var se={name:`PageSwitchReadonly`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),t=c(!0),n=c(void 0),{codeHtml:r}=ae(),{codeJs:i}=oe();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function ce(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:l(()=>[a(c,{"model-value":e.model1,readonly:!0,label:`Switch 1`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Switch 2`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Switch 3`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Switch 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var le=h(se,[[`render`,ce]]);function ue(){return{codeHtml:`<a-switch
  v-model="model"
  :default-value="null"
  :is-three-state="true"
  default-label="Default"
></a-switch>
<div>model: {{ model }}</div>`}}function de(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchThreeState",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(null);
    
    return {
      model,
    };
  },
};`}}var fe={name:`PageSwitchThreeState`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(null),{codeHtml:t}=ue(),{codeJs:n}=de();return{codeHtml:t,codeJs:n,model:e}}};function pe(e,t,n,r,s,c){let p=d(`a-switch`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SWITCH_GROUP_THREE_STATE_HEADER_`,description:`_A_SWITCH_GROUP_THREE_STATE_DESCRIPTION_`,props:[`is-three-state`,`default-value`,`default-label`]},{default:l(()=>[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"default-value":null,"is-three-state":!0,"default-label":`Default`},null,8,[`modelValue`]),i(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var me=h(fe,[[`render`,pe]]);function he(){return{codeHtml:`<a-switch
  v-model="model"
  :is-title-html="true"
  title="Aloha"
></a-switch>
<a-switch
  v-model="model"
  :is-title-html="false"
  class="a_mt_3"
  title="Aloha"
></a-switch>`}}function ge(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchTitle",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(0);
    
    return {
      model,
    };
  },
};`}}var _e={name:`PageSwitchTitle`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(0),{codeHtml:t}=he(),{codeJs:n}=ge();return{codeHtml:t,codeJs:n,model:e}}};function ve(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SWITCH_GROUP_TITLE_HEADER_`,description:`_A_SWITCH_GROUP_TITLE_DESCRIPTION_`,props:[`title`,`is-title-html`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-title-html":!0,title:`Aloha`},null,8,[`modelValue`]),a(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"is-title-html":!1,title:`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ye=h(_e,[[`render`,ve]]);function be(){return{codeHtml:`<a-switch
  v-model="model"
  false-label="0"
  true-label="1"
></a-switch>`}}function xe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchTrueFalseLabel",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(false);
    
    return {
      model,
    };
  },
};`}}var Se={name:`PageSwitchTrueFalseLabel`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(!1),{codeHtml:t}=be(),{codeJs:n}=xe();return{codeHtml:t,codeJs:n,model:e}}};function Ce(e,t,n,r,i,s){let c=d(`a-switch`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SWITCH_GROUP_TRUE_FALSE_LABEL_HEADER_`,description:`_A_SWITCH_GROUP_TRUE_FALSE_LABEL_DESCRIPTION_`,props:[`false-label`,`true-label`]},{default:l(()=>[a(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"false-label":`0`,"true-label":`1`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var we=h(Se,[[`render`,Ce]]);function Te(){return{codeHtml:`<a-switch
  v-model="model"
  :false-value="0"
  :true-value="1"
></a-switch>
<div>model: {{ model }}</div>`}}function Ee(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
} from "aloha-vue";
    
export default {
  name: "PageSwitchTrueFalseValue",
  components: {
    ASwitch,
  },
  setup() {
    const model = ref(0);
    
    return {
      model,
    };
  },
};`}}var De={name:`PageSwitchTrueFalseValue`,components:{AlohaExample:p,ASwitch:m},setup(){let e=c(0),{codeHtml:t}=Te(),{codeJs:n}=Ee();return{codeHtml:t,codeJs:n,model:e}}};function $(e,t,n,r,s,c){let p=d(`a-switch`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SWITCH_GROUP_TRUE_FALSE_VALUE_HEADER_`,description:`_A_SWITCH_GROUP_TRUE_FALSE_VALUE_DESCRIPTION_`,props:[`false-value`,`true-value`]},{default:l(()=>[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"false-value":0,"true-value":1},null,8,[`modelValue`]),i(`div`,null,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Oe=h(De,[[`render`,$]]);function ke(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function Ae(){let e=s(()=>g({placeholder:`_A_SWITCH_COMPONENT_NAME_`}));return{pageTitle:s(()=>`ASwitch${e.value?` (${e.value})`:``}`)}}function je(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`default`,description:`_A_UI_PROPS_DEFAULT_DESCRIPTION_`,type:`Boolean / String / Number`,default:void 0,required:!1},{name:`default-label`,description:`_A_SWITCH_PROPS_DEFAULT_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SWITCH_DEFAULT_LABEL_`,required:!1},{name:`default-value`,description:`_A_SWITCH_PROPS_DEFAULT_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:void 0,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`false-label`,description:`_A_SWITCH_PROPS_FALSE_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SWITCH_FALSE_LABEL_`,required:!1},{name:`false-value`,description:`_A_SWITCH_PROPS_FALSE_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:!1,required:!1},{name:`full-width`,description:`_A_SWITCH_PROPS_FULL_WIDTH_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_switch_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-three-state`,description:`_A_SWITCH_PROPS_IS_THREE_STATE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-title-html`,description:`_A_GLOBAL_PROPS_IS_TITLE_HTML_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:void 0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`title`,description:`_A_GLOBAL_PROPS_TITLE_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`title-placement`,description:`_A_GLOBAL_PROPS_TITLE_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1},{name:`true-label`,description:`_A_SWITCH_PROPS_TRUE_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SWITCH_TRUE_LABEL_`,required:!1},{name:`true-value`,description:`_A_SWITCH_PROPS_TRUE_VALUE_DESCRIPTION_`,type:`Boolean / String / Number`,default:!0,required:!1}]}}function Me(){return{dataTranslate:[`_A_SWITCH_DEFAULT_LABEL_`,`_A_SWITCH_FALSE_LABEL_`,`_A_SWITCH_TRUE_LABEL_`]}}var Ne={name:`PageSwitch`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:_,PageSwitchBasic:S,PageSwitchChange:D,PageSwitchDefault:A,PageSwitchErrorIcon:F,PageSwitchErrors:B,PageSwitchHelpText:G,PageSwitchLabelDescription:X,PageSwitchLabelScreenReader:ie,PageSwitchReadonly:le,PageSwitchThreeState:me,PageSwitchTitle:ye,PageSwitchTrueFalseLabel:we,PageSwitchTrueFalseValue:Oe},setup(){let{pageTitle:e}=Ae(),{dataProps:t}=je(),{dataTranslate:n}=Me(),{dataEvents:r}=ke();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function Pe(e,t,n,r,i,s){let c=d(`a-translation`),f=d(`aloha-translation-visibility-example`),p=d(`page-switch-basic`),m=d(`page-switch-change`),h=d(`page-switch-help-text`),g=d(`page-switch-error-icon`),_=d(`page-switch-errors`),v=d(`page-switch-label-description`),y=d(`page-switch-default`),b=d(`page-switch-label-screen-reader`),x=d(`page-switch-true-false-label`),S=d(`page-switch-true-false-value`),C=d(`page-switch-three-state`),w=d(`page-switch-title`),T=d(`page-switch-readonly`),E=d(`aloha-table-props`),D=d(`aloha-table-translate`),O=d(`aloha-table-css-vars`),k=d(`aloha-page`);return u(),o(k,{"page-title":e.pageTitle},{body:l(()=>[a(c,{tag:`p`,html:`_A_SWITCH_COMPONENT_DESCRIPTION_`}),a(c,{tag:`p`,html:`_A_SWITCH_ACCESSIBILITY_`}),a(f,{"component-name":`ASwitch`,"is-field":!0}),a(p),a(m),a(h),a(g),a(_),a(v),a(y),a(b),a(x),a(S),a(C),a(w),a(T),a(E,{data:e.dataProps},null,8,[`data`]),a(E,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),a(D,{data:e.dataTranslate},null,8,[`data`]),a(O,{files:`components/ui/ASwitch`})]),_:1},8,[`page-title`])}var Fe=h(Ne,[[`render`,Pe]]);export{Fe as default};