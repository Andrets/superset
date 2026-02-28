"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[3279],{236674:(e,t,i)=>{i.d(t,{Z:()=>d});var n=i(667294),a=i(751995),o=i(211965),l=i(61988),r=i(358593),s=i(313322);const c=a.iK.a`
  ${({theme:e})=>o.iv`
    font-size: ${e.typography.sizes.xl}px;
    display: flex;
    padding: 0 0 0 ${2*e.gridUnit}px;
  `};
`,d=({itemId:e,isStarred:t,showTooltip:i,saveFaveStar:a,fetchFaveStar:d})=>{(0,n.useEffect)((()=>{null==d||d(e)}),[d,e]);const p=(0,n.useCallback)((i=>{i.preventDefault(),a(e,!!t)}),[t,e,a]),u=(0,o.tZ)(c,{href:"#",onClick:p,className:"fave-unfave-icon",role:"button"},t?(0,o.tZ)(s.Z.FavoriteSelected,null):(0,o.tZ)(s.Z.FavoriteUnselected,null));return i?(0,o.tZ)(r.u,{id:"fave-unfave-tooltip",title:(0,l.t)("Click to favorite/unfavorite")},u):u}},232871:(e,t,i)=>{var n;i.d(t,{p:()=>n}),function(e){e.Dashboards="dashboards",e.Description="description",e.LastModified="lastModified",e.Owner="owner",e.Rows="rows",e.Sql="sql",e.Table="table",e.Tags="tags"}(n||(n={}))},767697:(e,t,i)=>{i.d(t,{pG:()=>x.p,ZP:()=>Z});var n=i(187185),a=i.n(n),o=i(667294),l=i(899612),r=i(751995),s=i(358593),c=i(355786),d=i(61988),p=i(313322),u=i(211965);const g=r.iK.div`
  font-weight: ${({theme:e})=>e.typography.weights.bold};
`,h=({text:e,header:t})=>{const i=(0,c.Z)(e);return(0,u.tZ)(o.Fragment,null,t&&(0,u.tZ)(g,null,t),i.map((e=>(0,u.tZ)("div",{key:e},e))))},f=16,m={dashboards:0,table:1,sql:2,rows:3,tags:4,description:5,owner:6,lastModified:7},y=r.iK.div`
  ${({theme:e,count:t})=>`\n    display: flex;\n    align-items: center;\n    padding: 8px 12px;\n    background-color: ${e.colors.grayscale.light4};\n    color: ${e.colors.grayscale.base};\n    font-size: ${e.typography.sizes.s}px;\n    min-width: ${24+32*t-f}px;\n    border-radius: ${e.borderRadius}px;\n    line-height: 1;\n  `}
`,v=r.iK.div`
  ${({theme:e,collapsed:t,last:i,onClick:n})=>`\n    display: flex;\n    align-items: center;\n    max-width: ${174+(i?0:f)}px;\n    min-width: ${t?16+(i?0:f):94+(i?0:f)}px;\n    padding-right: ${i?0:f}px;\n    cursor: ${n?"pointer":"default"};\n    & .metadata-icon {\n      color: ${n&&t?e.colors.primary.base:e.colors.grayscale.base};\n      padding-right: ${t?0:8}px;\n      & .anticon {\n        line-height: 0;\n      }\n    }\n    & .metadata-text {\n      min-width: 70px;\n      overflow: hidden;\n      text-overflow: ${t?"unset":"ellipsis"};\n      white-space: nowrap;\n      text-decoration: ${n?"underline":"none"};\n      line-height: 1.4;\n    }\n  `}
