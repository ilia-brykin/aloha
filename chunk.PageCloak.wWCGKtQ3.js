import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{t as n}from"./chunk.AlohaTableTranslate.CfN_SP-e.js";import{t as r}from"./chunk.AlohaExample.CvNnoriR.js";import{Q as i}from"./chunk.ASelect.BZ3JJZPr.js";import{$t as a,Kt as o,Mn as s,Qt as c,Sn as l,Tn as u,Xt as d,Yt as f,Zt as p,mn as m,nn as h,vn as g}from"./chunk.vendor.BtQAk4eC.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{g as v}from"./chunk.AFieldset.DatYOCD5.js";import{t as y}from"./chunk.ASwitch.D8VDzDUl.js";import{l as b,t as x}from"./chunk.ATranslation.BS_RhtrQ.js";function S(){return{codeHtml:`<a-cloak
  align="left"
></a-cloak>
<a-cloak
  align="center"
></a-cloak>
<a-cloak
  align="right"
></a-cloak>`}}function C(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakAlign",
  components: {
    ACloak,
  },
};`}}var w={name:`PageCloakAlign`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}}};function T(e,t,n,r,i,a){let o=g(`a-cloak`),s=g(`aloha-example`);return m(),p(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_ALIGN_HEADER_`,description:`_A_CLOAK_GROUP_ALIGN_DESCRIPTION_`,props:[`align`]},{default:l(()=>[h(o,{align:`left`}),h(o,{align:`center`}),h(o,{align:`right`})]),_:1},8,[`code-html`,`code-js`])}var E=_(w,[[`render`,T]]);function D(){return{codeHtml:`<a-cloak></a-cloak>`}}function O(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakBasic",
  components: {
    ACloak,
  },
};`}}var k={name:`PageCloakBasic`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{codeHtml:e,codeJs:t}}};function A(e,t,n,r,i,a){let o=g(`a-cloak`),s=g(`aloha-example`);return m(),p(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:l(()=>[h(o)]),_:1},8,[`code-html`,`code-js`])}var j=_(k,[[`render`,A]]);function M(){return{codeHtml:`<a-cloak
  size="1"
></a-cloak>
<a-cloak
  size="2"
></a-cloak>
<a-cloak
  size="3"
></a-cloak>
<a-cloak
  size="4"
></a-cloak>
<a-cloak
  size="5"
></a-cloak>
<a-cloak
  size="6"
></a-cloak>
<a-cloak
  size="7"
></a-cloak>`}}function N(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakSizes",
  components: {
    ACloak,
  },
};`}}var P={name:`PageCloakSizes`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=M(),{codeJs:t}=N();return{codeHtml:e,codeJs:t}}};function F(e,t,n,r,i,a){let o=g(`a-cloak`),s=g(`aloha-example`);return m(),p(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_SIZES_HEADER_`,description:`_A_CLOAK_GROUP_SIZES_DESCRIPTION_`,props:[`size`]},{default:l(()=>[h(o,{size:`1`}),h(o,{size:`2`}),h(o,{size:`3`}),h(o,{size:`4`}),h(o,{size:`5`}),h(o,{size:`6`}),h(o,{size:`7`})]),_:1},8,[`code-html`,`code-js`])}var I=_(P,[[`render`,F]]);function L(){return{codeHtml:`<a-radio
  v-model="variant"
  :data="dataVariant"
  label="skeleton"
  :inline="true"
></a-radio>
<a-radio
  v-model="rows"
  :data="dataRows"
  label="rows"
></a-radio>
<a-switch v-model="title" label="title"></a-switch>
<a-switch v-model="avatar" label="avatar"></a-switch>
<a-switch v-model="animated" label="animated"></a-switch>

<a-cloak :skeleton="skeleton"></a-cloak>`}}function ee(){return{codeJs:`import {
  ACloak,
  ARadio,
  ASwitch,
} from "aloha-vue";
import {
  computed,
  ref,
} from "vue";

export default {
  components: {
    ACloak,
    ARadio,
    ASwitch,
  },
  setup() {
    const variant = ref("true");
    const rows = ref(1);
    const title = ref(false);
    const avatar = ref(false);
    const animated = ref(true);

    const dataVariant = [
      { value: "true", label: "true" },
      { value: "object", label: "{ ... }" },
    ];
    const dataRows = [1, 2, 3, 5].map(value => ({ value, label: \`\${ value }\` }));

    // true: one row. An object sets the props of ASkeleton.
    const skeleton = computed(() => {
      if (variant.value === "true") {
        return true;
      }
      return {
        rows: rows.value,
        title: title.value,
        avatar: avatar.value,
        animated: animated.value,
      };
    });

    return {
      animated,
      avatar,
      dataRows,
      dataVariant,
      rows,
      skeleton,
      title,
      variant,
    };
  },
};`}}var R={name:`PageCloakSkeleton`,components:{ACloak:i,AlohaExample:r,ARadio:v,ASwitch:y},setup(){let e=u(`true`),t=u(1),n=u(!1),r=u(!1),i=u(!0),a=[{value:`true`,label:`true`},{value:`object`,label:`{ ... }`}],o=[1,2,3,5].map(e=>({value:e,label:`${e}`})),s=f(()=>e.value===`true`||{rows:t.value,title:n.value,avatar:r.value,animated:i.value}),c=f(()=>JSON.stringify(s.value)),{codeHtml:l}=L(),{codeJs:d}=ee();return{animated:i,avatar:r,codeHtml:l,codeJs:d,dataRows:o,dataVariant:a,rows:t,skeleton:s,skeletonJson:c,title:n,variant:e}}},z={class:`a_d_flex a_gap_4 a_mb_3`},B={class:`a_mb_3`};function V(e,t,n,r,i,u){let f=g(`a-radio`),_=g(`a-switch`),v=g(`a-cloak`),y=g(`aloha-example`);return m(),p(y,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_CLOAK_HEADER_`,description:`_A_SKELETON_EXAMPLE_CLOAK_DESCRIPTION_`,props:[`skeleton`]},{default:l(()=>[h(f,{modelValue:e.variant,"onUpdate:modelValue":t[0]||=t=>e.variant=t,data:e.dataVariant,label:`skeleton`,inline:!0},null,8,[`modelValue`,`data`]),e.variant===`object`?(m(),a(o,{key:0},[h(f,{modelValue:e.rows,"onUpdate:modelValue":t[1]||=t=>e.rows=t,data:e.dataRows,label:`rows`,inline:!0},null,8,[`modelValue`,`data`]),d(`div`,z,[h(_,{modelValue:e.title,"onUpdate:modelValue":t[2]||=t=>e.title=t,label:`title`},null,8,[`modelValue`]),h(_,{modelValue:e.avatar,"onUpdate:modelValue":t[3]||=t=>e.avatar=t,label:`avatar`},null,8,[`modelValue`]),h(_,{modelValue:e.animated,"onUpdate:modelValue":t[4]||=t=>e.animated=t,label:`animated`},null,8,[`modelValue`])])],64)):c(``,!0),d(`pre`,B,`:skeleton="`+s(e.skeletonJson)+`"`,1),h(v,{skeleton:e.skeleton},null,8,[`skeleton`])]),_:1},8,[`code-html`,`code-js`])}var H=_(R,[[`render`,V]]);function U(){return{codeHtml:`<a-cloak
  :extra="{ number: 1 }"
  text="_PAGE_CLOAK_TEXT_{{number}}_"
></a-cloak>`}}function W(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakText",
  components: {
    ACloak,
  },
};`}}var G={name:`PageCloakText`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=U(),{codeJs:t}=W();return{codeHtml:e,codeJs:t}}};function K(e,t,n,r,i,a){let o=g(`a-cloak`),s=g(`aloha-example`);return m(),p(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_TEXT_HEADER_`,description:`_A_CLOAK_GROUP_TEXT_DESCRIPTION_`,props:[`text`,`extra`]},{default:l(()=>[h(o,{extra:{number:1},text:`_PAGE_CLOAK_TEXT_{{number}}_`})]),_:1},8,[`code-html`,`code-js`])}var q=_(G,[[`render`,K]]);function J(){return{codeHtml:`<a-cloak
  text-align="left"
></a-cloak>
<a-cloak
  text-align="right"
></a-cloak>`}}function Y(){return{codeJs:`import { 
  ACloak,
} from "aloha-vue";
    
export default {
  name: "PageCloakTextAlign",
  components: {
    ACloak,
  },
};`}}var X={name:`PageCloakTextAlign`,components:{ACloak:i,AlohaExample:r},setup(){let{codeHtml:e}=J(),{codeJs:t}=Y();return{codeHtml:e,codeJs:t}}};function Z(e,t,n,r,i,a){let o=g(`a-cloak`),s=g(`aloha-example`);return m(),p(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_CLOAK_GROUP_TEXT_ALIGN_HEADER_`,description:`_A_CLOAK_GROUP_TEXT_ALIGN_DESCRIPTION_`,props:[`text-align`]},{default:l(()=>[h(o,{"text-align":`left`}),h(o,{"text-align":`right`})]),_:1},8,[`code-html`,`code-js`])}var Q=_(X,[[`render`,Z]]);function $(){let e=f(()=>b({placeholder:`_A_CLOAK_COMPONENT_NAME_`}));return{pageTitle:f(()=>`ACloak${e.value?` (${e.value})`:``}`)}}function te(){return{dataProps:[{name:`align`,description:`_A_CLOAK_PROPS_ALIGN_DESCRIPTION_`,type:`String`,default:`center`,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`size`,description:`_A_CLOAK_PROPS_SIZE_DESCRIPTION_`,type:`String / Number`,default:`6`,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`spinner-class`,description:`_A_CLOAK_PROPS_SPINNER_CLASS_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`spinner-safe-html`,description:`_A_SPINNER_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`spinner-tag`,description:`_A_SPINNER_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`tag`,description:`_A_CLOAK_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`div`,required:!1},{name:`text`,description:`_A_CLOAK_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:`_A_CLOAK_LOADING_`,required:!1},{name:`text-align`,description:`_A_CLOAK_PROPS_TEXT_ALIGN_DESCRIPTION_`,type:`String`,default:`right`,required:!1}]}}function ne(){return{dataTranslate:[`_A_CLOAK_LOADING_`]}}var re={name:`PageCloak`,components:{AlohaPage:e,PageCloakSkeleton:H,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:x,PageCloakAlign:E,PageCloakBasic:j,PageCloakSizes:I,PageCloakText:q,PageCloakTextAlign:Q},setup(){let{pageTitle:e}=$(),{dataProps:t}=te(),{dataTranslate:n}=ne();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function ie(e,t,n,r,i,a){let o=g(`a-translation`),s=g(`page-cloak-basic`),c=g(`page-cloak-align`),u=g(`page-cloak-text-align`),d=g(`page-cloak-sizes`),f=g(`page-cloak-text`),_=g(`page-cloak-skeleton`),v=g(`aloha-table-props`),y=g(`aloha-table-translate`),b=g(`aloha-page`);return m(),p(b,{"page-title":e.pageTitle},{body:l(()=>[h(o,{tag:`p`,html:`_A_CLOAK_COMPONENT_DESCRIPTION_`}),h(s),h(c),h(u),h(d),h(f),h(_),h(v,{data:e.dataProps},null,8,[`data`]),h(y,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var ae=_(re,[[`render`,ie]]);export{ae as default};