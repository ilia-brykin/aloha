import{K as e,t,vn as n}from"./bundle.index.CltdSmtv.js";import{t as r}from"./chunk.AlohaPage.DcjjdwHy.js";import{t as i}from"./chunk.AlohaTableProps.CIpqZDdb.js";import{t as a}from"./chunk.AlohaTableTranslate.VFagO5WN.js";import{t as o}from"./chunk.AlohaTranslationVisibilityExample.CiR1IHjB.js";import{Cn as s,Ht as c,Vt as l,an as u,gn as d,ln as f,pn as p,qt as m}from"./chunk.vendor.BCS40aN7.js";import{t as h}from"./chunk.AlohaExample.DdFTMZdl.js";import{i as g,n as _,r as v,t as y}from"./chunk.TranslateAPI.CY3fkTPy.js";function b(){return{codeHtml:`<a-router-link-config
  v-model="model"
  :required="true"
  label="Aloha"
></a-router-link-config>
<div>model: {{ model }}</div>`}}function x(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigReadonly",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model = ref({
      route: "NotFoundTest",
      query: {
        key: "Aloha",
      },
    });
    
    return {
      model,
    };
  },
};`}}var S={name:`PageRouterLinkConfigBasic`,components:{AlohaExample:h,ARouterLinkConfig:e},setup(){let e=d({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,model:e}}};function C(e,t,n,r,i,a){let o=f(`a-router-link-config`),d=f(`aloha-example`);return u(),c(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:p(()=>[m(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,label:`Aloha`},null,8,[`modelValue`]),l(`div`,null,`model: `+s(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=t(S,[[`render`,C]]);function T(){return{codeHtml:`<a-router-link-config
  v-model="model"
  label="Router"
  label-description="Aloha"
></a-router-link-config>
<div>model: {{ model }}</div>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigLabelDescription",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model = ref({
      route: "NotFoundTest",
      query: {
        key: "Aloha",
      },
    });
    
    return {
      model,
    };
  },
};`}}var D={name:`PageRouterLinkConfigLabelDescription`,components:{AlohaExample:h,ARouterLinkConfig:e},setup(){let e=d({route:`NotFoundTest`,query:{key:`Aloha`}}),{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,model:e}}};function O(e,t,n,r,i,a){let o=f(`a-router-link-config`),d=f(`aloha-example`);return u(),c(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:p(()=>[m(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Router`,"label-description":`Aloha`},null,8,[`modelValue`]),l(`div`,null,`model: `+s(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var k=t(D,[[`render`,O]]);function A(){return{codeHtml:`<a-router-link-config
  :model-value="model1"
  :readonly="true"
  label="Router 1"
  readonly-default-param="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Router 2"
  readonly-default-query="-"
  readonly-default-target="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Router 3"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Router 4"
  readonly-default="-"
></a-router-link-config>
<a-router-link-config
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Router 5"
  readonly-default-route="-"
></a-router-link-config>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigReadonly",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model1 = ref({
      route: "NotFoundTest",
      param: {
        id: 123,
      },
      query: {
        key: "Aloha",
      },
      target: "_self",
    });
    const model2 = ref({
      route: "PageQuickStart",
    });
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var M={name:`PageRouterLinkConfigReadonly`,components:{AlohaExample:h,ARouterLinkConfig:e},setup(){let e=d({route:`NotFoundTest`,param:{id:123},query:{key:`Aloha`},target:`_self`}),t=d({route:`PageQuickStart`}),n=d(void 0),{codeHtml:r}=A(),{codeJs:i}=j();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function N(e,t,n,r,i,a){let o=f(`a-router-link-config`),s=f(`aloha-example`);return u(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-route`,`readonly-default-param`,`readonly-default-query`,`readonly-default-target`]},{default:p(()=>[m(o,{"model-value":e.model1,readonly:!0,label:`Router 1`,"readonly-default-param":`-`},null,8,[`model-value`]),m(o,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Router 2`,"readonly-default-query":`-`,"readonly-default-target":`-`},null,8,[`model-value`]),m(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 3`},null,8,[`model-value`]),m(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Router 4`,"readonly-default":`-`},null,8,[`model-value`]),m(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Router 5`,"readonly-default-route":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var P=t(M,[[`render`,N]]);function F(){return{codeHtml:`<a-router-link-config
  v-model="model1"
  :required="true"
  label="Select"
  type="selectRoute"
></a-router-link-config>
<div>model1: {{ model1 }}</div>
<a-router-link-config
  v-model="model2"
  :required="true"
  class="a_mt_3"
  label="Select"
  type="multiselectRoute"
></a-router-link-config>
<div>model2: {{ model2 }}</div>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ARouterLinkConfig,
} from "aloha-vue";
    
export default {
  name: "PageRouterLinkConfigType",
  components: {
    ARouterLinkConfig,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);
    
    return {
      model1,
      model2,
    };
  },
};`}}var L={name:`PageRouterLinkConfigType`,components:{AlohaExample:h,ARouterLinkConfig:e},setup(){let e=d(void 0),t=d(void 0),{codeHtml:n}=F(),{codeJs:r}=I();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function R(e,t,n,r,i,a){let o=f(`a-router-link-config`),d=f(`aloha-example`);return u(),c(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_HEADER_`,description:`_A_ROUTER_LINK_CONFIG_GROUP_READONLY_DESCRIPTION_`,props:[`type`]},{default:p(()=>[m(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,required:!0,label:`Select`,type:`selectRoute`},null,8,[`modelValue`]),l(`div`,null,`model1: `+s(e.model1),1),m(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,required:!0,label:`Select`,type:`multiselectRoute`},null,8,[`modelValue`]),l(`div`,null,`model2: `+s(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var z={name:`PageRouterLinkConfig`,components:{AlohaTranslationVisibilityExample:o,AlohaPage:r,AlohaTableProps:i,AlohaTableTranslate:a,ATranslation:n,PageRouterLinkConfigBasic:w,PageRouterLinkConfigLabelDescription:k,PageRouterLinkConfigReadonly:P,PageRouterLinkConfigType:t(L,[[`render`,R]])},setup(){let{pageTitle:e}=v(),{dataProps:t}=_(),{dataTranslate:n}=y(),{dataEvents:r}=g();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function B(e,t,n,r,i,a){let o=f(`a-translation`),s=f(`aloha-translation-visibility-example`),l=f(`page-router-link-config-basic`),d=f(`page-router-link-config-label-description`),h=f(`page-router-link-config-type`),g=f(`page-router-link-config-readonly`),_=f(`aloha-table-translate`),v=f(`aloha-page`);return u(),c(v,{"page-title":e.pageTitle},{body:p(()=>[m(o,{tag:`p`,html:`_A_ROUTER_LINK_CONFIG_COMPONENT_DESCRIPTION_`}),m(s,{"component-name":`ARouterLinkConfig`,"is-field":!0}),m(l),m(d),m(h),m(g),m(_,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var V=t(z,[[`render`,B]]);export{V as default};