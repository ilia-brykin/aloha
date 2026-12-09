import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.DM0p29Hd.js";import{Jt as i,Xt as a,Yt as o,_n as s,jn as c,pn as l,tn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.j9Vizbxj.js";import{N as m,o as h}from"./chunk.AFieldset.DpbZ822P.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as _,t as v}from"./chunk.ATranslation.C7PPB2JP.js";function y(){return{codeHtml:`<a-input-file
  v-model="model"
  label="Documents"
></a-input-file>
<div>model: {{ model ? model.name : "" }}</div>`}}function b(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileBasic",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var x={name:`PageInputFileBasic`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d(void 0),{codeHtml:t}=y(),{codeJs:n}=b();return{codeHtml:t,codeJs:n,model:e}}},S={class:`a_mt_2`};function C(e,t,n,r,i,d){let p=s(`a-input-file`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_INPUT_FILE_GROUP_BASIC_DESCRIPTION_`,props:[`model-value`,`label`]},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),o(`div`,S,`model: `+c(e.model?e.model.name:``),1)]),_:1},8,[`code-html`,`code-js`])}var w=g(x,[[`render`,C]]);function T(){return{codeHtml:`<a-input-file
  v-model="model"
  class="a_mb_4"
  :disabled="true"
  label="Documents"
></a-input-file>
<a-input-file
  v-model="model"
  :disabled="true"
  :is-dropzone="true"
  label="Documents"
></a-input-file>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileDisabled",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref({
      name: "Contract.pdf",
      size: 245760,
    });

    return {
      model,
    };
  },
};`}}var ee={name:`PageInputFileDisabled`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d({name:`Contract.pdf`,size:245760}),{codeHtml:t}=T(),{codeJs:n}=E();return{codeHtml:t,codeJs:n,model:e}}};function D(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_DISABLED_HEADER_`,props:[`disabled`]},{default:f(()=>[u(c,{class:`a_mb_4`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,disabled:!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),u(c,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,disabled:!0,"is-dropzone":!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var O=g(ee,[[`render`,D]]);function k(){return{codeHtml:`<a-input-file
  v-model="model"
  :is-dropzone="true"
  :is-multiple="true"
  :is-append="true"
  label="Documents"
></a-input-file>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileDropzone",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref([]);

    return {
      model,
    };
  },
};`}}var j={name:`PageInputFileDropzone`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([]),{codeHtml:t}=k(),{codeJs:n}=A();return{codeHtml:t,codeJs:n,model:e}}};function M(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_DROPZONE_HEADER_`,description:`_A_INPUT_FILE_GROUP_DROPZONE_DESCRIPTION_`,props:[`is-dropzone`,`drop-text`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-dropzone":!0,"is-multiple":!0,"is-append":!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var N=g(j,[[`render`,M]]);function P(){return{codeHtml:`<a-form
  v-model="model"
  :data="data"
></a-form>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  name: "PageInputFileForm",
  components: {
    AForm,
  },
  setup() {
    const model = ref({
      contract: undefined,
      attachments: [],
    });
    const data = [
      {
        id: "contract",
        type: "file",
        label: "_A_INPUT_FILE_EXAMPLE_LABEL_CONTRACT_",
        accept: ".pdf",
        required: true,
      },
      {
        id: "attachments",
        type: "file",
        label: "_A_INPUT_FILE_EXAMPLE_LABEL_ATTACHMENTS_",
        isDropzone: true,
        isMultiple: true,
        isAppend: true,
        maxFiles: 5,
      },
    ];

    return {
      data,
      model,
    };
  },
};`}}var I={name:`PageInputFileForm`,components:{AlohaExample:p,AForm:h},setup(){let e=d({contract:void 0,attachments:[]}),t=[{id:`contract`,type:`file`,label:`_A_INPUT_FILE_EXAMPLE_LABEL_CONTRACT_`,accept:`.pdf`,required:!0},{id:`attachments`,type:`file`,label:`_A_INPUT_FILE_EXAMPLE_LABEL_ATTACHMENTS_`,isDropzone:!0,isMultiple:!0,isAppend:!0,maxFiles:5}],{codeHtml:n}=P(),{codeJs:r}=F();return{codeHtml:n,codeJs:r,data:t,model:e}}};function L(e,t,n,r,i,o){let c=s(`a-form`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_FORM_HEADER_`,description:`_A_INPUT_FILE_GROUP_FORM_DESCRIPTION_`,props:[`type`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data},null,8,[`modelValue`,`data`])]),_:1},8,[`code-html`,`code-js`])}var R=g(I,[[`render`,L]]);function z(){return{codeHtml:`<a-input-file
  v-model="model"
  class="a_mb_4"
  :required="true"
  label="Documents"
  label-description="The signed contract"
  help-text="Scan all pages into one file"
  text="Upload contract"
></a-input-file>
<a-input-file
  v-model="model"
  :is-dropzone="true"
  :required="true"
  errors="Please add the contract"
  label="Documents"
></a-input-file>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileHelpText",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var V={name:`PageInputFileHelpText`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d(void 0),{codeHtml:t}=z(),{codeJs:n}=B();return{codeHtml:t,codeJs:n,model:e}}};function H(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_HELP_TEXT_HEADER_`,description:`_A_INPUT_FILE_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`,`label-description`,`errors`,`required`,`text`]},{default:f(()=>[u(c,{class:`a_mb_4`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`,"label-description":`_A_INPUT_FILE_EXAMPLE_LABEL_DESCRIPTION_`,"help-text":`_A_INPUT_FILE_EXAMPLE_HELP_TEXT_`,text:`_A_INPUT_FILE_EXAMPLE_TEXT_`},null,8,[`modelValue`]),u(c,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"is-dropzone":!0,required:!0,errors:`_A_INPUT_FILE_EXAMPLE_ERROR_`,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var U=g(V,[[`render`,H]]);function W(){return{codeHtml:`<a-input-file
  v-model="model"
  class="a_mb_4"
  :is-multiple="true"
  :is-append="true"
  label="Documents"
></a-input-file>
<a-input-file
  v-model="model"
  class="a_mb_4"
  :is-multiple="true"
  :is-removable="false"
  label="is-removable: false"
></a-input-file>
<a-input-file
  v-model="model"
  :is-multiple="true"
  :readonly="true"
  label="readonly"
></a-input-file>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileLinks",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref([
      {
        name: "Contract.pdf",
        size: 245760,
        url: "./assets/Tennis_ball_purple_background.png",
      },
      {
        name: "Invoice 2026-11.pdf",
        size: 81920,
        url: "./assets/Tennis_ball_purple_background.png",
      },
    ]);

    return {
      model,
    };
  },
};`}}var K={name:`PageInputFileLinks`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([{name:`Contract.pdf`,size:245760,url:`./assets/Tennis_ball_purple_background.png`},{name:`Invoice 2026-11.pdf`,size:81920,url:`./assets/Tennis_ball_purple_background.png`}]),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,model:e}}};function q(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_LINKS_HEADER_`,description:`_A_INPUT_FILE_GROUP_LINKS_DESCRIPTION_`,props:[`model-value`,`readonly`,`is-removable`]},{default:f(()=>[u(c,{class:`a_mb_4`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-multiple":!0,"is-append":!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`},null,8,[`modelValue`]),u(c,{class:`a_mb_4`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"is-multiple":!0,"is-removable":!1,label:`is-removable: false`},null,8,[`modelValue`]),u(c,{modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"is-multiple":!0,readonly:!0,label:`readonly`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var J=g(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-input-file
  v-model="modelReplace"
  class="a_mb_4"
  :is-multiple="true"
  label="is-multiple"
></a-input-file>
<a-input-file
  v-model="modelAppend"
  :is-multiple="true"
  :is-append="true"
  label="is-multiple, is-append"
></a-input-file>
<div>modelAppend: {{ modelAppend.map(file => file.name) }}</div>`}}function X(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileMultiple",
  components: {
    AInputFile,
  },
  setup() {
    const modelReplace = ref([]);
    const modelAppend = ref([]);

    return {
      modelAppend,
      modelReplace,
    };
  },
};`}}var te={name:`PageInputFileMultiple`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([]),t=d([]),{codeHtml:n}=Y(),{codeJs:r}=X();return{codeHtml:n,codeJs:r,modelAppend:t,modelReplace:e}}},Z={class:`a_mt_2`};function Q(e,t,n,r,i,d){let p=s(`a-input-file`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_MULTIPLE_HEADER_`,description:`_A_INPUT_FILE_GROUP_MULTIPLE_DESCRIPTION_`,props:[`is-multiple`,`is-append`]},{default:f(()=>[u(p,{class:`a_mb_4`,modelValue:e.modelReplace,"onUpdate:modelValue":t[0]||=t=>e.modelReplace=t,"is-multiple":!0,label:`is-multiple`},null,8,[`modelValue`]),u(p,{modelValue:e.modelAppend,"onUpdate:modelValue":t[1]||=t=>e.modelAppend=t,"is-multiple":!0,"is-append":!0,label:`is-multiple, is-append`},null,8,[`modelValue`]),o(`div`,Z,`modelAppend: `+c(e.modelAppend.map(e=>e.name)),1)]),_:1},8,[`code-html`,`code-js`])}var ne=g(te,[[`render`,Q]]);function re(){return{codeHtml:`<a-input-file
  v-model="model"
  :is-dropzone="true"
  :is-multiple="true"
  :is-append="true"
  :is-preview="true"
  accept="image/*"
  label="Photos"
></a-input-file>`}}function ie(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFilePreview",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref([]);

    return {
      model,
    };
  },
};`}}var ae={name:`PageInputFilePreview`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([]),{codeHtml:t}=re(),{codeJs:n}=ie();return{codeHtml:t,codeJs:n,model:e}}};function oe(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_PREVIEW_HEADER_`,description:`_A_INPUT_FILE_GROUP_PREVIEW_DESCRIPTION_`,props:[`is-preview`,`is-file-size`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-dropzone":!0,"is-multiple":!0,"is-append":!0,"is-preview":!0,accept:`image/*`,label:`_A_INPUT_FILE_EXAMPLE_LABEL_PHOTOS_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var se=g(ae,[[`render`,oe]]);function ce(){return{codeHtml:`<a-input-file
  v-model="model"
  :is-dropzone="true"
  :is-multiple="true"
  :is-append="true"
  accept=".pdf,.docx,image/*"
  accept-text="PDF, Word, images"
  :max-size="1024 * 1024"
  :max-files="3"
  label="Documents"
  @reject="onReject"
></a-input-file>
<div>reject: {{ rejected }}</div>`}}function le(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileRestrictions",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref([]);
    const rejected = ref([]);

    const onReject = ({ files }) => {
      rejected.value = files.map(({ name, reason }) => \`\${ name }: \${ reason }\`);
    };

    return {
      model,
      onReject,
      rejected,
    };
  },
};`}}var ue={name:`PageInputFileRestrictions`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([]),t=d([]),n=({files:e})=>{t.value=e.map(({name:e,reason:t})=>`${e}: ${t}`)},{codeHtml:r}=ce(),{codeJs:i}=le();return{codeHtml:r,codeJs:i,model:e,onReject:n,rejected:t}}},de={class:`a_mt_2`};function fe(e,t,n,r,i,d){let p=s(`a-input-file`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_RESTRICTIONS_HEADER_`,description:`_A_INPUT_FILE_GROUP_RESTRICTIONS_DESCRIPTION_`,props:[`accept`,`accept-text`,`max-size`,`max-files`,`is-hint`]},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"is-dropzone":!0,"is-multiple":!0,"is-append":!0,accept:`.pdf,.docx,image/*`,"accept-text":`_A_INPUT_FILE_EXAMPLE_ACCEPT_TEXT_`,"max-size":1048576,"max-files":3,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`,onReject:e.onReject},null,8,[`modelValue`,`onReject`]),o(`div`,de,`reject: `+c(e.rejected),1)]),_:1},8,[`code-html`,`code-js`])}var pe=g(ue,[[`render`,fe]]);function me(){return{codeHtml:`<a-input-file
  :model-value="model"
  :is-dropzone="true"
  :is-multiple="true"
  :is-append="true"
  label="Documents"
  @update:model-value="onUpdateModel"
></a-input-file>`}}function he(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputFile,
} from "aloha-vue";

export default {
  name: "PageInputFileUpload",
  components: {
    AInputFile,
  },
  setup() {
    const model = ref([]);

    // Simulated upload. In a real application send item.file, e.g. with FormData and AHttpAPI,
    // and set progress, status and errorText of the item.
    const upload = item => {
      item.status = "uploading";
      item.progress = 0;
      const TIMER = setInterval(() => {
        item.progress += 20;
        if (item.progress < 100) {
          return;
        }
        clearInterval(TIMER);
        if (/error/i.test(item.name)) {
          item.status = "error";
          item.errorText = "_A_INPUT_FILE_EXAMPLE_SERVER_ERROR_";
          return;
        }
        item.status = "success";
      }, 400);
    };

    const onUpdateModel = files => {
      model.value = files;
      model.value.forEach(item => {
        if (!item.status) {
          upload(item);
        }
      });
    };

    return {
      model,
      onUpdateModel,
    };
  },
};`}}var ge={name:`PageInputFileUpload`,components:{AlohaExample:p,AInputFile:m},setup(){let e=d([]),t=e=>{e.status=`uploading`,e.progress=0;let t=setInterval(()=>{e.progress+=20,e.progress<100||(clearInterval(t),/error/i.test(e.name)?(e.status=`error`,e.errorText=`_A_INPUT_FILE_EXAMPLE_SERVER_ERROR_`):e.status=`success`)},400)},n=n=>{e.value=n,e.value.forEach(e=>{e.status||t(e)})},{codeHtml:r}=me(),{codeJs:i}=he();return{codeHtml:r,codeJs:i,model:e,onUpdateModel:n}}};function _e(e,t,n,r,i,o){let c=s(`a-input-file`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_FILE_GROUP_UPLOAD_HEADER_`,description:`_A_INPUT_FILE_GROUP_UPLOAD_DESCRIPTION_`,props:[`model-value`]},{default:f(()=>[u(c,{"model-value":e.model,"is-dropzone":!0,"is-multiple":!0,"is-append":!0,label:`_A_INPUT_FILE_EXAMPLE_LABEL_`,"onUpdate:modelValue":e.onUpdateModel},null,8,[`model-value`,`onUpdate:modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ve=g(ge,[[`render`,_e]]);function ye(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`reject`,description:`_A_INPUT_FILE_EVENTS_REJECT_DESCRIPTION_`,type:`Function`},{name:`remove`,description:`_A_INPUT_FILE_EVENTS_REMOVE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_INPUT_FILE_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_INPUT_FILE_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function be(){return{dataModel:[{name:`name`,type:`String`,description:`_A_INPUT_FILE_MODEL_NAME_DESCRIPTION_`},{name:`size`,type:`Number`,description:`_A_INPUT_FILE_MODEL_SIZE_DESCRIPTION_`},{name:`type`,type:`String`,description:`_A_INPUT_FILE_MODEL_TYPE_DESCRIPTION_`},{name:`file`,type:`File`,description:`_A_INPUT_FILE_MODEL_FILE_DESCRIPTION_`},{name:`url`,type:`String`,description:`_A_INPUT_FILE_MODEL_URL_DESCRIPTION_`},{name:`download`,type:`Boolean`,description:`_A_INPUT_FILE_MODEL_DOWNLOAD_DESCRIPTION_`},{name:`previewUrl`,type:`String`,description:`_A_INPUT_FILE_MODEL_PREVIEW_URL_DESCRIPTION_`},{name:`status`,type:`String`,description:`_A_INPUT_FILE_MODEL_STATUS_DESCRIPTION_`},{name:`progress`,type:`Number`,description:`_A_INPUT_FILE_MODEL_PROGRESS_DESCRIPTION_`},{name:`errorText`,type:`String`,description:`_A_INPUT_FILE_MODEL_ERROR_TEXT_DESCRIPTION_`}]}}function $(){let e=i(()=>_({placeholder:`_A_INPUT_FILE_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AInputFile${e.value?` (${e.value})`:``}`)}}function xe(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`accept`,description:`_A_INPUT_FILE_PROPS_ACCEPT_DESCRIPTION_`,type:`String`,default:`""`,required:!1},{name:`accept-text`,description:`_A_INPUT_FILE_PROPS_ACCEPT_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`drop-text`,description:`_A_INPUT_FILE_PROPS_DROP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`extra`,description:`_A_TRANSLATION_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`uniqueId("a_ui_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`is-append`,description:`_A_INPUT_FILE_PROPS_IS_APPEND_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-dropzone`,description:`_A_INPUT_FILE_PROPS_IS_DROPZONE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-file-size`,description:`_A_INPUT_FILE_PROPS_IS_FILE_SIZE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-hint`,description:`_A_INPUT_FILE_PROPS_IS_HINT_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-multiple`,description:`_A_INPUT_FILE_PROPS_IS_MULTIPLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-preview`,description:`_A_INPUT_FILE_PROPS_IS_PREVIEW_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-removable`,description:`_A_INPUT_FILE_PROPS_IS_REMOVABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`max-files`,description:`_A_INPUT_FILE_PROPS_MAX_FILES_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`max-size`,description:`_A_INPUT_FILE_PROPS_MAX_SIZE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:`""`,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Object / Array`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:`""`,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`text`,description:`_A_INPUT_FILE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`type`,description:`_A_INPUT_FILE_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`"input"`,required:!1}]}}function Se(){return{dataTranslate:[`_A_INPUT_FILE_SELECT_FILE_`,`_A_INPUT_FILE_SELECT_FILES_`,`_A_INPUT_FILE_DROP_TEXT_`,`_A_INPUT_FILE_DROP_TEXT_FILE_`,`_A_INPUT_FILE_HINT_ACCEPT_{{accept}}_`,`_A_INPUT_FILE_HINT_MAX_SIZE_{{size}}_`,`_A_INPUT_FILE_HINT_MAX_FILES_{{count}}_`,`_A_INPUT_FILE_ERROR_TYPE_`,`_A_INPUT_FILE_ERROR_SIZE_{{size}}_`,`_A_INPUT_FILE_ERROR_MAX_FILES_{{count}}_`,`_A_INPUT_FILE_ADDED_{{count}}_`,`_A_INPUT_FILE_REJECTED_{{count}}_`,`_A_INPUT_FILE_REMOVED_{{name}}_`,`_A_INPUT_FILE_REMOVE_{{name}}_`,`_A_INPUT_FILE_REJECTED_HEADER_`,`_A_INPUT_FILE_REJECTED_CLOSE_`,`_A_INPUT_FILE_UPLOADING_{{name}}_`,`_A_INPUT_FILE_UPLOADED_`,`_A_INPUT_FILE_UPLOAD_ERROR_`]}}var Ce={name:`PageInputFile`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:v,PageInputFileBasic:w,PageInputFileDisabled:O,PageInputFileDropzone:N,PageInputFileForm:R,PageInputFileHelpText:U,PageInputFileLinks:J,PageInputFileMultiple:ne,PageInputFilePreview:se,PageInputFileRestrictions:pe,PageInputFileUpload:ve},setup(){let{pageTitle:e}=$(),{dataProps:t}=xe(),{dataEvents:n}=ye(),{dataModel:r}=be(),{dataTranslate:i}=Se();return{dataEvents:n,dataModel:r,dataProps:t,dataTranslate:i,pageTitle:e}}};function we(e,t,n,r,i,o){let c=s(`a-translation`),d=s(`page-input-file-basic`),p=s(`page-input-file-multiple`),m=s(`page-input-file-dropzone`),h=s(`page-input-file-restrictions`),g=s(`page-input-file-preview`),_=s(`page-input-file-upload`),v=s(`page-input-file-links`),y=s(`page-input-file-help-text`),b=s(`page-input-file-disabled`),x=s(`page-input-file-form`),S=s(`aloha-translation-visibility-example`),C=s(`aloha-table-props`),w=s(`aloha-table-translate`),T=s(`aloha-table-css-vars`),E=s(`aloha-page`);return l(),a(E,{"page-title":e.pageTitle},{body:f(()=>[u(c,{tag:`p`,html:`_A_INPUT_FILE_COMPONENT_DESCRIPTION_`}),u(c,{class:`a_mb_4`,tag:`div`,html:`_A_INPUT_FILE_ACCESSIBILITY_DESCRIPTION_`}),u(d),u(p),u(m),u(h),u(g),u(_),u(v),u(y),u(b),u(x),u(S,{"component-name":`AInputFile`,"is-field":!0}),u(C,{data:e.dataProps},null,8,[`data`]),u(C,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),u(C,{"table-label":`Model`,data:e.dataModel,columns:[`name`,`type`,`description`]},null,8,[`data`]),u(w,{data:e.dataTranslate},null,8,[`data`]),u(T,{files:`components/ui/AInputFile`})]),_:1},8,[`page-title`])}var Te=g(Ce,[[`render`,we]]);export{Te as default};