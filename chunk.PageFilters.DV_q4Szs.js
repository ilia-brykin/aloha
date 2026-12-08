import{t as e}from"./chunk.AlohaPage.Du53vVNe.js";import{t}from"./chunk.AlohaTableProps.IvVv6zR4.js";import{t as n}from"./chunk.AlohaTableTranslate.BNKC2Q8F.js";import{Jt as r,Xt as i,Yt as a,_n as o,pn as s,tn as c,wn as l,xn as u}from"./chunk.vendor.DfDYYihs.js";import{t as d}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as f}from"./chunk.AFilters.DB8MTfFL.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as m,t as h}from"./chunk.ATranslation.D4jANxcB.js";function g(){return{codeHtml:`<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>`}}function _(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersCheckbox",
  components: {
    AFilters,
  },
  setup() {
     const filters = [
      {
        type: "text",
        id: "search",
        label: "_A_TABLE_FILTER_SEARCH_",
        main: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_TABLE_FILTER_TEXT_",
      },
      {
        type: "numberRange",
        id: "numberRange",
        label: "_A_TABLE_FILTER_INPUT_NUMBER_RANGE_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_TABLE_FILTER_DATE_",
      },
      {
        type: "text",
        id: "aloha1",
        label: "_A_TABLE_FILTER_EXTRA_",
      },
      {
        type: "integerRange",
        id: "integerNumber",
        label: "Integer range",
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};`}}var v={name:`PageFiltersCheckbox`,components:{AFilters:f,AlohaExample:d},setup(){let{codeHtml:e}=g(),{codeJs:t}=_();return{appliedModel:l({}),codeHtml:e,codeJs:t,filters:[{type:`text`,id:`search`,label:`_A_TABLE_FILTER_SEARCH_`},{type:`checkbox`,id:`aloha1`,label:`Aloha 1`,alwaysVisible:!0,keyLabel:`label`,keyId:`id`,data:[{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`}]},{type:`checkbox`,id:`aloha2`,label:`Aloha 2`,alwaysVisible:!0,keyLabel:`label`,keyId:`id`,data:[{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`}]}],unappliedModel:l({})}}};function y(e,t,n,r,l,d){let f=o(`a-filters`),p=o(`aloha-example`);return s(),i(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_FILTERS_PAGE_CHECKBOX_HEADER_`,description:`_A_FILTERS_PAGE_CHECKBOX_DESCRIPTION_`,props:[`filters`]},{default:u(()=>[a(`div`,null,[c(f,{filters:e.filters,"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,"unapplied-model":e.unappliedModel,"onUpdate:unappliedModel":t[1]||=t=>e.unappliedModel=t},null,8,[`filters`,`applied-model`,`unapplied-model`])])]),_:1},8,[`code-html`,`code-js`])}var b=p(v,[[`render`,y]]);function x(){return{codeHtml:`<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>`}}function S(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersDefaultHide",
  components: {
    AFilters,
  },
  setup() {
     const filters = [
      {
        type: "select",
        id: "select1",
        label: "Select 1",
        alwaysVisible: true,
        keyLabel: "label",
        keyId: "id",
        data: [
          {
            label: "Aloha 0",
            id: "aloha_0",
          },
          {
            label: "Aloha 1",
            id: "aloha_1",
          },
        ],
      },
      {
        type: "multiselect",
        id: "select_one_per_group",
        label: "Select one per group",
        alwaysVisible: true,
        keyLabel: "label",
        keyId: "id",
        keyGroup: "group",
        mode: "one_per_group",
        translateData: true,
        data: [
          {
            label: "_TXT_POSITIVE_",
            id: "koeln_true",
            group: "Köln",
          },
          {
            label: "_TXT_NEGATIVE_",
            id: "koeln_false",
            group: "Köln",
          },
          {
            label: "_TXT_NEUTRAL_",
            id: "koeln_null",
            group: "Köln",
          },
          {
            label: "_TXT_POSITIVE_",
            id: "bonn_true",
            group: "Bonn",
          },
          {
            label: "_TXT_NEGATIVE_",
            id: "bonn_false",
            group: "Bonn",
          },
          {
            label: "_TXT_NEUTRAL_",
            id: "bonn_null",
            group: "Bonn",
          },
          {
            label: "_TXT_POSITIVE_",
            id: "duesseldorf_true",
            group: "Düsseldorf",
          },
          {
            label: "_TXT_NEGATIVE_",
            id: "duesseldorf_false",
            group: "Düsseldorf",
          },
          {
            label: "_TXT_NEUTRAL_",
            id: "duesseldorf_null",
            group: "Düsseldorf",
          },
        ],
      },
      {
        type: "text",
        id: "search",
        label: "_A_TABLE_FILTER_SEARCH_",
        alwaysVisible: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_TABLE_FILTER_TEXT_",
      },
      {
        type: "dateRange",
        id: "dateRange",
        label: "_A_TABLE_FILTER_INPUT_DATE_RANGE_",
      },
      {
        type: "numberRange",
        id: "numberRange",
        label: "_A_TABLE_FILTER_INPUT_NUMBER_RANGE_",
      },
      {
        type: "date",
        id: "date",
        label: "_A_TABLE_FILTER_DATE_",
      },
      {
        type: "text",
        id: "aloha1",
        label: "_A_TABLE_FILTER_EXTRA_",
      },
      {
        type: "integerRange",
        id: "integerNumber",
        label: "Integer range",
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};`}}var C={name:`PageFiltersDefaultHide`,components:{AFilters:f,AlohaExample:d},setup(){let{codeHtml:e}=x(),{codeJs:t}=S();return{appliedModel:l({}),codeHtml:e,codeJs:t,filters:[{type:`select`,id:`select1`,label:`Select 1`,alwaysVisible:!0,keyLabel:`label`,keyId:`id`,data:[{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`}]},{type:`multiselect`,id:`select_one_per_group`,label:`Select one per group`,alwaysVisible:!0,keyLabel:`label`,keyId:`id`,keyGroup:`group`,mode:`one_per_group`,translateData:!0,data:[{label:`_TXT_POSITIVE_`,id:`koeln_true`,group:`Köln`},{label:`_TXT_NEGATIVE_`,id:`koeln_false`,group:`Köln`},{label:`_TXT_NEUTRAL_`,id:`koeln_null`,group:`Köln`},{label:`_TXT_POSITIVE_`,id:`bonn_true`,group:`Bonn`},{label:`_TXT_NEGATIVE_`,id:`bonn_false`,group:`Bonn`},{label:`_TXT_NEUTRAL_`,id:`bonn_null`,group:`Bonn`},{label:`_TXT_POSITIVE_`,id:`duesseldorf_true`,group:`Düsseldorf`},{label:`_TXT_NEGATIVE_`,id:`duesseldorf_false`,group:`Düsseldorf`},{label:`_TXT_NEUTRAL_`,id:`duesseldorf_null`,group:`Düsseldorf`}]},{type:`text`,id:`search`,label:`_A_TABLE_FILTER_SEARCH_`,alwaysVisible:!0},{type:`text`,id:`aloha`,label:`_A_TABLE_FILTER_TEXT_`},{type:`dateRange`,id:`dateRange`,label:`_A_TABLE_FILTER_INPUT_DATE_RANGE_`},{type:`numberRange`,id:`numberRange`,label:`_A_TABLE_FILTER_INPUT_NUMBER_RANGE_`},{type:`date`,id:`date`,label:`_A_TABLE_FILTER_DATE_`},{type:`text`,id:`aloha1`,label:`_A_TABLE_FILTER_EXTRA_`},{type:`integerRange`,id:`integerNumber`,label:`Integer range`}],unappliedModel:l({})}}};function w(e,t,n,r,l,d){let f=o(`a-filters`),p=o(`aloha-example`);return s(),i(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_FILTERS_PAGE_DEFAULT_HIDE_HEADER_`,description:`_A_FILTERS_PAGE_FILTERS_DEFAULT_HIDE_DESCRIPTION_`,props:[`filters`]},{default:u(()=>[a(`div`,null,[c(f,{filters:e.filters,"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,"unapplied-model":e.unappliedModel,"onUpdate:unappliedModel":t[1]||=t=>e.unappliedModel=t},null,8,[`filters`,`applied-model`,`unapplied-model`])])]),_:1},8,[`code-html`,`code-js`])}var T=p(C,[[`render`,w]]);function E(){return{codeHtml:`<a-filters
  :filters="filters"
  v-model:applied-model="appliedModel"
  v-model:unapplied-model="unappliedModel"
>
</a-filters>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AFilters,
} from "aloha-vue";
    
export default {
  name: "PageFiltersExample",
  components: {
    AFilters,
  },
  setup() {
    const filters = [
      {
        type: "text",
        id: "search",
        label: "_A_PAGE_FILTER_SEARCH_",
        main: true,
      },
      {
        type: "text",
        id: "aloha",
        label: "_A_PAGE_FILTER_TEXT_",
        alwaysVisible: true,
      },
      {
        type: "date",
        id: "date",
        label: "_A_PAGE_FILTER_DATE_",
        alwaysVisible: true,
      },
    ];

    const appliedModel = ref({});
    const unappliedModel = ref({});
    
    return {
      appliedModel,
      filters,
      unappliedModel,
    };
  },
};`}}var O={name:`PageFiltersExample`,components:{AFilters:f,AlohaExample:d},setup(){let{codeHtml:e}=E(),{codeJs:t}=D();return{appliedModel:l({}),codeHtml:e,codeJs:t,filterMain:{type:`text`,id:`search`,label:`_A_PAGE_FILTER_SEARCH_`,labelScreenReader:`_A_PAGE_FILTER_SEARCH_SCREEN_READER_`},filters:[{type:`text`,id:`aloha`,label:`_A_PAGE_FILTER_TEXT_`,alwaysVisible:!0},{type:`date`,id:`date`,label:`_A_PAGE_FILTER_DATE_`,alwaysVisible:!0},{type:`integer`,id:`integer`,label:`_A_PAGE_FILTER_INTEGER_`,alwaysVisible:!0},{type:`dateRange`,id:`dateRange`,label:`_A_TABLE_FILTER_INPUT_DATE_RANGE_`,alwaysVisible:!0},{type:`numberRange`,id:`numberRange`,label:`_A_TABLE_FILTER_INPUT_NUMBER_RANGE_`,alwaysVisible:!0}],mainModel:l({}),unappliedModel:l({})}}};function k(e,t,n,r,l,d){let f=o(`a-filters`),p=o(`aloha-example`);return s(),i(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_PAGE_FILTERS_HEADER_`,description:`_A_PAGE_FILTERS_DESCRIPTION_`,props:[`filter-main`,`filters`,`can-save`,`v-model:applied-model`,`v-model:unapplied-model`,`v-model:main-model`]},{default:u(()=>[a(`div`,null,[c(f,{"can-save":!0,"filter-main":e.filterMain,filters:e.filters,"applied-model":e.appliedModel,"onUpdate:appliedModel":t[0]||=t=>e.appliedModel=t,"unapplied-model":e.unappliedModel,"onUpdate:unappliedModel":t[1]||=t=>e.unappliedModel=t,"main-model":e.mainModel,"onUpdate:mainModel":t[2]||=t=>e.mainModel=t},null,8,[`filter-main`,`filters`,`applied-model`,`unapplied-model`,`main-model`])])]),_:1},8,[`code-html`,`code-js`])}var A=p(O,[[`render`,k]]);function j(){return{dataEvents:[{name:`update:applied-model`,description:`_A_FILTERS_EVENTS_UPDATE_APPLIED_MODEL_DESCRIPTION_`,type:`Function`},{name:`update:unapplied-model`,description:`_A_FILTERS_EVENTS_UPDATE_UNAPPLIED_MODEL_DESCRIPTION_`,type:`Function`},{name:`start-search`,description:`_A_FILTERS_EVENTS_START_SEARCH_DESCRIPTION_`,type:`Function`},{name:`update:main-model`,description:`_A_FILTERS_EVENTS_UPDATE_MAIN_MODEL_DESCRIPTION_`,type:`Function`}]}}function M(){let e=r(()=>m({placeholder:`_A_FILTERS_COMPONENT_NAME_`}));return{pageTitle:r(()=>`AFilters${e.value?` (${e.value})`:``}`)}}function N(){return{dataFilterOptions:[{name:`id`,description:`_A_FILTERS_OPTIONS_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!0},{name:`type`,description:`_A_FILTERS_OPTIONS_TYPE_DESCRIPTION_`,type:`String`,default:void 0,required:!0},{name:`label`,description:`_A_FILTERS_OPTIONS_LABEL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`alwaysVisible`,description:`_A_FILTERS_OPTIONS_ALWAYS_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`children`,description:`_A_FILTERS_OPTIONS_CHILDREN_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`hasNotClose`,description:`_A_FILTERS_OPTIONS_HAS_NOT_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`hideFilterCenter`,description:`_A_FILTERS_OPTIONS_HIDE_FILTER_CENTER_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`main`,description:`_A_FILTERS_OPTIONS_MAIN_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`slotName`,description:`_A_FILTERS_OPTIONS_SLOT_NAME_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`...`,description:`_A_FILTERS_OPTIONS_OTHER_DESCRIPTION_`,type:``,default:void 0,required:!1}],dataProps:[{name:`applied-model`,description:`_A_FILTERS_PROPS_APPLIED_MODEL_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`can-save`,description:`_A_FILTERS_PROPS_CAN_SAVE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`filter-center-btn-close-all-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_ALL_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_link a_btn_small`,required:!1},{name:`filter-center-btn-close-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filter-center-btn-go-to-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_GO_TO_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filter-center-btn-not-close-class`,description:`_A_FILTERS_PROPS_FILTER_CENTER_BTN_NOT_CLOSE_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`filter-main`,description:`_A_FILTERS_PROPS_FILTER_MAIN_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`filters`,description:`_A_FILTERS_PROPS_FILTERS_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`filters-saved`,description:`_A_FILTERS_PROPS_FILTERS_SAVED_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_filters_")`,required:!1},{name:`main-model`,description:`_A_FILTERS_PROPS_MAIN_MODEL_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`show-add-filter-button-when-empty`,description:`_A_FILTERS_PROPS_SHOW_ADD_FILTER_BUTTON_WHEN_EMPTY_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`unapplied-model`,description:`_A_FILTERS_PROPS_UNAPPLIED_MODEL_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`update-filters-saved`,description:`_A_FILTERS_PROPS_UPDATE_FILTERS_SAVED_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`view`,description:`_A_FILTERS_PROPS_VIEW_DESCRIPTION_`,type:`"top" / "right"`,default:`"top"`,required:!1},{name:`view-right-teleport-selector`,description:`_A_FILTERS_PROPS_VIEW_RIGHT_TELEPORT_SELECTOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function P(){return{dataSlots:[{name:`[filter.slotName]`,description:`_A_FILTERS_SLOTS_SLOT_NAME_DESCRIPTION_`}]}}function F(){return{dataTranslate:`_A_FILTERS_ADD_FILTER_._A_FILTERS_DELETE_FILTER_BODY_{{name}}_._A_FILTERS_DELETE_FILTER_BTN_DELETE_._A_FILTERS_DELETE_FILTER_HEADER_{{name}}_._A_FILTERS_DELETE_FILTER_MSG_ERROR_{{name}}_._A_FILTERS_DELETE_FILTER_MSG_SUCCESS_{{name}}_._A_FILTERS_DELETE_FILTER_SAVED_BTN_._A_FILTERS_DELETE_FILTER_SAVED_BTN_DISABLED_._A_FILTERS_DELETE_FILTER_SAVED_BTN_TEXT_._A_FILTERS_DESELECT_ALL_._A_FILTERS_FILTER_SAVED_GROUP_MY_._A_FILTERS_HOR_CLOSE_DROPDOWN_._A_FILTERS_HOR_CLOSE_TITLE_{{filterLabel}}_{{filterValue}}_._A_FILTERS_HOR_FILTER_HEADER_._A_FILTERS_HOR_FILTER_NEW_._A_FILTERS_HOR_GO_TO_TITLE_{{filterLabel}}_{{filterValue}}_._A_FILTERS_SAVE_FILTER_SAVED_BTN_TEXT_._A_FILTERS_SAVE_LABEL_NAME_._A_FILTERS_SAVE_MODAL_BODY_PREPEND_._A_FILTERS_SAVE_MODAL_HEADER_._A_FILTERS_SAVE_MODAL_NAME_HELP_TEXT_{{name}}_._A_FILTERS_SAVE_MSG_ERROR_._A_FILTERS_SAVE_MSG_SUCCESS_CREATE_{{name}}_._A_FILTERS_SAVE_MSG_SUCCESS_UPDATE_{{name}}_._A_FILTERS_SAVE_SELECT_._A_FILTERS_SELECTED_{{count}}_._A_FILTERS_START_SEARCH_._A_FILTERS_TOP_CLOSE_`.split(`.`)}}var I={name:`PageFilters`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:h,PageFiltersCheckbox:b,PageFiltersDefaultHide:T,PageFiltersExample:A},setup(){let{pageTitle:e}=M(),{dataFilterOptions:t,dataProps:n}=N(),{dataSlots:r}=P(),{dataEvents:i}=j(),{dataTranslate:a}=F();return{dataEvents:i,dataFilterOptions:t,dataProps:n,dataSlots:r,dataTranslate:a,pageTitle:e}}};function L(e,t,n,r,a,l){let d=o(`a-translation`),f=o(`page-filters-example`),p=o(`page-filters-default-hide`),m=o(`page-filters-checkbox`),h=o(`aloha-table-props`),g=o(`aloha-table-translate`),_=o(`aloha-table-css-vars`),v=o(`aloha-page`);return s(),i(v,{"page-title":e.pageTitle},{body:u(()=>[c(d,{tag:`p`,html:`_A_FILTERS_COMPONENT_DESCRIPTION_`}),c(f),c(p),c(m),c(h,{data:e.dataProps},null,8,[`data`]),c(h,{"table-label":`Filter`,data:e.dataFilterOptions},null,8,[`data`]),c(h,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),c(h,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),c(g,{data:e.dataTranslate},null,8,[`data`]),c(_,{files:`components/AFilters`})]),_:1},8,[`page-title`])}var R=p(I,[[`render`,L]]);export{R as default};