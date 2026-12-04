import{t as e}from"./chunk.AlohaPage.Bpg6sI1Z.js";import{t}from"./chunk.AlohaTableProps.Lnek62uV.js";import{t as n}from"./chunk.AlohaTranslationVisibilityExample.cc9wXU6P.js";import{Ht as r,Tn as i,Ut as a,Wt as o,Yt as s,dn as c,hn as l,sn as u,vn as d}from"./chunk.vendor.DFTxWoSm.js";import{t as f}from"./chunk.AlohaExample.Cjbw2qbP.js";import{i as p}from"./chunk.AFieldset.ELEtIj51.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as h,t as g}from"./chunk.ATranslation.e1zgJbov.js";function _(){return{codeHtml:`<a-select-icon
  v-model="model1"
  label="Select"
  type="select"
></a-select-icon>
<div>model1: {{ model1 }}</div>
<a-select-icon
  v-model="model2"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-icon>
<div>model2: {{ model2 }}</div>`}}function v(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectIcon,
} from "aloha-vue";
    
export default {
  name: "PageValidatedJsonModeList",
  components: {
    ASelectIcon,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var y={name:`PageValidatedJsonModeJson`,components:{AlohaExample:f,AValidatedJson:p},setup(){let{codeHtml:e}=_(),{codeJs:t}=v();return{children:[{type:`text`,label:`Key`,id:`key`,required:!0},{type:`oneCheckbox`,label:`Checkbox`,id:`checkbox`},{type:`currency`,label:`Currency`,id:`currency`}],codeHtml:e,codeJs:t,model1:d({aloha1:{key:`aloha1`}}),model2:d(void 0)}}};function b(e,t,n,r,d,f){let p=c(`a-validated-json`),m=c(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`type`]},{default:l(()=>[s(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"id-prefix":`aloha4`,children:e.children,"key-id":`key`,"unique-children-ids":[`key`],label:`_A_VALIDATED_JSON_COMPONENT_LABEL_JSON_`,mode:`json`},null,8,[`modelValue`,`children`]),t[2]||=a(`div`,null,`model1:`,-1),a(`pre`,null,i(e.model1),1),s(p,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"id-prefix":`aloha5`,children:e.children,"unique-children-ids":[`key`],label:`_A_VALIDATED_JSON_COMPONENT_LABEL_JSON_`,mode:`json`},null,8,[`modelValue`,`children`]),t[3]||=a(`div`,null,`model2:`,-1),a(`pre`,null,i(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var x=m(y,[[`render`,b]]);function S(){return{codeHtml:`<a-select-icon
  v-model="model1"
  label="Select"
  type="select"
></a-select-icon>
<div>model1: {{ model1 }}</div>
<a-select-icon
  v-model="model2"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-icon>
<div>model2: {{ model2 }}</div>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectIcon,
} from "aloha-vue";
    
