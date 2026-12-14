import{Mn as e,Sn as t,Tn as n,Xt as r,Zt as i,mn as a,nn as o,tn as s,vn as c}from"./chunk.vendor.BtQAk4eC.js";import{t as l}from"./chunk.AlohaExample.CvNnoriR.js";import{t as u}from"./chunk.AlohaPage.Ccbg45sq.js";import{t as d}from"./chunk.AlohaTableProps.BwWfUSZn.js";import{t as f}from"./chunk.ACard.BzG-NxKc.js";import{ht as p}from"./chunk.ASelect.2OcluSQc.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";var h={name:`PageCard`,components:{ACard:f,AlohaExample:l,AlohaPage:u,AlohaTableProps:d,ASkeletonItem:p},setup(){let e=n(!0),t=n(!0);return{actionCount:n(0),cardClickCount:n(0),codeBasic:`<a-card header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Applications selected for the next round.</p>
</a-card>`,codeClasses:`<a-card
  tag="section"
  aria-label="Applications"
  header-text="Applications"
  header-tag="h2"
  header-class="a_bg_primary_subtle"
  body-class="a_p_0"
  footer-class="a_text_right"
  actions-class="a_ml_auto"
>
  <template #actions>
    <button class="a_btn a_btn_secondary" type="button">Add</button>
  </template>
  <ul class="a_my_3"><li>Project Aloha</li><li>Community garden</li></ul>
  <template #footer>2 applications</template>
</a-card>`,codeClick:`<a-card
  tabindex="0"
  header-text="Project actions"
  header-tag="h2"
  @click="cardClickCount++"
>
  Click the card, or focus it and press Enter or Space.
  <template #actions>
    <button type="button" @click="editClickCount++">Edit</button>
  </template>
</a-card>
<p>Card activations: {{ cardClickCount }}; Edit clicks: {{ editClickCount }}</p>`,codeClickJs:`import { ref } from "vue";
const cardClickCount = ref(0);
const editClickCount = ref(0);

// For links, the click event can also cancel navigation:
const onCardClick = ({ $event }) => {
  $event.preventDefault();
};`,codeDisabled:`<button type="button" @click="disabled = !disabled">Toggle disabled</button>
<a-card :is-disabled="disabled" header-text="Project" href="/projects">
  <template #actions><button type="button">Edit</button></template>
  <label>Project name <input type="text" /></label>
</a-card>`,codeDisabledJs:`import { ref } from "vue";
const disabled = ref(true);`,codeHeader:`<a-card class="a_shadow_md">
  <template #header>
    <h2 class="a_fs_5 a_m_0">Budget <small>2026</small></h2>
  </template>
  <p class="a_mb_0">1.33 of 2.0 million € allocated.</p>
</a-card>`,codeLinks:`<a-card header-text="Projects" header-tag="h2" href="https://example.com/projects" target="_blank">
  Click anywhere on this card to open the external link.
</a-card>
<a-card header-text="Buttons documentation" :to="{ name: 'PageButton' }">
  The whole card is a Vue Router link.
</a-card>
<a-card href="/projects" link-text="Open projects">
  Body-only card: no title is needed.
</a-card>
<a-card href="/projects" link-text="Open projects">
  <template #header><h2 class="a_m_0 a_fs_5">Custom header</h2></template>
  The custom header also belongs to the clickable card.
</a-card>`,codeLoading:`<button type="button" @click="loading = !loading">Toggle loading</button>
<a-card
  header-text="Projects"
  header-tag="h2"
  :is-loading="loading"
  :skeleton="{ rows: 4, avatar: true, animated: false }"
  loading-text="Fetching projects"
>
  Projects have loaded.
</a-card>

<!-- Use a spinner instead -->
<a-card :is-loading="true" :skeleton="false" loading-text="Fetching projects" />`,codeLoadingJs:`import { ref } from "vue";
const loading = ref(true);`,codeSections:`<a-card header-text="Header only" header-tag="h2" />

<a-card>Body only</a-card>

<a-card>
  <template #footer>Footer only</template>
</a-card>

<a-card header-text="Header and footer" header-tag="h2">
  <template #footer>No empty body or double separator.</template>
</a-card>`,codeSkeleton:`<a-card :is-loading="true" :skeleton="{ count: 2 }">
  <template #skeleton="{ index }">
    <a-skeleton-item variant="heading" :width="index ? '50%' : '70%'" />
    <a-skeleton-item class="a_mt_2" />
  </template>
</a-card>`,codeSlots:`<a-card header-text="Decision draft" header-tag="h2">
  <template #actions>
    <button class="a_btn a_btn_secondary" type="button">Edit</button>
  </template>
  <p class="a_mb_0">Funding of 18,000 € for the project.</p>
  <template #footer>Review by a second person is required.</template>
</a-card>`,codeUndivided:`<a-card :is-divided="false" header-text="Portfolio" header-tag="h2">
  <p class="a_mb_0">Content without separator lines.</p>
  <template #footer>Updated today</template>
</a-card>`,dataEvents:[{name:`click`,description:`Payload: { props, $event }, matching AButton/ALink. Emitted once when the card surface or covering link is activated, including keyboard activation. Nested controls and nested cards do not activate the outer card. Loading and disabled cards do not emit. Call $event.preventDefault() from the payload to cancel link navigation.`}],dataProps:[{name:`is-loading`,type:`Boolean`,default:`false`,description:`Replace the body with a loading indicator and set aria-busy. Navigation and header/footer actions are blocked while loading.`},{name:`skeleton`,type:`Boolean / Object`,default:`true`,plugin:!0,description:`Loading appearance: true shows a skeleton (title: false, rows: 3), false shows a spinner. An object configures ASkeleton: rows, title, avatar, count, animated, rowHeight, throttle and text. is-loading controls loading even if the object sets loading: false. Has no effect when is-loading is false.`},{name:`loading-text`,type:`String`,default:`"_A_LOADING_LOADING_"`,plugin:!0,description:`Translated loading announcement for the skeleton or spinner. skeleton.text can override it for the skeleton.`},{name:`is-disabled`,type:`Boolean`,default:`false`,description:`Set aria-disabled and inert on the whole card. Slotted fields and actions cannot receive focus or user interaction; navigation is blocked. The card keeps its content.`},{name:`href`,type:`String`,description:`Makes the whole card clickable as a native link, including the header, body, footer and padding. Uses a covering link so slotted buttons, fields and other links stay independent.`},{name:`to`,type:`String / Object`,description:`Vue Router destination for the whole card; requires RouterLink registration. Takes precedence over href.`},{name:`target`,type:`String`,description:`Target of the card link. _blank adds rel=noopener noreferrer.`},{name:`link-text`,type:`String`,description:`Accessible label of the whole-card link (translated). Falls back to header-text, aria-label, then the URL or route path/name. Set a meaningful link-text for body-only cards or custom header slots; it does not create a visible title.`},{name:`is-divided`,type:`Boolean`,default:`true`,plugin:!0,description:`Show separator lines between adjacent sections. Set to false to hide the lines while keeping the outer border, backgrounds and padding.`},{name:`tag`,type:`String`,default:`"div"`,plugin:!0,description:`Root HTML tag, e.g. div, section or article. Give a section an accessible name with aria-label or aria-labelledby.`},{name:`header-text`,type:`String`,description:`Visible title text or translation key. The header slot takes precedence over the visible title; whole-card navigation remains active.`},{name:`header-tag`,type:`String`,default:`"p"`,plugin:!0,description:`Tag of the title. Choose h2–h6 to match the page heading hierarchy.`},{name:`always-translate`,type:`Boolean`,description:`Always translate the title, even when it does not follow the translation key format.`},{name:`extra`,type:`Object`,description:`Values for placeholders in the translated title.`},{name:`header-class`,type:`String / Array / Object`,plugin:!0,description:`Additional classes on the header container. Preserves the built-in layout classes; accepts Vue class binding syntax.`},{name:`body-class`,type:`String / Array / Object`,plugin:!0,description:`Additional classes on the body. Use a_p_0 for content such as a table that supplies its own spacing.`},{name:`footer-class`,type:`String / Array / Object`,plugin:!0,description:`Additional classes on the optional footer. Does not create a footer without the footer slot.`},{name:`actions-class`,type:`String / Array / Object`,plugin:!0,description:`Additional classes on the actions container. Does not create actions without the actions slot.`}],dataSlots:[{name:`default`,description:`Optional card body: text, forms, lists or other components. Omitted when the slot is empty (including v-if comments and whitespace).`},{name:`header`,description:`Custom header content replacing header-text. Supply your own heading.`},{name:`actions`,description:`Buttons or links beside the header. Also works without a title.`},{name:`footer`,description:`Optional footer below the body.`},{name:`skeleton`,description:`Custom skeleton layout inside ASkeleton while is-loading is true and skeleton is enabled. Receives { index } for each repetition. Use ASkeletonItem for placeholder shapes.`}],disabled:t,editClickCount:n(0),loading:e}}},g={class:`a_d_flex a_flex_column a_gap_3`};function _(n,l,u,d,f,p){let m=c(`a-card`),h=c(`aloha-example`),_=c(`a-skeleton-item`),v=c(`aloha-table-props`),y=c(`aloha-table-css-vars`),b=c(`aloha-page`);return a(),i(b,{"page-title":`ACard`},{body:t(()=>[l[27]||=r(`p`,null,`ACard groups a title and content in a card, with optional header actions and a footer. Its styles use the current theme colors, including dark themes.`,-1),o(h,{header:`Title and content`,"code-html":n.codeBasic},{default:t(()=>[o(m,{"header-text":`Portfolio`,"header-tag":`h2`},{default:t(()=>[...l[5]||=[r(`p`,{class:`a_mb_0`},`Applications selected for the next round.`,-1)]]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Actions and footer`,"code-html":n.codeSlots},{default:t(()=>[o(m,{"header-text":`Decision draft`,"header-tag":`h2`},{actions:t(()=>[...l[6]||=[r(`button`,{class:`a_btn a_btn_secondary`,type:`button`},`Edit`,-1)]]),footer:t(()=>[...l[7]||=[s(`Review by a second person is required.`,-1)]]),default:t(()=>[l[8]||=r(`p`,{class:`a_mb_0`},`Funding of 18,000 € for the project.`,-1)]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Custom header and styles`,"code-html":n.codeHeader},{default:t(()=>[o(m,{class:`a_shadow_md`},{header:t(()=>[...l[9]||=[r(`h2`,{class:`a_fs_5 a_m_0`},[s(`Budget `),r(`small`,null,`2026`)],-1)]]),default:t(()=>[l[10]||=r(`p`,{class:`a_mb_0`},`1.33 of 2.0 million € allocated.`,-1)]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Root tag and section classes`,"code-html":n.codeClasses},{default:t(()=>[o(m,{tag:`section`,"aria-label":`Applications`,"header-text":`Applications`,"header-tag":`h2`,"header-class":`a_bg_primary_subtle`,"body-class":`a_p_0`,"footer-class":`a_text_right`,"actions-class":`a_ml_auto`},{actions:t(()=>[...l[11]||=[r(`button`,{class:`a_btn a_btn_secondary`,type:`button`},`Add`,-1)]]),footer:t(()=>[...l[12]||=[s(`2 applications`,-1)]]),default:t(()=>[l[13]||=r(`ul`,{class:`a_my_3`},[r(`li`,null,`Project Aloha`),r(`li`,null,`Community garden`)],-1)]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Without separator lines`,"code-html":n.codeUndivided},{default:t(()=>[o(m,{"is-divided":!1,"header-text":`Portfolio`,"header-tag":`h2`},{footer:t(()=>[...l[14]||=[s(`Updated today`,-1)]]),default:t(()=>[l[15]||=r(`p`,{class:`a_mb_0`},`Content without separator lines.`,-1)]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Optional sections`,description:`Each section is optional. Only populated sections are rendered; the first and last sections keep their rounded corners. A header next to a footer gets one separator. Empty conditional slots do not leave padding behind.`,"code-html":n.codeSections},{default:t(()=>[r(`div`,g,[o(m,{"header-text":`Header only`,"header-tag":`h2`}),o(m,null,{default:t(()=>[...l[16]||=[s(`Body only`,-1)]]),_:1}),o(m,null,{footer:t(()=>[...l[17]||=[s(`Footer only`,-1)]]),_:1}),o(m,{"header-text":`Header and footer`,"header-tag":`h2`},{footer:t(()=>[...l[18]||=[s(`No empty body or double separator.`,-1)]]),_:1})])]),_:1},8,[`code-html`]),o(h,{header:`Loading and skeleton settings`,description:`is-loading controls loading. Configure skeleton with the props of ASkeleton or set it to false for a spinner. The body is replaced during loading; header and footer remain visible with their actions blocked.`,"code-html":n.codeLoading,"code-js":n.codeLoadingJs},{default:t(()=>[r(`button`,{class:`a_btn a_btn_secondary a_mb_3`,type:`button`,onClick:l[0]||=e=>n.loading=!n.loading},`Toggle loading`),o(m,{"header-text":`Projects`,"header-tag":`h2`,"is-loading":n.loading,skeleton:{rows:4,avatar:!0,animated:!1},"loading-text":`Fetching projects`},{default:t(()=>[...l[19]||=[s(`Projects have loaded.`,-1)]]),_:1},8,[`is-loading`]),o(m,{class:`a_mt_3`,"is-loading":!0,skeleton:!1,"loading-text":`Fetching projects`})]),_:1},8,[`code-html`,`code-js`]),o(h,{header:`Custom skeleton layout`,"code-html":n.codeSkeleton},{default:t(()=>[o(m,{"is-loading":!0,skeleton:{count:2}},{skeleton:t(({index:e})=>[o(_,{variant:`heading`,width:e?`50%`:`70%`},null,8,[`width`]),o(_,{class:`a_mt_2`})]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Whole-card links`,description:`href and to make the entire card clickable, including its padding. The link supports Tab, Enter, modified clicks and opening in a new tab. Buttons, fields and other links inside remain independent. With both props, to wins. Custom header slots and body-only or footer-only cards also support navigation; use link-text for an accessible label.`,"code-html":n.codeLinks},{default:t(()=>[o(m,{"header-text":`Projects`,"header-tag":`h2`,href:`https://example.com/projects`,target:`_blank`},{default:t(()=>[...l[20]||=[s(`Click anywhere on this card to open the external link.`,-1)]]),_:1}),o(m,{class:`a_mt_3`,"header-text":`Buttons documentation`,to:{name:`PageButton`}},{default:t(()=>[...l[21]||=[s(`The whole card is a Vue Router link.`,-1)]]),_:1}),o(m,{class:`a_mt_3`,href:`/projects`,"link-text":`Open projects`},{default:t(()=>[...l[22]||=[s(`Body-only card: no title is needed.`,-1)]]),_:1}),o(m,{class:`a_mt_3`,href:`/projects`,"link-text":`Open projects`},{header:t(()=>[...l[23]||=[r(`h2`,{class:`a_m_0 a_fs_5`},`Custom header`,-1)]]),default:t(()=>[l[24]||=s(`The custom header also belongs to the clickable card.`,-1)]),_:1})]),_:1},8,[`code-html`]),o(h,{header:`Click event and keyboard actions`,description:`For a card without href/to, add tabindex=0 and handle click. The card gets role=button and supports Enter and Space; repeated keydown does not repeat the action. Nested controls keep their own click behavior. For linked cards, tabindex is passed to the covering link, keeping a single tab stop.`,"code-html":n.codeClick,"code-js":n.codeClickJs},{default:t(()=>[o(m,{tabindex:`0`,"header-text":`Project actions`,"header-tag":`h2`,onClick:l[2]||=e=>n.cardClickCount++},{actions:t(()=>[r(`button`,{class:`a_btn a_btn_secondary`,type:`button`,onClick:l[1]||=e=>n.editClickCount++},`Edit`)]),default:t(()=>[l[25]||=s(`Click the card, or focus it and press Enter or Space.`,-1)]),_:1}),r(`p`,null,`Card activations: `+e(n.cardClickCount)+`; Edit clicks: `+e(n.editClickCount),1)]),_:1},8,[`code-html`,`code-js`]),l[28]||=r(`p`,null,`Linked cards and cards with a numeric tabindex have hover and keyboard-focus styling. Static informational cards have no hover treatment. Loading and disabled cards do not activate or show interactive hover styling. Customize --a_card_hover_bg, --a_card_hover_header_bg and --a_card_hover_border_color to match your theme. Native button cards keep native keyboard behavior.`,-1),o(h,{header:`Disabled card`,description:`The disabled card is inert: card navigation, slotted buttons and form controls cannot be activated or focused.`,"code-html":n.codeDisabled,"code-js":n.codeDisabledJs},{default:t(()=>[r(`button`,{class:`a_btn a_btn_secondary a_mb_3`,type:`button`,onClick:l[3]||=e=>n.disabled=!n.disabled},`Toggle disabled`),o(m,{"is-disabled":n.disabled,"header-text":`Project`,href:`/projects`},{actions:t(()=>[r(`button`,{class:`a_btn a_btn_secondary`,type:`button`,onClick:l[4]||=e=>n.actionCount++},`Edit`)]),default:t(()=>[l[26]||=r(`label`,null,[s(`Project name `),r(`input`,{type:`text`})],-1)]),_:1},8,[`is-disabled`]),r(`p`,null,`Edit clicks: `+e(n.actionCount),1)]),_:1},8,[`code-html`,`code-js`]),l[29]||=r(`p`,null,`Use utility classes for shadows, border colors and height (a_shadow_md, a_border_primary_subtle, a_height_100). Set is-divided to false to remove internal lines; the outer border stays visible. For a seamless dashboard card, also set --a_card_header_bg: transparent. All a_card CSS variables apply to ACard. Native attributes, classes and listeners are passed to the root element. Configure default appearance with AComponentsPlugin.`,-1),o(v,{data:n.dataProps},null,8,[`data`]),o(v,{"table-label":`Slots`,data:n.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),o(v,{"table-label":`Events`,data:n.dataEvents,columns:[`name`,`description`]},null,8,[`data`]),o(y,{files:`components/ACard`})]),_:1})}var v=m(h,[[`render`,_]]);export{v as default};