`,b=r.iK.div`
  display: -webkit-box;
  -webkit-line-clamp: 20;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`,w=({barWidth:e,contentType:t,collapsed:i,last:n=!1,tooltipPlacement:a})=>{const{icon:l,title:r,tooltip:c=r}=(e=>{const{type:t}=e;switch(t){case x.p.Dashboards:return{icon:p.Z.FundProjectionScreenOutlined,title:e.title,tooltip:e.description?(0,u.tZ)("div",null,(0,u.tZ)(h,{header:e.title,text:e.description})):void 0};case x.p.Description:return{icon:p.Z.BookOutlined,title:e.value};case x.p.LastModified:return{icon:p.Z.EditOutlined,title:e.value,tooltip:(0,u.tZ)("div",null,(0,u.tZ)(h,{header:(0,d.t)("Last modified"),text:e.value}),(0,u.tZ)(h,{header:(0,d.t)("Modified by"),text:e.modifiedBy}))};case x.p.Owner:return{icon:p.Z.UserOutlined,title:e.createdBy,tooltip:(0,u.tZ)("div",null,(0,u.tZ)(h,{header:(0,d.t)("Created by"),text:e.createdBy}),!!e.owners&&(0,u.tZ)(h,{header:(0,d.t)("Owners"),text:e.owners}),(0,u.tZ)(h,{header:(0,d.t)("Created on"),text:e.createdOn}))};case x.p.Rows:return{icon:p.Z.InsertRowBelowOutlined,title:e.title,tooltip:e.title};case x.p.Sql:return{icon:p.Z.ConsoleSqlOutlined,title:e.title,tooltip:e.title};case x.p.Table:return{icon:p.Z.Table,title:e.title,tooltip:e.title};case x.p.Tags:return{icon:p.Z.TagsOutlined,title:e.values.join(", "),tooltip:(0,u.tZ)("div",null,(0,u.tZ)(h,{header:(0,d.t)("Tags"),text:e.values}))};default:throw Error(`Invalid type provided: ${t}`)}})(t),[g,f]=(0,o.useState)(!1),m=(0,o.useRef)(null),y=l,{type:w,onClick:Z}=t;(0,o.useEffect)((()=>{f(!!m.current&&m.current.scrollWidth>m.current.clientWidth)}),[e,f,t]);const $=(0,u.tZ)(v,{collapsed:i,last:n,onClick:Z?()=>Z(w):void 0},(0,u.tZ)(y,{iconSize:"l",className:"metadata-icon"}),!i&&(0,u.tZ)("span",{ref:m,className:"metadata-text"},r));return g||i||c&&c!==r?(0,u.tZ)(s.u,{placement:a,title:(0,u.tZ)(b,null,c)},$):$};var x=i(232871);const Z=({items:e,tooltipPlacement:t="top"})=>{const[i,n]=(0,o.useState)(),[r,s]=(0,o.useState)(!1),c=a()(e,((e,t)=>e.type===t.type)).sort(((e,t)=>m[e.type]-m[t.type])),d=c.length;if(d<2)throw Error("The minimum number of items for the metadata bar is 2.");if(d>6)throw Error("The maximum number of items for the metadata bar is 6.");const p=(0,o.useCallback)((e=>{const t=110*d-f;n(e),s(Boolean(e&&e<t))}),[d]),{ref:g}=(0,l.NB)({onResize:p});return(0,u.tZ)(y,{ref:g,count:d},c.map(((e,n)=>(0,u.tZ)(w,{barWidth:i,key:n,contentType:e,collapsed:r,last:n===d-1,tooltipPlacement:t}))))}},852564:(e,t,i)=>{i.d(t,{u:()=>x});var n=i(573126),a=i(667294),o=i(211965),l=i(751995),r=i(61988),s=i(104715),c=i(358593),d=i(899612);const p=e=>o.iv`
  display: flex;
  font-size: ${e.typography.sizes.xl}px;
  font-weight: ${e.typography.weights.bold};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  & .dynamic-title,
  & .dynamic-title-input {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .dynamic-title {
    cursor: default;
  }
  & .dynamic-title-input {
    border: none;
    padding: 0;
    outline: none;

    &::placeholder {
      color: ${e.colors.grayscale.light1};
    }
  }

  & .input-sizer {
    position: absolute;
    left: -9999px;
    display: inline-block;
  }
`,u=({title:e,placeholder:t,onSave:i,canEdit:n,label:l})=>{const[s,u]=(0,a.useState)(!1),[g,h]=(0,a.useState)(e||""),f=(0,a.useRef)(null),[m,y]=(0,a.useState)(!1),{width:v,ref:b}=(0,d.NB)(),{width:w,ref:x}=(0,d.NB)({refreshMode:"debounce"});(0,a.useEffect)((()=>{h(e)}),[e]),(0,a.useEffect)((()=>{if(s&&null!=f&&f.current&&(f.current.focus(),f.current.setSelectionRange)){const{length:e}=f.current.value;f.current.setSelectionRange(e,e),f.current.scrollLeft=f.current.scrollWidth}}),[s]),(0,a.useLayoutEffect)((()=>{null!=b&&b.current&&(b.current.textContent=g||t)}),[g,t,b]),(0,a.useEffect)((()=>{f.current&&f.current.scrollWidth>f.current.clientWidth?y(!0):y(!1)}),[v,w]);const Z=(0,a.useCallback)((()=>{n&&!s&&u(!0)}),[n,s]),$=(0,a.useCallback)((()=>{if(!n)return;const t=g.trim();h(t),e!==t&&i(t),u(!1)}),[n,g,i,e]),S=(0,a.useCallback)((e=>{n&&s&&h(e.target.value)}),[n,s]),T=(0,a.useCallback)((e=>{var t;n&&"Enter"===e.key&&(e.preventDefault(),null==(t=f.current)||t.blur())}),[n]);return(0,o.tZ)("div",{css:p,ref:x},(0,o.tZ)(c.u,{id:"title-tooltip",title:m&&g&&!s?g:null},n?(0,o.tZ)("input",{className:"dynamic-title-input","aria-label":null!=l?l:(0,r.t)("Title"),ref:f,onChange:S,onBlur:$,onClick:Z,onKeyPress:T,placeholder:t,value:g,css:o.iv`
              cursor: ${s?"text":"pointer"};

              ${v&&v>0&&o.iv`
                width: ${v+1}px;
              `}
            `}):(0,o.tZ)("span",{className:"dynamic-title","aria-label":null!=l?l:(0,r.t)("Title"),ref:f},g)),(0,o.tZ)("span",{ref:b,className:"input-sizer","aria-hidden":!0,tabIndex:-1}))};var g=i(679789),h=i(236674),f=i(313322),m=i(835932);const y=e=>o.iv`
  width: ${8*e.gridUnit}px;
  height: ${8*e.gridUnit}px;
  padding: 0;
  border: 1px solid ${e.colors.primary.dark2};

  &.ant-btn > span.anticon {
    line-height: 0;
    transition: inherit;
  }

  &:hover:not(:focus) > span.anticon {
    color: ${e.colors.primary.light1};
  }
`,v=e=>o.iv`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: nowrap;
  justify-content: space-between;
  background-color: ${e.colors.grayscale.light5};
  height: ${16*e.gridUnit}px;
  padding: 0 ${4*e.gridUnit}px;

  .editable-title {
    overflow: hidden;

    & > input[type='button'],
    & > span {
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      white-space: nowrap;
    }
  }

  span[role='button'] {
    display: flex;
    height: 100%;
  }

  .title-panel {
    display: flex;
    align-items: center;
    min-width: 0;
    margin-right: ${12*e.gridUnit}px;
  }

  .right-button-panel {
    display: flex;
    align-items: center;
  }
`,b=e=>o.iv`
  display: flex;
  align-items: center;
  padding-left: ${2*e.gridUnit}px;

  & .fave-unfave-icon {
    padding: 0 ${e.gridUnit}px;

    &:first-of-type {
      padding-left: 0;
    }
  }
`,w=e=>o.iv`
  margin-left: ${2*e.gridUnit}px;
`,x=({editableTitleProps:e,showTitlePanelItems:t,certificatiedBadgeProps:i,showFaveStar:a,faveStarProps:c,titlePanelAdditionalItems:d,rightPanelAdditionalItems:p,additionalActionsMenu:x,menuDropdownProps:Z,showMenuDropdown:$=!0,tooltipProps:S})=>{const T=(0,l.Fg)();return(0,o.tZ)("div",{css:v,className:"header-with-actions"},(0,o.tZ)("div",{className:"title-panel"},(0,o.tZ)(u,e),t&&(0,o.tZ)("div",{css:b},(null==i?void 0:i.certifiedBy)&&(0,o.tZ)(g.Z,i),a&&(0,o.tZ)(h.Z,c),d)),(0,o.tZ)("div",{className:"right-button-panel"},p,(0,o.tZ)("div",{css:w},$&&(0,o.tZ)(s.Gj,(0,n.Z)({trigger:["click"],overlay:x},Z),(0,o.tZ)(m.Z,{css:y,buttonStyle:"tertiary","aria-label":(0,r.t)("Menu actions trigger"),tooltip:null==S?void 0:S.text,placement:null==S?void 0:S.placement},(0,o.tZ)(f.Z.MoreHoriz,{iconColor:T.colors.primary.dark2,iconSize:"l"}))))))}},946977:(e,t,i)=>{i.d(t,{Z:()=>b,u:()=>n});var n,a=i(573126),o=i(618446),l=i.n(o),r=i(667294),s=i(751995),c=i(61988),d=i(379521),p=i(104715),u=i(64158),g=i(397754),h=i(211965);!function(e){e.Default="Default",e.Small="Small"}(n||(n={}));const f=s.iK.div`
  margin: ${({theme:e})=>40*e.gridUnit}px 0;
`,m=s.iK.div`
  ${({scrollTable:e,theme:t})=>e&&`\n    flex: 1 1 auto;\n    margin-bottom: ${4*t.gridUnit}px;\n    overflow: auto;\n  `}

  .table-row {
    ${({theme:e,small:t})=>!t&&`height: ${11*e.gridUnit-1}px;`}

    .table-cell {
      ${({theme:e,small:t})=>t&&`\n        padding-top: ${e.gridUnit+1}px;\n        padding-bottom: ${e.gridUnit+1}px;\n        line-height: 1.45;\n      `}
    }
  }

  th[role='columnheader'] {
    z-index: 1;
    border-bottom: ${({theme:e})=>`${e.gridUnit-2}px solid ${e.colors.grayscale.light2}`};
    ${({small:e})=>e&&"padding-bottom: 0;"}
  }
`,y=s.iK.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${({theme:e})=>e.colors.grayscale.light5};

  ${({isPaginationSticky:e})=>e&&"\n        position: sticky;\n        bottom: 0;\n        left: 0;\n    "};

  .row-count-container {
    margin-top: ${({theme:e})=>2*e.gridUnit}px;
    color: ${({theme:e})=>e.colors.grayscale.base};
  }
`,v=({columns:e,data:t,pageSize:i,totalCount:o=t.length,initialPageIndex:s,initialSortBy:v=[],loading:b=!1,withPagination:w=!0,emptyWrapperType:x=n.Default,noDataText:Z,showRowCount:$=!0,serverPagination:S=!1,columnsForWrapText:T,onServerPagination:k=(()=>{}),scrollTopOnPagination:P=!1,...j})=>{const E={pageSize:null!=i?i:10,pageIndex:null!=s?s:0,sortBy:v},{getTableProps:C,getTableBodyProps:I,headerGroups:N,page:B,rows:D,prepareRow:O,pageCount:z,gotoPage:U,state:{pageIndex:R,pageSize:M,sortBy:F}}=(0,d.useTable)({columns:e,data:t,initialState:E,manualPagination:S,manualSortBy:S,pageCount:Math.ceil(o/E.pageSize)},d.useFilters,d.useSortBy,d.usePagination),A=w?B:D;let L;switch(x){case n.Small:L=({children:e})=>(0,h.tZ)(r.Fragment,null,e);break;case n.Default:default:L=({children:e})=>(0,h.tZ)(f,null,e)}const W=!b&&0===A.length,q=z>1&&w,K=(0,r.useRef)(null);return(0,r.useEffect)((()=>{S&&R!==E.pageIndex&&k({pageIndex:R})}),[R]),(0,r.useEffect)((()=>{S&&!l()(F,E.sortBy)&&k({pageIndex:0,sortBy:F})}),[F]),(0,h.tZ)(r.Fragment,null,(0,h.tZ)(m,(0,a.Z)({},j,{ref:K}),(0,h.tZ)(g.Z,{getTableProps:C,getTableBodyProps:I,prepareRow:O,headerGroups:N,rows:A,columns:e,loading:b,columnsForWrapText:T}),W&&(0,h.tZ)(L,null,Z?(0,h.tZ)(p.HY,{image:p.HY.PRESENTED_IMAGE_SIMPLE,description:Z}):(0,h.tZ)(p.HY,{image:p.HY.PRESENTED_IMAGE_SIMPLE}))),q&&(0,h.tZ)(y,{className:"pagination-container",isPaginationSticky:j.isPaginationSticky},(0,h.tZ)(u.Z,{totalPages:z||0,currentPage:z?R+1:0,onChange:e=>(e=>{var t;P&&(null==K||null==(t=K.current)||t.scroll(0,0)),U(e)})(e-1),hideFirstAndLastPageLinks:!0}),$&&(0,h.tZ)("div",{className:"row-count-container"},!b&&(0,c.t)("%s-%s of %s",M*R+(B.length&&1),M*R+B.length,o))))},b=r.memo(v)},676962:(e,t,i)=>{i.d(t,{Z:()=>n.Z,u:()=>n.u});var n=i(946977)},848273:(e,t,i)=>{i.d(t,{$3:()=>p,AN:()=>f,LS:()=>d,OY:()=>u,Qz:()=>g,_U:()=>h,g:()=>r});var n=i(431069),a=i(115926),o=i.n(a);const l=Object.freeze(["dashboard","chart","saved_query"]),r=Object.freeze({DASHBOARD:"dashboard",CHART:"chart",QUERY:"saved_query"}),s={saved_query:1,chart:2,dashboard:3},c=e=>{if(!l.includes(e))throw new Error(`objectType ${e} is invalid`);return s[e]};function d(e,t,i){n.Z.get({endpoint:`/api/v1/tag/${e}`}).then((({json:e})=>t(e.result))).catch((e=>i(e)))}function p({objectType:e,objectId:t,includeTypes:i=!1},a,o){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!l.includes(e))throw new Error(`objectType ${e} is invalid`);n.Z.get({endpoint:`/api/v1/${e}/${t}`}).then((({json:e})=>a(e.result.tags.filter((e=>1===e.type))))).catch((e=>o(e)))}function u({objectType:e,objectId:t},i,a,o){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!l.includes(e))throw new Error(`objectType ${e} is invalid`);n.Z.delete({endpoint:`/api/v1/tag/${c(e)}/${t}/${i.name}`}).then((({json:e})=>a(e?JSON.stringify(e):"Successfully Deleted Tagged Objects"))).catch((e=>{const t=e.message;return o(t||"Error Deleting Tagged Objects")}))}function g(e,t,i){const a=e.map((e=>e.name));n.Z.delete({endpoint:`/api/v1/tag/?q=${o().encode(a)}`}).then((({json:e})=>e.message?t(e.message):t("Successfully Deleted Tag"))).catch((e=>{const t=e.message;return i(t||"Error Deleting Tag")}))}function h({objectType:e,objectId:t,includeTypes:i=!1},a,o,l){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");const r=c(e);n.Z.post({endpoint:`/api/v1/tag/${r}/${t}/`,body:JSON.stringify({properties:{tags:[a]}}),parseMethod:"json",headers:{"Content-Type":"application/json"}}).then((({json:e})=>o(JSON.stringify(e)))).catch((e=>l(e)))}function f({tagIds:e=[],types:t},i,a){let o=`/api/v1/tag/get_objects/?tagIds=${e}`;t&&(o+=`&types=${t}`),n.Z.get({endpoint:o}).then((({json:e})=>i(e.result))).catch((e=>a(e)))}}}]);
//# sourceMappingURL=5215f35aa20d7bb2b8a9.chunk.js.map