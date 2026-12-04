import{t as e}from"./chunk.AlohaExample.DzqpArTl.js";import{t}from"./chunk.AlohaPage.CSukKDLO.js";import{t as n}from"./chunk.ATranslation.CNjMTgJ7.js";import{Gt as r,Ht as i,Jt as a,Lt as o,Ut as s,cn as c,mn as l,on as u,un as d,wn as f,zt as p}from"./chunk.vendor.DbolJ89Z.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function h(){return{codeBasic:`<div class="a_tile">
  <div class="a_tile__body">
    A tile groups related content on the surface.
  </div>
</div>`,codeClickable:`<div class="a_tile a_bg_primary_subtle_hover">
  <div class="a_tile__body">
    <h3 class="a_fs_5">
      <a class="a_stretched_link" href="/projects/1">Project Aloha</a>
    </h3>
    <p>The whole tile is clickable.</p>
  </div>
</div>`,codeColors:`<div class="a_tile a_border_primary_subtle">...</div>
<div class="a_tile a_border_danger">...</div>
<div class="a_tile a_shadow_md a_border_0">...</div>
<div class="a_tile a_border_style_dashed">...</div>`,codeGrid:`<div class="a_columns a_columns_count_3 a_columns_count_1_mobile">
  <div class="a_column a_column_1">
    <div class="a_tile a_height_100">...</div>
  </div>
  <div class="a_column a_column_1">
    <div class="a_tile a_height_100">...</div>
  </div>
  <div class="a_column a_column_1">
    <div class="a_tile a_height_100">...</div>
  </div>
</div>`,codeParts:`<div class="a_tile">
  <div class="a_tile__header">
    <h3 class="a_fs_5">Invoice 2026-114</h3>
  </div>
  <div class="a_tile__body">
    <p>Amount: 1.234,50 €</p>
    <p>Due on 01.12.2026</p>
  </div>
  <div class="a_tile__footer a_d_flex a_gap_2">
    <button class="a_btn a_btn_primary" type="button">Pay</button>
    <button class="a_btn a_btn_secondary" type="button">Details</button>
  </div>
</div>`}}var g={name:`PageTile`,components:{AlohaExample:e,AlohaPage:t,ATranslation:n},setup(){let{codeBasic:e,codeClickable:t,codeColors:n,codeGrid:r,codeParts:i}=h();return{codeBasic:e,codeClickable:t,codeColors:n,codeGrid:r,codeParts:i}}},_={class:`a_tile a_bg_primary_subtle_hover a_max_width_400px`},v={class:`a_tile__body`},y={class:`a_fs_5`},b={class:`a_columns a_columns_count_3 a_columns_count_1_mobile`},x={class:`a_tile a_height_100`},S={class:`a_tile__header`},C={class:`a_tile__body`},w={key:0,class:`a_mb_0`},T={key:1,class:`a_mb_0`};function E(e,t,n,m,h,g){let E=d(`a-translation`),D=d(`aloha-example`),O=d(`aloha-table-css-vars`),k=d(`aloha-page`);return u(),s(k,{"page-title":`_A_TILE_PAGE_NAME_`,"page-title-h1":`_A_TILE_PAGE_NAME_`},{body:l(()=>[a(E,{tag:`p`,html:`_A_TILE_PAGE_DESCRIPTION_`}),a(D,{"code-html":e.codeBasic,header:`_A_TILE_BASIC_HEADER_`,description:`_A_TILE_BASIC_DESCRIPTION_`},{default:l(()=>[...t[1]||=[i(`div`,{class:`a_tile a_max_width_400px`},[i(`div`,{class:`a_tile__body`},`A tile groups related content on the surface.`)],-1)]]),_:1},8,[`code-html`]),a(D,{"code-html":e.codeParts,header:`_A_TILE_PARTS_HEADER_`,description:`_A_TILE_PARTS_DESCRIPTION_`},{default:l(()=>[...t[2]||=[i(`div`,{class:`a_tile a_max_width_400px`},[i(`div`,{class:`a_tile__header`},[i(`h3`,{class:`a_fs_5`},`Invoice 2026-114`)]),i(`div`,{class:`a_tile__body`},[i(`p`,null,`Amount: 1.234,50 €`),i(`p`,{class:`a_mb_0`},`Due on 01.12.2026`)]),i(`div`,{class:`a_tile__footer a_d_flex a_gap_2`},[i(`button`,{class:`a_btn a_btn_primary`,type:`button`},`Pay`),i(`button`,{class:`a_btn a_btn_secondary`,type:`button`},`Details`)])],-1)]]),_:1},8,[`code-html`]),a(D,{"code-html":e.codeClickable,header:`_A_TILE_CLICKABLE_HEADER_`,description:`_A_TILE_CLICKABLE_DESCRIPTION_`},{default:l(()=>[i(`div`,_,[i(`div`,v,[i(`h3`,y,[i(`a`,{class:`a_stretched_link`,href:`#`,onClick:t[0]||=o(()=>{},[`prevent`])},`Project Aloha`)]),t[3]||=i(`p`,{class:`a_mb_0`},`The whole tile is clickable.`,-1)])])]),_:1},8,[`code-html`]),a(D,{"code-html":e.codeColors,header:`_A_TILE_COLORS_HEADER_`,description:`_A_TILE_COLORS_DESCRIPTION_`},{default:l(()=>[...t[4]||=[i(`div`,{class:`a_d_flex a_gap_3 a_flex_wrap`},[i(`div`,{class:`a_tile a_border_primary_subtle`},[i(`div`,{class:`a_tile__body`},[i(`code`,null,`a_border_primary_subtle`)])]),i(`div`,{class:`a_tile a_border_danger`},[i(`div`,{class:`a_tile__body`},[i(`code`,null,`a_border_danger`)])]),i(`div`,{class:`a_tile a_shadow_md a_border_0`},[i(`div`,{class:`a_tile__body`},[i(`code`,null,`a_shadow_md a_border_0`)])]),i(`div`,{class:`a_tile a_border_style_dashed`},[i(`div`,{class:`a_tile__body`},[i(`code`,null,`a_border_style_dashed`)])])],-1)]]),_:1},8,[`code-html`]),a(D,{"code-html":e.codeGrid,header:`_A_TILE_GRID_HEADER_`,description:`_A_TILE_GRID_DESCRIPTION_`},{default:l(()=>[i(`div`,b,[(u(),r(p,null,c(3,e=>i(`div`,{class:`a_column a_column_1`,key:e},[i(`div`,x,[i(`div`,S,`Tile `+f(e),1),i(`div`,C,[e===2?(u(),r(`p`,w,`A longer text. All tiles in the row get the same height with a_height_100.`)):(u(),r(`p`,T,`Text`))])])])),64))])]),_:1},8,[`code-html`]),a(O,{files:`utils/tile`})]),_:1})}var D=m(g,[[`render`,E]]);export{D as default};