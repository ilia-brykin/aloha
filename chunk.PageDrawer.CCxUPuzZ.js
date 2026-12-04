import{t as e}from"./chunk.AlohaPage.Bpg6sI1Z.js";import{t}from"./chunk.AlohaTableProps.Lnek62uV.js";import{t as n}from"./chunk.AlohaTableTranslate.C7Nv_Yau.js";import{Bt as r,Gt as i,Ht as a,Kt as o,Tn as s,Ut as c,Wt as l,Yt as u,dn as d,hn as f,ln as p,sn as m,vn as h}from"./chunk.vendor.DFTxWoSm.js";import{t as g}from"./chunk.AlohaExample.Cjbw2qbP.js";import{t as _}from"./chunk.AButton.CYy2FK60.js";import{t as v}from"./chunk.ADrawer.yBlPlNqh.js";import{l as y,t as b}from"./chunk.ATranslation.e1zgJbov.js";import{t as x}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{o as S}from"./chunk.AFieldset.ELEtIj51.js";import{n as C,t as w}from"./chunk.SlotsAPI.CPZUG_SW.js";import{t as T}from"./chunk.TranslateAPI.mLehtU2h.js";function E(){return{codeHtml:`<a-button
  id="btn_drawer_right"
  class="a_btn a_btn_primary"
  text="_A_DRAWER_BTN_OPEN_RIGHT_"
  @click="openDrawer('right')"
/>
<a-button
  id="btn_drawer_left"
  class="a_btn a_btn_secondary"
  text="_A_DRAWER_BTN_OPEN_LEFT_"
  @click="openDrawer('left')"
/>

<a-drawer
  v-if="placement"
  :placement="placement"
  :selector-close-ids="\`btn_drawer_\${ placement }\`"
  :close="closeDrawer"
  header-text="_A_DRAWER_COMPONENT_NAME_"
>
  <template v-slot:modalBody>
    <a-translation
      tag="p"
      text="_A_DRAWER_EXAMPLE_BODY_"
    />
  </template>
</a-drawer>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ADrawer,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ADrawer,
    ATranslation,
  },
  setup() {
    // undefined: closed, "right" or "left": open at this edge
    const placement = ref(undefined);

    const openDrawer = value => {
      placement.value = value;
    };

    const closeDrawer = () => {
      placement.value = undefined;
    };

    return {
      closeDrawer,
      openDrawer,
      placement,
    };
  },
};`}}var O={name:`PageDrawerBasic`,components:{AButton:_,ADrawer:v,AlohaExample:g,ATranslation:b},setup(){let{codeHtml:e}=E(),{codeJs:t}=D(),n=h(void 0);return{closeDrawer:()=>{n.value=void 0},codeHtml:e,codeJs:t,openDrawer:e=>{n.value=e},placement:n}}},k={class:`a_d_flex a_gap_2 a_flex_wrap`};function A(e,t,n,r,a,o){let s=d(`a-button`),p=d(`a-translation`),h=d(`a-drawer`),g=d(`aloha-example`);return m(),l(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_DRAWER_BASIC_DESCRIPTION_`,props:[`placement`,`selector-close-ids`]},{default:f(()=>[c(`div`,k,[u(s,{class:`a_btn a_btn_primary`,id:`btn_drawer_right`,text:`_A_DRAWER_BTN_OPEN_RIGHT_`,onClick:t[0]||=t=>e.openDrawer(`right`)}),u(s,{class:`a_btn a_btn_secondary`,id:`btn_drawer_left`,text:`_A_DRAWER_BTN_OPEN_LEFT_`,onClick:t[1]||=t=>e.openDrawer(`left`)})]),e.placement?(m(),l(h,{key:0,placement:e.placement,"selector-close-ids":`btn_drawer_${e.placement}`,close:e.closeDrawer,"header-text":`_A_DRAWER_COMPONENT_NAME_`},{modalBody:f(()=>[u(p,{tag:`p`,text:`_A_DRAWER_EXAMPLE_BODY_`})]),_:1},8,[`placement`,`selector-close-ids`,`close`])):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var j=x(O,[[`render`,A]]);function M(){return{codeHtml:`<a-button
  id="btn_drawer_form"
  class="a_btn a_btn_primary"
  text="_A_DRAWER_BTN_EDIT_"
  @click="openDrawer"
/>

<a-drawer
  v-if="isDrawerVisible"
  selector-close-ids="btn_drawer_form"
  :close="closeDrawer"
  :save="save"
  :is-footer-sticky="true"
  header-text="_A_DRAWER_FORM_HEADER_"
>
  <template v-slot:modalBody>
    <a-form
      v-model="modelLocal"
      :data="dataForm"
    />
  </template>
</a-drawer>

<pre>{{ model }}</pre>`}}function N(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ADrawer,
  AForm,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ADrawer,
    AForm,
  },
  setup() {
    const dataForm = [
      { type: "text", id: "name", label: "_A_FORM_EXAMPLE_NAME_", required: true },
      { type: "email", id: "email", label: "_A_FORM_EXAMPLE_EMAIL_" },
      {
        type: "select",
        id: "country",
        label: "_A_FORM_EXAMPLE_COUNTRY_",
        data: [
          { label: "Deutschland", value: "de" },
          { label: "France", value: "fr" },
          { label: "Italia", value: "it" },
        ],
      },
      { type: "switch", id: "notifications", label: "_A_FORM_EXAMPLE_NOTIFICATIONS_" },
      { type: "textarea", id: "notes", label: "_A_FORM_EXAMPLE_NOTES_" },
    ];
    const model = ref({
      name: "Aloha",
      email: "aloha@example.com",
      country: "de",
      notifications: true,
      notes: "",
    });
    // the form edits a copy, so "Cancel" does not change the model
    const modelLocal = ref({});
    const isDrawerVisible = ref(false);

    const openDrawer = () => {
      modelLocal.value = { ...model.value };
      isDrawerVisible.value = true;
    };

    const closeDrawer = () => {
      isDrawerVisible.value = false;
    };

    const save = () => {
      model.value = { ...modelLocal.value };
      closeDrawer();
    };

    return {
      closeDrawer,
      dataForm,
      isDrawerVisible,
      model,
      modelLocal,
      openDrawer,
      save,
    };
  },
};`}}var P={name:`PageDrawerForm`,components:{AButton:_,ADrawer:v,AForm:S,AlohaExample:g},setup(){let{codeHtml:e}=M(),{codeJs:t}=N(),n=[{type:`text`,id:`name`,label:`_A_FORM_EXAMPLE_NAME_`,required:!0},{type:`email`,id:`email`,label:`_A_FORM_EXAMPLE_EMAIL_`},{type:`select`,id:`country`,label:`_A_FORM_EXAMPLE_COUNTRY_`,data:[{label:`Deutschland`,value:`de`},{label:`France`,value:`fr`},{label:`Italia`,value:`it`}]},{type:`switch`,id:`notifications`,label:`_A_FORM_EXAMPLE_NOTIFICATIONS_`},{type:`textarea`,id:`notes`,label:`_A_FORM_EXAMPLE_NOTES_`}],r=h({name:`Aloha`,email:`aloha@example.com`,country:`de`,notifications:!0,notes:``}),i=h({}),a=h(!1),o=()=>{i.value={...r.value},a.value=!0},s=()=>{a.value=!1};return{closeDrawer:s,codeHtml:e,codeJs:t,dataForm:n,isDrawerVisible:a,model:r,modelLocal:i,openDrawer:o,save:()=>{r.value={...i.value},s()}}}},F={class:`a_mt_3`};function I(e,t,n,r,a,o){let p=d(`a-button`),h=d(`a-form`),g=d(`a-drawer`),_=d(`aloha-example`);return m(),l(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DRAWER_FORM_HEADER_`,description:`_A_DRAWER_FORM_DESCRIPTION_`,props:[`save`,`is-footer-sticky`]},{default:f(()=>[u(p,{class:`a_btn a_btn_primary`,id:`btn_drawer_form`,text:`_A_DRAWER_BTN_EDIT_`,onClick:e.openDrawer},null,8,[`onClick`]),e.isDrawerVisible?(m(),l(g,{key:0,"selector-close-ids":`btn_drawer_form`,close:e.closeDrawer,save:e.save,"is-footer-sticky":!0,"header-text":`_A_DRAWER_FORM_HEADER_`},{modalBody:f(()=>[u(h,{modelValue:e.modelLocal,"onUpdate:modelValue":t[0]||=t=>e.modelLocal=t,data:e.dataForm},null,8,[`modelValue`,`data`])]),_:1},8,[`close`,`save`])):i(``,!0),c(`pre`,F,s(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var L=x(P,[[`render`,I]]);function R(){return{codeHtml:`<!-- width: small 300px, default 400px, large 600px, xl 900px; the whole width on a narrow window -->
<a-drawer
  v-if="isDrawerVisible"
  size="large"
  :close="closeDrawer"
  header-text="Aloha"
>
  <template v-slot:modalBody>...</template>
</a-drawer>`}}function z(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADrawer,
} from "aloha-vue";

export default {
  components: {
    ADrawer,
  },
  setup() {
    const isDrawerVisible = ref(false);

    const closeDrawer = () => {
      isDrawerVisible.value = false;
    };

    return {
      closeDrawer,
      isDrawerVisible,
    };
  },
};`}}var B={name:`PageDrawerSizes`,components:{AButton:_,ADrawer:v,AlohaExample:g,ATranslation:b},setup(){let{codeHtml:e}=R(),{codeJs:t}=z(),n=[`small`,`default`,`large`,`xl`],r=h(void 0);return{closeDrawer:()=>{r.value=void 0},codeHtml:e,codeJs:t,openDrawer:e=>{r.value=e},size:r,sizes:n}}},V={class:`a_btn_group`,role:`group`};function H(e,t,n,a,s,h){let g=d(`a-button`),_=d(`a-translation`),v=d(`a-drawer`),y=d(`aloha-example`);return m(),l(y,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_DRAWER_SIZES_HEADER_`,description:`_A_DRAWER_SIZES_DESCRIPTION_`,props:[`size`]},{default:f(()=>[c(`div`,V,[(m(!0),o(r,null,p(e.sizes,t=>(m(),l(g,{class:`a_btn a_btn_outline_secondary`,id:`btn_drawer_size_${t}`,key:t,text:t,onClick:n=>e.openDrawer(t)},null,8,[`id`,`text`,`onClick`]))),128))]),e.size?(m(),l(v,{key:0,size:e.size==="default"?void 0:e.size,"selector-close-ids":`btn_drawer_size_${e.size}`,close:e.closeDrawer,"header-text":`size: ${e.size}`},{modalBody:f(()=>[u(_,{tag:`p`,text:`_A_DRAWER_EXAMPLE_BODY_`})]),_:1},8,[`size`,`selector-close-ids`,`close`,`header-text`])):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var U=x(B,[[`render`,H]]);function W(){let e=a(()=>y({placeholder:`_A_DRAWER_COMPONENT_NAME_`}));return{pageTitle:a(()=>`ADrawer${e.value?` (${e.value})`:``}`)}}function G(){let{dataProps:e}=C();return{dataProps:[...e,{name:`placement`,description:`_A_DRAWER_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`"right"`,required:!1}].sort((e,t)=>e.name.localeCompare(t.name))}}var K={name:`PageDrawer`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:b,PageDrawerBasic:j,PageDrawerForm:L,PageDrawerSizes:U},setup(){let{pageTitle:e}=W(),{dataProps:t}=G(),{dataSlots:n}=w(),{dataTranslate:r}=T();return{dataProps:t,dataSlots:n,dataTranslate:r,pageTitle:e}}};function q(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`page-drawer-basic`),c=d(`page-drawer-sizes`),p=d(`page-drawer-form`),h=d(`aloha-table-props`),g=d(`aloha-table-translate`),_=d(`aloha-table-css-vars`),v=d(`aloha-page`);return m(),l(v,{"page-title":e.pageTitle},{body:f(()=>[u(o,{tag:`p`,html:`_A_DRAWER_COMPONENT_DESCRIPTION_`}),u(s),u(c),u(p),u(h,{data:e.dataProps},null,8,[`data`]),u(h,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),u(g,{data:e.dataTranslate},null,8,[`data`]),u(_,{files:`components/ADrawer`})]),_:1},8,[`page-title`])}var J=x(K,[[`render`,q]]);export{J as default};