export default {
  name: "PageValidatedJsonModeList",
  components: {
    ASelectIcon,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var w={name:`PageValidatedJsonModeList`,components:{AlohaExample:f,AValidatedJson:p},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{children:[{type:`text`,label:`Text`,id:`text`,required:!0},{type:`oneCheckbox`,label:`Checkbox`,id:`checkbox`},{type:`currency`,label:`Currency`,id:`currency`}],codeHtml:e,codeJs:t,model1:d([{text:`Aloha1`},{text:`Aloha2`}]),model2:d(void 0)}}};function T(e,t,n,r,d,f){let p=c(`a-validated-json`),m=c(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`type`]},{default:l(()=>[s(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"id-prefix":`aloha1`,children:e.children,"unique-children-ids":[`text`],label:`_A_VALIDATED_JSON_COMPONENT_LABEL_LIST_`,mode:`list`},null,8,[`modelValue`,`children`]),t[2]||=a(`div`,null,`model1:`,-1),a(`pre`,null,i(e.model1),1),s(p,{modelValue:e.model1,"onUpdate:modelValue":t[1]||=t=>e.model1=t,"id-prefix":`aloha2`,children:e.children,readonly:!0,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_LIST_`,mode:`list`},null,8,[`modelValue`,`children`])]),_:1},8,[`code-html`,`code-js`])}var E=m(w,[[`render`,T]]);function D(){return{codeHtml:`<a-select-icon
  v-model="model1"
  label="Select"
  type="select"
></a-select-icon>
<div>model1: {{ model1 }}</div>
<a-select-icon
  v-model="model2"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-icon>
<div>model2: {{ model2 }}</div>`}}function O(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectIcon,
} from "aloha-vue";
    
export default {
  name: "PageValidatedJsonModeList",
  components: {
    ASelectIcon,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var k={name:`PageValidatedJsonModeListTyped`,components:{AlohaExample:f,AValidatedJson:p},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{children:[{type:`select`,label:`Aloha`,id:`aloha`,required:!0,data:[{label:`Foo`,value:`foo`},{label:`Bar`,value:`bar`}],keyLabel:`label`,keyId:`value`},{type:`oneCheckbox`,label:`Checkbox`,id:`checkbox`},{type:`currency`,label:`Currency`,id:`currency`}],codeHtml:e,codeJs:t,model1:d(void 0),typedChildren:{foo:[{id:`text_foo`,type:`text`,label:`Text foo`},{type:`oneCheckbox`,label:`Checkbox foo`,id:`checkbox_foo`}],bar:[{id:`text_bar`,type:`text`,label:`Text bar`}]}}}};function A(e,t,n,r,d,f){let p=c(`a-validated-json`),m=c(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`type`]},{default:l(()=>[s(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"id-prefix":`aloha1`,children:e.children,"typed-children":e.typedChildren,"unique-children-ids":[`text`],label:`_A_VALIDATED_JSON_COMPONENT_LABEL_LIST_`,mode:`list`,"typed-base-id":`aloha`},null,8,[`modelValue`,`children`,`typed-children`]),t[1]||=a(`div`,null,`model1:`,-1),a(`pre`,null,i(e.model1),1)]),_:1},8,[`code-html`,`code-js`])}var j=m(k,[[`render`,A]]);function M(){return{codeHtml:`<a-validated-json
  v-model="model"
  mode="list"
  value-key="value"
  :children="children"
  :unique-children-ids="['value']"
  element-template="{{ value }}"
/>`}}function N(){return{codeJs:`import { ref } from "vue";
import { AValidatedJson } from "aloha-vue";

export default {
  components: { AValidatedJson },
  setup() {
    const model = ref(["Aloha", "Vue"]);
    const children = [{ id: "value", type: "text", label: "_A_VALIDATED_JSON_COMPONENT_LABEL_VALUE_", required: true }];
    return { model, children };
  },
};`}}var P={name:`PageValidatedJsonModePrimitiveList`,components:{AlohaExample:f,AValidatedJson:p},setup(){let e=d([`Aloha`,`Vue`]),t=[{id:`value`,type:`text`,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_VALUE_`,required:!0}],{codeHtml:n}=M(),{codeJs:r}=N();return{children:t,codeHtml:n,codeJs:r,model:e}}};function F(e,t,n,r,d,f){let p=c(`a-validated-json`),m=c(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VALIDATED_JSON_COMPONENT_PRIMITIVE_LIST_HEADER_`,description:`_A_VALIDATED_JSON_COMPONENT_PRIMITIVE_LIST_DESCRIPTION_`,props:[`mode`,`value-key`,`children`,`unique-children-ids`]},{default:l(()=>[s(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,id:`primitive-list`,mode:`list`,"value-key":`value`,children:e.children,"unique-children-ids":[`value`],"element-template":`{{ value }}`,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_LIST_`},null,8,[`modelValue`,`children`]),a(`pre`,null,i(e.model),1),s(p,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,id:`primitive-list-readonly`,mode:`list`,"value-key":`value`,children:e.children,readonly:!0,"element-template":`{{ value }}`,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_LIST_`},null,8,[`modelValue`,`children`])]),_:1},8,[`code-html`,`code-js`])}var I=m(P,[[`render`,F]]);function L(){return{codeHtml:`<a-select-icon
  v-model="model1"
  label="Select"
  type="select"
></a-select-icon>
<div>model1: {{ model1 }}</div>
<a-select-icon
  v-model="model2"
  class="a_mt_3"
  label="Multiselect"
  type="multiselect"
></a-select-icon>
<div>model2: {{ model2 }}</div>`}}function R(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelectIcon,
} from "aloha-vue";
    
export default {
  name: "PageSelectIconBasic",
  components: {
    ASelectIcon,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      model1,
      model2,
    };
  },
};`}}var z={name:`PageValidatedJsonModeSingle`,components:{AlohaExample:f,AValidatedJson:p},setup(){let{codeHtml:e}=L(),{codeJs:t}=R();return{children:[{type:`text`,label:`Text`,id:`text`},{type:`oneCheckbox`,label:`Checkbox`,id:`checkbox`},{type:`currency`,label:`Currency`,id:`currency`},{type:`validatedJson`,mode:`single`,id:`validated_json`,children:[{type:`text`,label:`Text`,id:`text`},{type:`oneCheckbox`,label:`Checkbox`,id:`checkbox`},{type:`currency`,label:`Currency`,id:`currency`}]}],codeHtml:e,codeJs:t,model1:d(void 0),model2:d(void 0),model3:d(void 0),model4:d({text:`s`})}}};function B(e,t,n,r,d,f){let p=c(`a-validated-json`),m=c(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`type`]},{default:l(()=>[s(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"id-prefix":`aloha1`,children:e.children,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_SINGLE_`,mode:`single`},null,8,[`modelValue`,`children`]),t[4]||=a(`div`,null,`model1:`,-1),a(`pre`,null,i(e.model1),1),s(p,{class:`a_mt_5`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"id-prefix":`aloha2`,children:e.children,required:!0,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_SINGLE_`,mode:`single`},null,8,[`modelValue`,`children`]),t[5]||=a(`div`,null,`model2:`,-1),a(`pre`,null,i(e.model2),1),s(p,{class:`a_mt_5`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,"id-prefix":`aloha3`,children:e.children,"mode-options":{optionalSingleDefault:!0},label:`_A_VALIDATED_JSON_COMPONENT_LABEL_SINGLE_`,mode:`single`},null,8,[`modelValue`,`children`]),t[6]||=a(`div`,null,`model3:`,-1),a(`pre`,null,i(e.model3),1),s(p,{class:`a_mt_5`,modelValue:e.model4,"onUpdate:modelValue":t[3]||=t=>e.model4=t,"id-prefix":`aloha3`,children:e.children,label:`_A_VALIDATED_JSON_COMPONENT_LABEL_SINGLE_`,mode:`single`},null,8,[`modelValue`,`children`]),t[7]||=a(`div`,null,`model4:`,-1),a(`pre`,null,i(e.model4),1)]),_:1},8,[`code-html`,`code-js`])}var V=m(z,[[`render`,B]]);function H(){return{dataEvents:[{name:`close`,description:`_A_ALERT_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`}]}}function U(){let e=r(()=>h({placeholder:`_A_VALIDATED_JSON_COMPONENT_NAME_`}));return{pageTitle:r(()=>`AValidatedJson${e.value?` (${e.value})`:``}`)}}function W(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`alert-class`,description:`_A_ALERT_PROPS_ALERT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`alert-content-class`,description:`_A_ALERT_PROPS_ALERT_CONTENT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`btn-close-attributes`,description:`_A_ALERT_PROPS_BTN_CLOSE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`closable`,description:`_A_ALERT_PROPS_CLOSABLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`show-icon`,description:`_A_ALERT_PROPS_SHOW_ICON_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`html`,description:`_A_ALERT_PROPS_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_ALERT_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-class`,description:`_A_ALERT_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-visible`,description:`_A_ALERT_PROPS_IS_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`removeAlertOnClose`,description:`_A_ALERT_PROPS_REMOVE_ALERT_ON_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`safe-html`,description:`_A_ALERT_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_ALERT_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-close`,description:`_A_ALERT_PROPS_TEXT_CLOSE_DESCRIPTION_`,type:`String`,default:`_A_ALERT_CLOSE_`,required:!1},{name:`type`,description:`_A_ALERT_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`danger`,required:!1}]}}function G(){return{dataSlots:[{name:`default`,description:`_A_ALERT_SLOTS_DEFAULT_DESCRIPTION_`}]}}var K={name:`PageValidatedJson`,components:{AlohaTranslationVisibilityExample:n,AlohaPage:e,AlohaTableProps:t,ATranslation:g,PageValidatedJsonModeJson:x,PageValidatedJsonModeList:E,PageValidatedJsonModeListTyped:j,PageValidatedJsonModePrimitiveList:I,PageValidatedJsonModeSingle:V},setup(){let{pageTitle:e}=U(),{dataProps:t}=W(),{dataSlots:n}=G(),{dataEvents:r}=H();return{dataEvents:r,dataProps:t,dataSlots:n,pageTitle:e}}};function q(e,t,n,r,i,a){let d=c(`a-translation`),f=c(`aloha-translation-visibility-example`),p=c(`page-validated-json-mode-single`),m=c(`page-validated-json-mode-list`),h=c(`page-validated-json-mode-primitive-list`),g=c(`page-validated-json-mode-list-typed`),_=c(`page-validated-json-mode-json`),v=c(`aloha-page`);return u(),o(v,{"page-title":e.pageTitle},{body:l(()=>[s(d,{tag:`p`,html:`_A_VALIDATED_JSON_COMPONENT_DESCRIPTION_`}),s(f,{"component-name":`AValidatedJson`,"is-field":!0}),s(p),s(m),s(h),s(g),s(_)]),_:1},8,[`page-title`])}var J=m(K,[[`render`,q]]);export{J as default};