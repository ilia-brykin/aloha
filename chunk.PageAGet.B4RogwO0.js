import{t as e}from"./chunk.AlohaPage.Ccbg45sq.js";import{t}from"./chunk.AlohaTableProps.BwWfUSZn.js";import{t as n}from"./chunk.AlohaExample.CvNnoriR.js";import{o as r}from"./chunk.ATable.BLiAAzY1.js";import{Sn as i,Xt as a,Yt as o,Zt as s,mn as c,nn as l,tn as u,vn as d}from"./chunk.vendor.BtQAk4eC.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as p,t as m}from"./chunk.ATranslation.BS_RhtrQ.js";function h(){return{codeHtml:`<a-get
  :data="user"
  key-label="name"
></a-get>`}}function g(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetBasic",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var _={name:`PageAGetBasic`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=h(),{codeJs:n}=g();return{codeHtml:t,codeJs:n,user:e}}};function v(e,t,n,r,o,u){let f=d(`a-get`),p=d(`aloha-example`);return c(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_GET_BASIC_DESCRIPTION_`,props:[`data`,`key-label`]},{default:i(()=>[a(`div`,null,[l(f,{data:e.user,"key-label":`name`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var y=f(_,[[`render`,v]]);function b(){return{codeHtml:`<a-get
  :data="user"
  key-label="email"
  default-value="—"
></a-get>`}}function x(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetDefaultValue",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var S={name:`PageAGetDefaultValue`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,user:e}}};function C(e,t,n,r,o,u){let f=d(`a-get`),p=d(`aloha-example`);return c(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_DEFAULT_VALUE_`,description:`_A_GET_DEFAULT_VALUE_DESCRIPTION_`,props:[`default-value`]},{default:i(()=>[a(`div`,null,[l(f,{data:e.user,"key-label":`email`,"default-value":`—`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var w=f(S,[[`render`,C]]);function T(){return{codeHtml:`<a-get
  :data="user"
  key-label="size"
  filter="fileSize"
  :filter-parameters="{ units: 'mb' }"
></a-get>`}}function E(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilter",
  components: {
    AGet,
  },
  setup() {
    const user = { size: 3145728 };

    return {
      user,
    };
  },
};`}}var D={name:`PageAGetFilter`,components:{AGet:r,AlohaExample:n},setup(){let e={size:3145728},{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,user:e}}};function O(e,t,n,r,o,u){let f=d(`a-get`),p=d(`aloha-example`);return c(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_FILTER_`,description:`_A_GET_FILTER_DESCRIPTION_`,props:[`filter`,`filter-parameters`]},{default:i(()=>[a(`div`,null,[l(f,{data:e.user,"key-label":`size`,filter:`fileSize`,"filter-parameters":{units:`mb`}},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var k=f(D,[[`render`,O]]);function A(){return{codeHtml:`<a-get
  :data="user"
  key-label="isActive"
  filter="boolean"
></a-get>
<a-get
  :data="user"
  key-label="isArchived"
  filter="boolean"
  :filter-parameters="{ trueValue: 'archived', falseValue: 'active' }"
></a-get>`}}function j(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterBoolean",
  components: {
    AGet,
  },
  setup() {
    const user = { isActive: true, isArchived: false };

    return {
      user,
    };
  },
};`}}var M={name:`PageAGetFilterBoolean`,components:{AGet:r,AlohaExample:n},setup(){let e={isActive:!0,isArchived:!1},{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,user:e}}};function N(e,t,n,r,o,f){let p=d(`a-get`),m=d(`aloha-example`);return c(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_FILTER_BOOLEAN_`,description:`_A_GET_FILTER_BOOLEAN_DESCRIPTION_`,props:[`filter`,`filter-parameters`]},{default:i(()=>[a(`div`,null,[l(p,{data:e.user,"key-label":`isActive`,filter:`boolean`},null,8,[`data`]),t[0]||=u(` / `,-1),l(p,{data:e.user,"key-label":`isArchived`,filter:`boolean`,"filter-parameters":{trueValue:`archived`,falseValue:`active`}},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var P=f(M,[[`render`,N]]);function F(){return{codeHtml:`<a-get
  :data="user"
  key-label="title"
  :filter="['upperCase', 'limitTo']"
  :filter-parameters="[undefined, { limit: 10 }]"
></a-get>
<a-get
  :data="user"
  key-label="title"
  :filter="[{ name: 'titleCase' }, { name: 'limitTo', parameters: { limit: 12 } }]"
></a-get>`}}function I(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetFilterMultiple",
  components: {
    AGet,
  },
  setup() {
    const user = { title: "aloha vue components" };

    return {
      user,
    };
  },
};`}}var L={name:`PageAGetFilterMultiple`,components:{AGet:r,AlohaExample:n},setup(){let e={title:`aloha vue components`},{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,user:e}}};function R(e,t,n,r,o,f){let p=d(`a-get`),m=d(`aloha-example`);return c(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_FILTER_MULTIPLE_`,description:`_A_GET_FILTER_MULTIPLE_DESCRIPTION_`,props:[`filter`,`filter-parameters`]},{default:i(()=>[a(`div`,null,[l(p,{data:e.user,"key-label":`title`,filter:[`upperCase`,`limitTo`],"filter-parameters":[void 0,{limit:10}]},null,8,[`data`]),t[0]||=u(` / `,-1),l(p,{data:e.user,"key-label":`title`,filter:[{name:`titleCase`},{name:`limitTo`,parameters:{limit:12}}]},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var ee=f(L,[[`render`,R]]);function z(){return{codeHtml:`<a-get :data="user" key-label="tags[1]"></a-get>
<a-get :data="user" :key-label="['tags', 0]"></a-get>`}}function B(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetPath",
  components: {
    AGet,
  },
  setup() {
    const user = { tags: ["vue", "docs"] };

    return {
      user,
    };
  },
};`}}var V={name:`PageAGetPath`,components:{AGet:r,AlohaExample:n},setup(){let e={tags:[`vue`,`docs`]},{codeHtml:t}=z(),{codeJs:n}=B();return{codeHtml:t,codeJs:n,user:e}}};function H(e,t,n,r,o,f){let p=d(`a-get`),m=d(`aloha-example`);return c(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_PATH_`,description:`_A_GET_PATH_DESCRIPTION_`,props:[`key-label`]},{default:i(()=>[a(`div`,null,[l(p,{data:e.user,"key-label":`tags[1]`},null,8,[`data`]),t[0]||=u(` / `,-1),l(p,{data:e.user,"key-label":[`tags`,0]},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var U=f(V,[[`render`,H]]);function W(){return{codeHtml:`<a-get
  :data="user"
  key-label="phone"
  default-value="—"
  :replaced-with-default="['', 0]"
></a-get>`}}function G(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetReplacedWithDefault",
  components: {
    AGet,
  },
  setup() {
    const user = { phone: "" };

    return {
      user,
    };
  },
};`}}var K={name:`PageAGetReplacedWithDefault`,components:{AGet:r,AlohaExample:n},setup(){let e={phone:``},{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,user:e}}};function q(e,t,n,r,o,u){let f=d(`a-get`),p=d(`aloha-example`);return c(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_REPLACED_WITH_DEFAULT_`,description:`_A_GET_REPLACED_WITH_DEFAULT_DESCRIPTION_`,props:[`replaced-with-default`]},{default:i(()=>[a(`div`,null,[l(f,{data:e.user,"key-label":`phone`,"default-value":`—`,"replaced-with-default":[``,0]},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var J=f(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-get
  tag="strong"
  :data="user"
  key-label="name"
></a-get>`}}function X(){return{codeJs:`import {
  AGet,
} from "aloha-vue";

export default {
  name: "PageAGetTag",
  components: {
    AGet,
  },
  setup() {
    const user = { name: "Anna" };

    return {
      user,
    };
  },
};`}}var Z={name:`PageAGetTag`,components:{AGet:r,AlohaExample:n},setup(){let e={name:`Anna`},{codeHtml:t}=Y(),{codeJs:n}=X();return{codeHtml:t,codeJs:n,user:e}}};function Q(e,t,n,r,o,u){let f=d(`a-get`),p=d(`aloha-example`);return c(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_GET_GROUP_TAG_`,description:`_A_GET_TAG_DESCRIPTION_`,props:[`tag`]},{default:i(()=>[a(`div`,null,[l(f,{tag:`strong`,data:e.user,"key-label":`name`},null,8,[`data`])])]),_:1},8,[`code-html`,`code-js`])}var $=f(Z,[[`render`,Q]]);function te(){let e=o(()=>p({placeholder:`_A_GET_COMPONENT_NAME_`}));return{pageTitle:o(()=>`AGet${e.value?` (${e.value})`:``}`)}}function ne(){return{dataProps:[{name:`data`,description:`_A_GET_PROPS_DATA_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`default-value`,description:`_A_GET_PROPS_DEFAULT_VALUE_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`filter`,description:`_A_GET_PROPS_FILTER_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`filter-parameters`,description:`_A_GET_PROPS_FILTER_PARAMETERS_DESCRIPTION_`,type:`Object / String / Number / Boolean / Array`,default:void 0,required:!1},{name:`key-label`,description:`_A_GET_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!0},{name:`replaced-with-default`,description:`_A_GET_PROPS_REPLACED_WITH_DEFAULT_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`tag`,description:`_A_GET_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1}]}}var re={name:`PageAGet`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:m,PageAGetBasic:y,PageAGetPath:U,PageAGetDefaultValue:w,PageAGetReplacedWithDefault:J,PageAGetFilter:k,PageAGetFilterBoolean:P,PageAGetFilterMultiple:ee,PageAGetTag:$},setup(){let{pageTitle:e}=te(),{dataProps:t}=ne();return{dataProps:t,pageTitle:e}}};function ie(e,t,n,r,a,o){let u=d(`a-translation`),f=d(`page-a-get-basic`),p=d(`page-a-get-path`),m=d(`page-a-get-default-value`),h=d(`page-a-get-replaced-with-default`),g=d(`page-a-get-filter`),_=d(`page-a-get-filter-boolean`),v=d(`page-a-get-filter-multiple`),y=d(`page-a-get-tag`),b=d(`aloha-table-props`),x=d(`aloha-page`);return c(),s(x,{"page-title":e.pageTitle},{body:i(()=>[l(u,{tag:`p`,html:`_A_GET_COMPONENT_DESCRIPTION_`}),l(f),l(p),l(m),l(h),l(g),l(_),l(v),l(y),l(b,{data:e.dataProps},null,8,[`data`])]),_:1},8,[`page-title`])}var ae=f(re,[[`render`,ie]]);export{ae as default};