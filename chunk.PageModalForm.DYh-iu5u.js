import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{$t as n,Mn as r,Qt as i,Sn as a,Tn as o,Xt as s,Yt as c,Zt as l,mn as u,nn as d,un as f,vn as p}from"./chunk.vendor.BtQAk4eC.js";import{t as m}from"./chunk.AlohaExample.CvNnoriR.js";import{t as h}from"./chunk.AButton.Zqif4C8n.js";import{a as g}from"./chunk.AFieldset.DatYOCD5.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.BS_RhtrQ.js";import{n as b,r as ee,t as x}from"./chunk.SlotsAPI.CvmKxOcW.js";import{n as S,t as C}from"./chunk.SlotsAPI.CPZUG_SW.js";function w(){return{codeHtml:`<a-button
  id="btn_modal_form_columns"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal-form
  v-if="isModalVisible"
  selector-close-ids="btn_modal_form_columns"
  v-model="model"
  :data-form="dataForm"
  :close="closeModal"
  :is-save-button-hide="true"
  header-text="_A_MODAL_FORM_COLUMNS_HEADER_"
  size="large"
  class-columns="a_columns a_columns_count_12 a_columns_gap_3"
  class-column-default="a_column a_column_6 a_column_12_touch"
/>
<pre>{{ model }}</pre>`}}function T(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModalForm,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModalForm,
  },
  setup() {
    const model = ref({ name: "Aloha", email: "aloha@example.com", notes: "" });
    const dataForm = [
      {
        type: "text",
        id: "name",
        label: "_A_FORM_EXAMPLE_NAME_",
      },
      {
        type: "email",
        id: "email",
        label: "_A_FORM_EXAMPLE_EMAIL_",
      },
      {
        type: "textarea",
        id: "notes",
        label: "_A_FORM_EXAMPLE_NOTES_",
        classColumn: "a_column a_column_12",
      },
    ];
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      dataForm,
      isModalVisible,
      model,
      openModal,
    };
  },
};`}}var E={name:`PageModalFormColumns`,components:{AButton:h,AlohaExample:m,AModalForm:g},setup(){let{codeHtml:e}=w(),{codeJs:t}=T(),n=o({name:`Aloha`,email:`aloha@example.com`,notes:``}),r=[{type:`text`,id:`name`,label:`_A_FORM_EXAMPLE_NAME_`},{type:`email`,id:`email`,label:`_A_FORM_EXAMPLE_EMAIL_`},{type:`textarea`,id:`notes`,label:`_A_FORM_EXAMPLE_NOTES_`,classColumn:`a_column a_column_12`}],i=o(!1);return{closeModal:()=>{i.value=!1},dataForm:r,isModalVisible:i,model:n,openModal:()=>{i.value=!0},codeHtml:e,codeJs:t}}};function D(e,t,n,o,c,f){let m=p(`a-button`),h=p(`a-modal-form`),g=p(`aloha-example`);return u(),l(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_FORM_COLUMNS_HEADER_`,description:`_A_MODAL_FORM_COLUMNS_DESCRIPTION_`,props:[`class-columns`,`class-column-default`]},{default:a(()=>[d(m,{class:`a_btn a_btn_primary`,id:`btn_modal_form_columns`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(u(),l(h,{key:0,"selector-close-ids":`btn_modal_form_columns`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"data-form":e.dataForm,close:e.closeModal,"is-save-button-hide":!0,"header-text":`_A_MODAL_FORM_COLUMNS_HEADER_`,size:`large`,"class-columns":`a_columns a_columns_count_12 a_columns_gap_3`,"class-column-default":`a_column a_column_6 a_column_12_touch`},null,8,[`modelValue`,`data-form`,`close`])):i(``,!0),s(`pre`,null,r(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var O=_(E,[[`render`,D]]);function k(){return{codeHtml:`<a-button
  id="btn_modal_form_delete"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal-form
  v-if="isModalVisible"
  selector-close-ids="btn_modal_form_delete"
  v-model="model"
  :data-form="dataForm"
  :close="closeModal"
  :save="save"
  header-text="_A_MODAL_FORM_DELETE_HEADER_"
  size="large"
  class-columns="a_columns a_columns_count_12 a_columns_gap_3"
  class-column-default="a_column a_column_6 a_column_12_mobile"
>
  <template v-slot:modalFooterPrepend>
    <a-button
      class="a_btn a_btn_outline_danger"
      text="_A_MODAL_FORM_EXAMPLE_BTN_DELETE_"
      @click="remove"
    />
  </template>
</a-modal-form>

<a-translation
  v-if="status"
  class="a_mt_3"
  tag="p"
  role="status"
  :text="status"
/>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModalForm,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModalForm,
    ATranslation,
  },
  setup() {
    const model = ref({
      title: "Release 3.0",
      priority: "high",
      period: undefined,
      hours: 8,
      progress: 40,
      done: false,
    });
    const status = ref(undefined);
    const dataForm = [
      {
        type: "text",
        id: "title",
        label: "_A_FORM_EXAMPLE_TITLE_",
        required: true,
      },
      {
        type: "select",
        id: "priority",
        label: "_A_MODAL_FORM_EXAMPLE_PRIORITY_",
        data: [
          { label: "_A_MODAL_FORM_EXAMPLE_PRIORITY_LOW_", value: "low" },
          { label: "_A_MODAL_FORM_EXAMPLE_PRIORITY_MEDIUM_", value: "medium" },
          { label: "_A_MODAL_FORM_EXAMPLE_PRIORITY_HIGH_", value: "high" },
        ],
      },
      {
        type: "dateRange",
        id: "period",
        label: "_A_FORM_EXAMPLE_PERIOD_",
        classColumn: "a_column a_column_12",
      },
      {
        type: "integerNonNegative",
        id: "hours",
        label: "_A_MODAL_FORM_EXAMPLE_HOURS_",
      },
      {
        type: "slider",
        id: "progress",
        label: "_A_MODAL_FORM_EXAMPLE_PROGRESS_",
        step: 10,
      },
      {
        type: "oneCheckbox",
        id: "done",
        label: "_A_MODAL_FORM_EXAMPLE_DONE_",
        classColumn: "a_column a_column_12",
      },
    ];
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    const save = () => {
      status.value = "_A_MODAL_FORM_EXAMPLE_STATUS_SAVED_";
      closeModal();
    };

    const remove = () => {
      status.value = "_A_MODAL_FORM_EXAMPLE_STATUS_DELETED_";
      closeModal();
    };

    return {
      closeModal,
      dataForm,
      isModalVisible,
      model,
      openModal,
      remove,
      save,
      status,
    };
  },
};`}}var j={name:`PageModalFormDelete`,components:{AButton:h,AlohaExample:m,AModalForm:g,ATranslation:y},setup(){let{codeHtml:e}=k(),{codeJs:t}=A(),n=o({title:`Release 3.0`,priority:`high`,period:void 0,hours:8,progress:40,done:!1}),r=o(void 0),i=[{type:`text`,id:`title`,label:`_A_FORM_EXAMPLE_TITLE_`,required:!0},{type:`select`,id:`priority`,label:`_A_MODAL_FORM_EXAMPLE_PRIORITY_`,data:[{label:`_A_MODAL_FORM_EXAMPLE_PRIORITY_LOW_`,value:`low`},{label:`_A_MODAL_FORM_EXAMPLE_PRIORITY_MEDIUM_`,value:`medium`},{label:`_A_MODAL_FORM_EXAMPLE_PRIORITY_HIGH_`,value:`high`}]},{type:`dateRange`,id:`period`,label:`_A_FORM_EXAMPLE_PERIOD_`,classColumn:`a_column a_column_12`},{type:`integerNonNegative`,id:`hours`,label:`_A_MODAL_FORM_EXAMPLE_HOURS_`},{type:`slider`,id:`progress`,label:`_A_MODAL_FORM_EXAMPLE_PROGRESS_`,step:10},{type:`oneCheckbox`,id:`done`,label:`_A_MODAL_FORM_EXAMPLE_DONE_`,classColumn:`a_column a_column_12`}],a=o(!1),s=()=>{a.value=!0},c=()=>{a.value=!1};return{closeModal:c,codeHtml:e,codeJs:t,dataForm:i,isModalVisible:a,model:n,openModal:s,remove:()=>{r.value=`_A_MODAL_FORM_EXAMPLE_STATUS_DELETED_`,c()},save:()=>{r.value=`_A_MODAL_FORM_EXAMPLE_STATUS_SAVED_`,c()},status:r}}};function M(e,t,n,r,o,s){let c=p(`a-button`),f=p(`a-modal-form`),m=p(`a-translation`),h=p(`aloha-example`);return u(),l(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_FORM_DELETE_HEADER_`,description:`_A_MODAL_FORM_DELETE_DESCRIPTION_`,props:[`save`,`size`]},{default:a(()=>[d(c,{class:`a_btn a_btn_primary`,id:`btn_modal_form_delete`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(u(),l(f,{key:0,"selector-close-ids":`btn_modal_form_delete`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"data-form":e.dataForm,close:e.closeModal,save:e.save,"header-text":`_A_MODAL_FORM_DELETE_HEADER_`,size:`large`,"class-columns":`a_columns a_columns_count_12 a_columns_gap_3`,"class-column-default":`a_column a_column_6 a_column_12_mobile`},{modalFooterPrepend:a(()=>[d(c,{class:`a_btn a_btn_outline_danger`,text:`_A_MODAL_FORM_EXAMPLE_BTN_DELETE_`,onClick:e.remove},null,8,[`onClick`])]),_:1},8,[`modelValue`,`data-form`,`close`,`save`])):i(``,!0),e.status?(u(),l(m,{key:1,class:`a_mt_3`,tag:`p`,role:`status`,text:e.status},null,8,[`text`])):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var N=_(j,[[`render`,M]]);function P(){return{codeHtml:`<a-button
  id="btn_modal_form_elements"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal-form
  v-if="isModalVisible"
  selector-close-ids="btn_modal_form_elements"
  v-model="model"
  :data-form="dataForm"
  :close="closeModal"
  :save="save"
  header-text="_A_MODAL_FORM_ELEMENTS_HEADER_"
  size="xl"
  class-columns="a_columns a_columns_count_12 a_columns_gap_3"
  class-column-default="a_column a_column_4 a_column_6_tablet a_column_12_mobile"
/>
<pre v-if="modelSaved">{{ modelSaved }}</pre>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModalForm,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModalForm,
  },
  setup() {
    const model = ref({
      name: "Aloha",
      email: "aloha@example.com",
      birthday: undefined,
      country: "de",
      budget: 1500,
      contact: "email",
      interests: ["music"],
      notifications: true,
      notes: "",
    });
    const modelSaved = ref(undefined);
    const dataForm = [
      {
        type: "text",
        id: "name",
        label: "_A_FORM_EXAMPLE_NAME_",
        required: true,
      },
      {
        type: "email",
        id: "email",
        label: "_A_FORM_EXAMPLE_EMAIL_",
      },
      {
        type: "date",
        id: "birthday",
        label: "_A_MODAL_FORM_EXAMPLE_BIRTHDAY_",
      },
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
      {
        type: "currency",
        id: "budget",
        label: "_A_MODAL_FORM_EXAMPLE_BUDGET_",
      },
      {
        type: "radio",
        id: "contact",
        label: "_A_MODAL_FORM_EXAMPLE_CONTACT_",
        data: [
          { label: "_A_MODAL_FORM_EXAMPLE_CONTACT_EMAIL_", value: "email" },
          { label: "_A_MODAL_FORM_EXAMPLE_CONTACT_PHONE_", value: "phone" },
        ],
      },
      {
        type: "checkbox",
        id: "interests",
        label: "_A_MODAL_FORM_EXAMPLE_INTERESTS_",
        data: [
          { label: "_A_MODAL_FORM_EXAMPLE_INTEREST_MUSIC_", value: "music" },
          { label: "_A_MODAL_FORM_EXAMPLE_INTEREST_SPORT_", value: "sport" },
          { label: "_A_MODAL_FORM_EXAMPLE_INTEREST_TRAVEL_", value: "travel" },
        ],
      },
      {
        type: "switch",
        id: "notifications",
        label: "_A_FORM_EXAMPLE_NOTIFICATIONS_",
      },
      {
        type: "textarea",
        id: "notes",
        label: "_A_FORM_EXAMPLE_NOTES_",
        classColumn: "a_column a_column_12",
      },
    ];
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    const save = () => {
      modelSaved.value = { ...model.value };
      closeModal();
    };

    return {
      closeModal,
      dataForm,
      isModalVisible,
      model,
      modelSaved,
      openModal,
      save,
    };
  },
};`}}var I={name:`PageModalFormElements`,components:{AButton:h,AlohaExample:m,AModalForm:g},setup(){let{codeHtml:e}=P(),{codeJs:t}=F(),n=o({name:`Aloha`,email:`aloha@example.com`,birthday:void 0,country:`de`,budget:1500,contact:`email`,interests:[`music`],notifications:!0,notes:``}),r=o(void 0),i=[{type:`text`,id:`name`,label:`_A_FORM_EXAMPLE_NAME_`,required:!0},{type:`email`,id:`email`,label:`_A_FORM_EXAMPLE_EMAIL_`},{type:`date`,id:`birthday`,label:`_A_MODAL_FORM_EXAMPLE_BIRTHDAY_`},{type:`select`,id:`country`,label:`_A_FORM_EXAMPLE_COUNTRY_`,data:[{label:`Deutschland`,value:`de`},{label:`France`,value:`fr`},{label:`Italia`,value:`it`}]},{type:`currency`,id:`budget`,label:`_A_MODAL_FORM_EXAMPLE_BUDGET_`},{type:`radio`,id:`contact`,label:`_A_MODAL_FORM_EXAMPLE_CONTACT_`,data:[{label:`_A_MODAL_FORM_EXAMPLE_CONTACT_EMAIL_`,value:`email`},{label:`_A_MODAL_FORM_EXAMPLE_CONTACT_PHONE_`,value:`phone`}]},{type:`checkbox`,id:`interests`,label:`_A_MODAL_FORM_EXAMPLE_INTERESTS_`,data:[{label:`_A_MODAL_FORM_EXAMPLE_INTEREST_MUSIC_`,value:`music`},{label:`_A_MODAL_FORM_EXAMPLE_INTEREST_SPORT_`,value:`sport`},{label:`_A_MODAL_FORM_EXAMPLE_INTEREST_TRAVEL_`,value:`travel`}]},{type:`switch`,id:`notifications`,label:`_A_FORM_EXAMPLE_NOTIFICATIONS_`},{type:`textarea`,id:`notes`,label:`_A_FORM_EXAMPLE_NOTES_`,classColumn:`a_column a_column_12`}],a=o(!1),s=()=>{a.value=!0},c=()=>{a.value=!1};return{closeModal:c,codeHtml:e,codeJs:t,dataForm:i,isModalVisible:a,model:n,modelSaved:r,openModal:s,save:()=>{r.value={...n.value},c()}}}},te={key:1};function L(e,t,o,s,c,f){let m=p(`a-button`),h=p(`a-modal-form`),g=p(`aloha-example`);return u(),l(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_FORM_ELEMENTS_HEADER_`,description:`_A_MODAL_FORM_ELEMENTS_DESCRIPTION_`,props:[`data-form`,`save`,`size`]},{default:a(()=>[d(m,{class:`a_btn a_btn_primary`,id:`btn_modal_form_elements`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(u(),l(h,{key:0,"selector-close-ids":`btn_modal_form_elements`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"data-form":e.dataForm,close:e.closeModal,save:e.save,"header-text":`_A_MODAL_FORM_ELEMENTS_HEADER_`,size:`xl`,"class-columns":`a_columns a_columns_count_12 a_columns_gap_3`,"class-column-default":`a_column a_column_4 a_column_6_tablet a_column_12_mobile`},null,8,[`modelValue`,`data-form`,`close`,`save`])):i(``,!0),e.modelSaved?(u(),n(`pre`,te,r(e.modelSaved),1)):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var R=_(I,[[`render`,L]]);function z(){return{codeHtml:`<a-button
  id="btn_modal_form_enter"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal-form
  v-if="isModalVisible"
  v-model="model"
  :data-form="dataForm"
  :close="closeModal"
  :save="save"
  header-text="_A_MODAL_FORM_ENTER_HEADER_"
/>
<p
  v-if="saved"
  class="a_mt_3"
>{{ saved }}</p>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModalForm,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModalForm,
  },
  setup() {
    const dataForm = [
      {
        type: "text",
        id: "title",
        label: "_A_MODAL_FORM_ENTER_FIELD_",
      },
    ];
    const isModalVisible = ref(false);
    const model = ref({});
    const saved = ref("");

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    // the save button and Enter in the field
    const save = () => {
      saved.value = model.value.title || "";
      closeModal();
    };

    return {
      closeModal,
      dataForm,
      isModalVisible,
      model,
      openModal,
      save,
      saved,
    };
  },
};`}}var V={name:`PageModalFormEnter`,components:{AlohaExample:m,AButton:h,AModalForm:g},setup(){let{codeHtml:e}=z(),{codeJs:t}=B(),n=[{type:`text`,id:`title`,label:`_A_MODAL_FORM_ENTER_FIELD_`}],r=o(!1),i=o({}),a=o(``),s=()=>{r.value=!0},c=()=>{r.value=!1};return{codeHtml:e,codeJs:t,closeModal:c,dataForm:n,isModalVisible:r,model:i,openModal:s,save:()=>{a.value=i.value.title||``,c()},saved:a}}},H={key:1,class:`a_mt_3`};function U(e,t,o,s,c,f){let m=p(`a-button`),h=p(`a-modal-form`),g=p(`aloha-example`);return u(),l(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_FORM_ENTER_HEADER_`,description:`_A_MODAL_FORM_ENTER_DESCRIPTION_`,props:[`save`]},{default:a(()=>[d(m,{class:`a_btn a_btn_primary`,id:`btn_modal_form_enter`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(u(),l(h,{key:0,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"data-form":e.dataForm,close:e.closeModal,save:e.save,"header-text":`_A_MODAL_FORM_ENTER_HEADER_`},null,8,[`modelValue`,`data-form`,`close`,`save`])):i(``,!0),e.saved?(u(),n(`p`,H,r(e.saved),1)):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var W=_(V,[[`render`,U]]);function G(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" id="btn_skeleton_modal" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="open"></a-button>
<a-modal-form v-if="isModalVisible" selector-close-ids="btn_skeleton_modal" header-text="Aloha" :close="close" :is-loading-content="loading" :skeleton="{ rows: 4 }" v-model="model" :data-form="dataForm" :is-save-button-hide="true"></a-modal-form>`}}function K(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModalForm,
} from "aloha-vue";

export default {
  name: "PageModalFormSkeleton",
  components: {
    AButton,
    AModalForm,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const isModalVisible = ref(false);

    const open = () => {
      isModalVisible.value = true;
      load();
    };

    const close = () => {
      isModalVisible.value = false;
    };
    const model = ref({});
    const dataForm = [
      { type: "text", id: "name", label: "Name" },
      { type: "email", id: "email", label: "E-Mail" },
    ];

    return {
      close,
      dataForm,
      isModalVisible,
      load,
      loading,
      model,
      open,
    };
  },
};`}}var q={name:`PageModalFormSkeleton`,components:{AButton:h,AlohaExample:m,AModalForm:g},setup(){let e=o(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};f(()=>{clearTimeout(t)});let r=o(!1),i=()=>{r.value=!0,n()},a=()=>{r.value=!1},s=o({}),c=[{type:`text`,id:`name`,label:`Name`},{type:`email`,id:`email`,label:`E-Mail`}],{codeHtml:l}=G(),{codeJs:u}=K();return{close:a,codeHtml:l,codeJs:u,dataForm:c,isModalVisible:r,load:n,loading:e,model:s,open:i}}};function J(e,t,n,r,o,s){let c=p(`a-button`),f=p(`a-modal-form`),m=p(`aloha-example`);return u(),l(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`skeleton`,`is-loading-content`]},{default:a(()=>[d(c,{class:`a_btn a_btn_secondary a_mb_3`,id:`btn_skeleton_modal`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.open},null,8,[`disabled`,`onClick`]),e.isModalVisible?(u(),l(f,{key:0,"selector-close-ids":`btn_skeleton_modal`,"header-text":`Aloha`,close:e.close,"is-loading-content":e.loading,skeleton:{rows:4},modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"data-form":e.dataForm,"is-save-button-hide":!0},null,8,[`close`,`is-loading-content`,`modelValue`,`data-form`])):i(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Y=_(q,[[`render`,J]]);function X(){let e=c(()=>v({placeholder:`_A_MODAL_FORM_COMPONENT_NAME_`}));return{pageTitle:c(()=>`AModalForm${e.value?` (${e.value})`:``}`)}}var Z=[`close-button-attributes`,`save-button-attributes`,`show-close-button-header`],Q=[`class-column-default`,`class-columns`,`errors`,`id-prefix`,`is-required`,`model-value`,`text-error-header`,`text-required`,`use-flat-errors`,`use-flat-model`,`use-html-id-as-key`],$={data:`data-form`,"is-hide":`is-data-form-hide`,"is-render":`is-data-form-render`};function ne(){let{dataProps:e}=S(),{dataProps:t}=b();return{dataProps:[...e.filter(e=>!Z.includes(e.name)),...t.filter(e=>Q.includes(e.name)),...t.filter(e=>$[e.name]).map(e=>({...e,name:$[e.name]}))].sort((e,t)=>e.name.localeCompare(t.name))}}function re(){let{dataSlots:e}=C(),{dataSlots:t}=x();return{dataSlots:[...e.filter(e=>e.name!==`modalBody`),{name:`modalBodyPrepend`,description:`_A_MODAL_FORM_SLOTS_MODAL_BODY_PREPEND_DESCRIPTION_`},{name:`modalBodyAppend`,description:`_A_MODAL_FORM_SLOTS_MODAL_BODY_APPEND_DESCRIPTION_`},...t]}}var ie={name:`PageModalForm`,components:{PageModalFormEnter:W,AlohaPage:e,PageModalFormSkeleton:Y,AlohaTableProps:t,ATranslation:y,PageModalFormColumns:O,PageModalFormDelete:N,PageModalFormElements:R},setup(){let{pageTitle:e}=X(),{dataProps:t}=ne(),{dataEvents:n}=ee(),{dataSlots:r}=re();return{dataEvents:n,dataProps:t,dataSlots:r,pageTitle:e}}};function ae(e,t,n,r,i,o){let s=p(`a-translation`),c=p(`page-modal-form-columns`),f=p(`page-modal-form-elements`),m=p(`page-modal-form-delete`),h=p(`page-modal-form-enter`),g=p(`page-modal-form-skeleton`),_=p(`aloha-table-props`),v=p(`aloha-page`);return u(),l(v,{"page-title":e.pageTitle},{body:a(()=>[d(s,{tag:`p`,html:`_A_MODAL_FORM_COMPONENT_DESCRIPTION_`}),d(c),d(f),d(m),d(h),d(g),d(_,{data:e.dataProps},null,8,[`data`]),d(_,{"table-label":`Emits`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),d(_,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var oe=_(ie,[[`render`,ae]]);export{oe as default};