import{n as e,t}from"./chunk.AlohaPage.C6foIcTe.js";import{t as n}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as r}from"./chunk.AlohaTableTranslate.DY_aX_us.js";import{t as i}from"./chunk.AlohaExample.CgeyHRVA.js";import{Jt as a,Kt as o,Qt as s,Xt as c,Yt as l,_n as u,hn as d,jn as f,kn as p,pn as m,tn as h,wn as g,xn as _}from"./chunk.vendor.DfDYYihs.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as y,t as ee}from"./chunk.ATranslation.D4jANxcB.js";function b(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_basic"
  scroll-container="#scroll_menu_basic"
  selector="h4"
></a-scroll-menu>`}}function x(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuBasic",
  components: {
    AScrollMenu,
  },
};`}}var S={name:`PageScrollMenuBasic`,components:{AlohaExample:i,AScrollMenu:e},setup(){let{codeHtml:e}=b(),{codeJs:t}=x();return{codeHtml:e,codeJs:t}}},C={class:`a_d_flex a_gap_3`},w={id:`scroll_menu_basic`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function T(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:_(()=>[l(`div`,C,[l(`div`,w,[t[0]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_basic`,"scroll-container":`#scroll_menu_basic`,selector:`h4`})])]),_:1},8,[`code-html`,`code-js`])}var E=v(S,[[`render`,T]]);function D(){return{codeHtml:`<div
  id="scroll_menu_divider"
  style="height: 14rem; overflow: auto; position: relative;"
>
  <h4 id="scroll_menu_divider_1">Section 1</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_2">Section 2</h4>
  <p>…</p>
  <hr>
  <h4 id="scroll_menu_divider_3">Props</h4>
  <p>…</p>
  <h4 id="scroll_menu_divider_4">Events</h4>
  <p>…</p>
</div>
<a-scroll-menu
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  selector="h4"
  selector-divider="hr"
></a-scroll-menu>

<a-scroll-menu
  :items="items"
  container="#scroll_menu_divider"
  scroll-container="#scroll_menu_divider"
  title="items"
></a-scroll-menu>`}}function O(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuDivider",
  components: {
    AScrollMenu,
  },
  setup() {
    const items = [
      { id: "scroll_menu_divider_1", label: "Section 1" },
      { id: "scroll_menu_divider_2", label: "Section 2" },
      { divider: true },
      { id: "scroll_menu_divider_3", label: "Props" },
      { id: "scroll_menu_divider_4", label: "Events" },
    ];

    return {
      items,
    };
  },
};`}}var k={name:`PageScrollMenuDivider`,components:{AlohaExample:i,AScrollMenu:e},setup(){let e=[{id:`scroll_menu_divider_1`,label:`Section 1`},{id:`scroll_menu_divider_2`,label:`Section 2`},{divider:!0},{id:`scroll_menu_divider_3`,label:`Props`},{id:`scroll_menu_divider_4`,label:`Events`}],{codeHtml:t}=D(),{codeJs:n}=O();return{codeHtml:t,codeJs:n,items:e}}},A={class:`a_d_flex a_gap_3`},j={id:`scroll_menu_divider`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function M(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_DIVIDER_`,description:`_A_SCROLL_MENU_GROUP_DIVIDER_DESCRIPTION_`,props:[`selector-divider`,`items`]},{default:_(()=>[l(`div`,A,[l(`div`,j,[t[0]||=l(`h4`,{id:`scroll_menu_divider_1`},`Section 1`,-1),(m(),s(o,null,d(4,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,{id:`scroll_menu_divider_2`},`Section 2`,-1),(m(),s(o,null,d(4,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`hr`,null,null,-1),t[3]||=l(`h4`,{id:`scroll_menu_divider_3`},`Props`,-1),(m(),s(o,null,d(4,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[4]||=l(`h4`,{id:`scroll_menu_divider_4`},`Events`,-1),(m(),s(o,null,d(4,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_divider`,"scroll-container":`#scroll_menu_divider`,selector:`h4`,"selector-divider":`hr`}),h(f,{items:e.items,container:`#scroll_menu_divider`,"scroll-container":`#scroll_menu_divider`,title:`items`},null,8,[`items`])])]),_:1},8,[`code-html`,`code-js`])}var N=v(k,[[`render`,M]]);function P(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_items"
  scroll-container="#scroll_menu_items"
  :items="items"
></a-scroll-menu>`}}function F(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuItems",
  components: {
    AScrollMenu,
  },
};`}}var I={name:`PageScrollMenuItems`,components:{AlohaExample:i,AScrollMenu:e},setup(){let e=[{id:`items_1`,label:`First`,level:1},{id:`items_2`,label:`Second`,level:1},{id:`items_3`,label:`Third`,level:2}],{codeHtml:t}=P(),{codeJs:n}=F();return{items:e,codeHtml:t,codeJs:n}}},L={class:`a_d_flex a_gap_3`},R={id:`scroll_menu_items`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function z(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_ITEMS_`},{default:_(()=>[l(`div`,L,[l(`div`,R,[t[0]||=l(`h4`,{id:`items_1`},`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,{id:`items_2`},`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,{id:`items_3`},`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_items`,"scroll-container":`#scroll_menu_items`,items:e.items},null,8,[`items`])])]),_:1},8,[`code-html`,`code-js`])}var te=v(I,[[`render`,z]]);function B(){return{codeHtml:`<a-scroll-menu
  v-model="activeId"
  container="#scroll_menu_model"
  scroll-container="#scroll_menu_model"
  selector="h4"
></a-scroll-menu>`}}function V(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuModelValue",
  components: {
    AScrollMenu,
  },
};`}}var H={name:`PageScrollMenuModelValue`,components:{AlohaExample:i,AScrollMenu:e},setup(){let e=g(),{codeHtml:t}=B(),{codeJs:n}=V();return{activeId:e,codeHtml:t,codeJs:n}}},U={class:`a_d_flex a_gap_3`},W={id:`scroll_menu_model`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}};function G(e,t,n,r,i,a){let f=u(`a-scroll-menu`),p=u(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_MODEL_VALUE_`},{default:_(()=>[l(`div`,U,[l(`div`,W,[t[1]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[3]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(f,{container:`#scroll_menu_model`,"scroll-container":`#scroll_menu_model`,modelValue:e.activeId,"onUpdate:modelValue":t[0]||=t=>e.activeId=t,selector:`h4`},null,8,[`modelValue`])])]),_:1},8,[`code-html`,`code-js`])}var K=v(H,[[`render`,G]]);function q(){return{codeHtml:`<a-scroll-menu
  container="#scroll_menu_slot"
  scroll-container="#scroll_menu_slot"
  selector="h4"
>
  <template v-slot:item="{ item, isActive, onClick }">
    <a :href="\`#\${ item.id }\`" @click="onClick">{{ item.label }}</a>
  </template>
</a-scroll-menu>`}}function J(){return{codeJs:`import {
  AScrollMenu,
} from "aloha-vue";

export default {
  name: "PageScrollMenuSlotItem",
  components: {
    AScrollMenu,
  },
};`}}var Y={name:`PageScrollMenuSlotItem`,components:{AlohaExample:i,AScrollMenu:e},setup(){let{codeHtml:e}=q(),{codeJs:t}=J();return{codeHtml:e,codeJs:t}}},X={class:`a_d_flex a_gap_3`},Z={id:`scroll_menu_slot`,style:{height:`14rem`,overflow:`auto`,flex:`1 1 auto`,position:`relative`}},Q=[`href`,`onClick`];function ne(e,t,n,r,i,a){let g=u(`a-scroll-menu`),v=u(`aloha-example`);return m(),c(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SCROLL_MENU_GROUP_SLOT_ITEM_`},{default:_(()=>[l(`div`,X,[l(`div`,Z,[t[0]||=l(`h4`,null,`Section 1`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[1]||=l(`h4`,null,`Section 2`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64)),t[2]||=l(`h4`,null,`Section 3`,-1),(m(),s(o,null,d(6,e=>l(`p`,{key:e},`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),64))]),h(g,{container:`#scroll_menu_slot`,"scroll-container":`#scroll_menu_slot`,selector:`h4`},{item:_(({item:e,isActive:t,onClick:n})=>[l(`a`,{href:`#${e.id}`,class:p(t?`a_fw_bold`:``),onClick:n},f(t?`→ `:``)+f(e.label),11,Q)]),_:1})])]),_:1},8,[`code-html`,`code-js`])}var re=v(Y,[[`render`,ne]]);function ie(){return{dataEvents:[{name:`click`,description:`_A_SCROLL_MENU_EVENTS_CLICK_DESCRIPTION_`,type:`Function`},{name:`itemsChange`,description:`_A_SCROLL_MENU_EVENTS_ITEMS_CHANGE_DESCRIPTION_`,type:`Function`},{name:`update:modelValue`,description:`_A_SCROLL_MENU_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`}]}}function ae(){return{dataExposes:[{name:`activeId`,description:`_A_SCROLL_MENU_EXPOSES_ACTIVE_ID_DESCRIPTION_`,type:`Object`},{name:`refresh`,description:`_A_SCROLL_MENU_EXPOSES_REFRESH_DESCRIPTION_`,type:`Function`},{name:`scrollTo`,description:`_A_SCROLL_MENU_EXPOSES_SCROLL_TO_DESCRIPTION_`,type:`Function`}]}}function oe(){let e=a(()=>y({placeholder:`_A_SCROLL_MENU_COMPONENT_NAME_`}));return{pageTitle:a(()=>`AScrollMenu${e.value?` (${e.value})`:``}`)}}function $(){return{dataProps:[{name:`aria-label`,description:`_A_SCROLL_MENU_PROPS_ARIA_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SCROLL_MENU_ARIA_LABEL_`,required:!1},{name:`container`,description:`_A_SCROLL_MENU_PROPS_CONTAINER_DESCRIPTION_`,type:`String / Object`,default:`#main`,required:!1},{name:`debounce`,description:`_A_SCROLL_MENU_PROPS_DEBOUNCE_DESCRIPTION_`,type:`Number`,default:`100`,required:!1},{name:`is-focus-after-click`,description:`_A_SCROLL_MENU_PROPS_IS_FOCUS_AFTER_CLICK_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`is-hash-update`,description:`_A_SCROLL_MENU_PROPS_IS_HASH_UPDATE_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`items`,description:`_A_SCROLL_MENU_PROPS_ITEMS_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`min-items`,description:`_A_SCROLL_MENU_PROPS_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:`2`,required:!1},{name:`model-value`,description:`_A_SCROLL_MENU_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`offset`,description:`_A_SCROLL_MENU_PROPS_OFFSET_DESCRIPTION_`,type:`Number`,default:`0`,required:!1},{name:`scroll-behavior`,description:`_A_SCROLL_MENU_PROPS_SCROLL_BEHAVIOR_DESCRIPTION_`,type:`String`,default:`smooth`,required:!1},{name:`scroll-container`,description:`_A_SCROLL_MENU_PROPS_SCROLL_CONTAINER_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`selector`,description:`_A_SCROLL_MENU_PROPS_SELECTOR_DESCRIPTION_`,type:`String`,default:`h2, h3`,required:!1},{name:`selector-divider`,description:`_A_SCROLL_MENU_PROPS_SELECTOR_DIVIDER_DESCRIPTION_`,type:`String`,default:void 0,required:!1,since:`3.0.0`},{name:`title`,description:`_A_SCROLL_MENU_PROPS_TITLE_DESCRIPTION_`,type:`String`,default:`_A_SCROLL_MENU_TITLE_`,required:!1}]}}function se(){return{dataSlots:[{name:`item`,description:`_A_SCROLL_MENU_SLOT_ITEM_DESCRIPTION_`},{name:`title`,description:`_A_SCROLL_MENU_SLOT_TITLE_DESCRIPTION_`}]}}function ce(){return{dataTranslate:[`_A_SCROLL_MENU_ARIA_LABEL_`,`_A_SCROLL_MENU_TITLE_`]}}var le={name:`PageScrollMenu`,components:{AlohaPage:t,AlohaTableProps:n,AlohaTableTranslate:r,ATranslation:ee,PageScrollMenuBasic:E,PageScrollMenuDivider:N,PageScrollMenuItems:te,PageScrollMenuModelValue:K,PageScrollMenuSlotItem:re},setup(){let{dataEvents:e}=ie(),{dataExposes:t}=ae(),{pageTitle:n}=oe(),{dataProps:r}=$(),{dataSlots:i}=se(),{dataTranslate:a}=ce();return{dataEvents:e,dataExposes:t,dataProps:r,dataSlots:i,dataTranslate:a,pageTitle:n}}};function ue(e,t,n,r,i,a){let o=u(`a-translation`),s=u(`page-scroll-menu-basic`),l=u(`page-scroll-menu-items`),d=u(`page-scroll-menu-model-value`),f=u(`page-scroll-menu-slot-item`),p=u(`page-scroll-menu-divider`),g=u(`aloha-table-props`),v=u(`aloha-table-translate`),y=u(`aloha-page`);return m(),c(y,{"page-title":e.pageTitle},{body:_(()=>[h(o,{tag:`p`,html:`_A_SCROLL_MENU_COMPONENT_DESCRIPTION_`}),h(s),h(l),h(d),h(f),h(p),h(g,{data:e.dataProps},null,8,[`data`]),h(g,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),h(g,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),h(g,{"table-label":`Exposes`,data:e.dataExposes,columns:[`name`,`type`,`description`]},null,8,[`data`]),h(v,{data:e.dataTranslate},null,8,[`data`])]),_:1},8,[`page-title`])}var de=v(le,[[`render`,ue]]);export{de as default};