"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[8438],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},i=o(n(667294)),l=o(n(45697)),r=n(402371);function o(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,o=void 0===n?"div":n,s=function(e){var n=e.currentPage,l=e.totalPages,s=e.boundaryPagesRange,d=e.siblingPagesRange,c=e.hideEllipsis,u=e.hidePreviousAndNextPageLinks,g=e.hideFirstAndLastPageLinks,p=e.onChange,h=e.disabled,m=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,r.getPaginationModel)({currentPage:n,totalPages:l,boundaryPagesRange:s,siblingPagesRange:d,hideEllipsis:c,hidePreviousAndNextPageLinks:u,hideFirstAndLastPageLinks:g}),v=function(e,t,n){return function(l){var r,o,s,d=e[l.type],c=(o=(r=l).value,s=r.isDisabled,function(){!s&&n&&t!==o&&n(o)});return i.default.createElement(d,a({onClick:c},l))}}(t,n,p);return i.default.createElement(o,m,b.map((function(e){return v(a({},e,{isDisabled:!!h}))})))};return s.propTypes={currentPage:l.default.number.isRequired,totalPages:l.default.number.isRequired,boundaryPagesRange:l.default.number,siblingPagesRange:l.default.number,hideEllipsis:l.default.bool,hidePreviousAndNextPageLinks:l.default.bool,hideFirstAndLastPageLinks:l.default.bool,onChange:l.default.func,disabled:l.default.bool},s},t.iB=r.ITEM_TYPES},751794:(e,t,n)=>{n.d(t,{Z:()=>i});var a=n(667294);const i=()=>{const[e,t]=(0,a.useState)(0),[n,i]=(0,a.useState)(!1),l=(0,a.useRef)(null),r=(0,a.useRef)(null);return(0,a.useLayoutEffect)((()=>{var e;const n=()=>{const e=l.current;if(!e)return;const n=r.current,{scrollWidth:a,clientWidth:o,childNodes:s}=e;if(a>o){const e=6,a=(null==n?void 0:n.offsetWidth)||0,l=o-e,r=s.length;let d=0,c=0;for(let e=0;e<r;e+=1)l-d-a<=0&&(c+=1),d+=s[e].offsetWidth;r>1&&c?(i(!0),t(c)):(i(!1),t(1))}else i(!1),t(0)},a=new ResizeObserver(n),o=null==(e=l.current)?void 0:e.parentElement;return o&&a.observe(o),n(),()=>{a.disconnect()}}),[r.current]),[l,r,e,n]}},236674:(e,t,n)=>{n.d(t,{Z:()=>c});var a=n(667294),i=n(751995),l=n(211965),r=n(61988),o=n(358593),s=n(313322);const d=i.iK.a`
  ${({theme:e})=>l.iv`
    font-size: ${e.typography.sizes.xl}px;
    display: flex;
    padding: 0 0 0 ${2*e.gridUnit}px;
  `};
`,c=({itemId:e,isStarred:t,showTooltip:n,saveFaveStar:i,fetchFaveStar:c})=>{(0,a.useEffect)((()=>{null==c||c(e)}),[c,e]);const u=(0,a.useCallback)((n=>{n.preventDefault(),i(e,!!t)}),[t,e,i]),g=(0,l.tZ)(d,{href:"#",onClick:u,className:"fave-unfave-icon",role:"button"},t?(0,l.tZ)(s.Z.FavoriteSelected,null):(0,l.tZ)(s.Z.FavoriteUnselected,null));return n?(0,l.tZ)(o.u,{id:"fave-unfave-tooltip",title:(0,r.t)("Click to favorite/unfavorite")},g):g}},852564:(e,t,n)=>{n.d(t,{u:()=>P});var a=n(573126),i=n(667294),l=n(211965),r=n(751995),o=n(61988),s=n(104715),d=n(358593),c=n(899612);const u=e=>l.iv`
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
`,g=({title:e,placeholder:t,onSave:n,canEdit:a,label:r})=>{const[s,g]=(0,i.useState)(!1),[p,h]=(0,i.useState)(e||""),m=(0,i.useRef)(null),[b,v]=(0,i.useState)(!1),{width:f,ref:y}=(0,c.NB)(),{width:x,ref:P}=(0,c.NB)({refreshMode:"debounce"});(0,i.useEffect)((()=>{h(e)}),[e]),(0,i.useEffect)((()=>{if(s&&null!=m&&m.current&&(m.current.focus(),m.current.setSelectionRange)){const{length:e}=m.current.value;m.current.setSelectionRange(e,e),m.current.scrollLeft=m.current.scrollWidth}}),[s]),(0,i.useLayoutEffect)((()=>{null!=y&&y.current&&(y.current.textContent=p||t)}),[p,t,y]),(0,i.useEffect)((()=>{m.current&&m.current.scrollWidth>m.current.clientWidth?v(!0):v(!1)}),[f,x]);const w=(0,i.useCallback)((()=>{a&&!s&&g(!0)}),[a,s]),Z=(0,i.useCallback)((()=>{if(!a)return;const t=p.trim();h(t),e!==t&&n(t),g(!1)}),[a,p,n,e]),S=(0,i.useCallback)((e=>{a&&s&&h(e.target.value)}),[a,s]),$=(0,i.useCallback)((e=>{var t;a&&"Enter"===e.key&&(e.preventDefault(),null==(t=m.current)||t.blur())}),[a]);return(0,l.tZ)("div",{css:u,ref:P},(0,l.tZ)(d.u,{id:"title-tooltip",title:b&&p&&!s?p:null},a?(0,l.tZ)("input",{className:"dynamic-title-input","aria-label":null!=r?r:(0,o.t)("Title"),ref:m,onChange:S,onBlur:Z,onClick:w,onKeyPress:$,placeholder:t,value:p,css:l.iv`
              cursor: ${s?"text":"pointer"};

              ${f&&f>0&&l.iv`
                width: ${f+1}px;
              `}
            `}):(0,l.tZ)("span",{className:"dynamic-title","aria-label":null!=r?r:(0,o.t)("Title"),ref:m},p)),(0,l.tZ)("span",{ref:y,className:"input-sizer","aria-hidden":!0,tabIndex:-1}))};var p=n(679789),h=n(236674),m=n(313322),b=n(835932);const v=e=>l.iv`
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
`,f=e=>l.iv`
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
`,y=e=>l.iv`
  display: flex;
  align-items: center;
  padding-left: ${2*e.gridUnit}px;

  & .fave-unfave-icon {
    padding: 0 ${e.gridUnit}px;

    &:first-of-type {
      padding-left: 0;
    }
  }
`,x=e=>l.iv`
  margin-left: ${2*e.gridUnit}px;
`,P=({editableTitleProps:e,showTitlePanelItems:t,certificatiedBadgeProps:n,showFaveStar:i,faveStarProps:d,titlePanelAdditionalItems:c,rightPanelAdditionalItems:u,additionalActionsMenu:P,menuDropdownProps:w,showMenuDropdown:Z=!0,tooltipProps:S})=>{const $=(0,r.Fg)();return(0,l.tZ)("div",{css:f,className:"header-with-actions"},(0,l.tZ)("div",{className:"title-panel"},(0,l.tZ)(g,e),t&&(0,l.tZ)("div",{css:y},(null==n?void 0:n.certifiedBy)&&(0,l.tZ)(p.Z,n),i&&(0,l.tZ)(h.Z,d),c)),(0,l.tZ)("div",{className:"right-button-panel"},u,(0,l.tZ)("div",{css:x},Z&&(0,l.tZ)(s.Gj,(0,a.Z)({trigger:["click"],overlay:P},w),(0,l.tZ)(b.Z,{css:v,buttonStyle:"tertiary","aria-label":(0,o.t)("Menu actions trigger"),tooltip:null==S?void 0:S.text,placement:null==S?void 0:S.placement},(0,l.tZ)(m.Z.MoreHoriz,{iconColor:$.colors.primary.dark2,iconSize:"l"}))))))}},280663:(e,t,n)=>{n.d(t,{Z:()=>d});var a=n(667294),i=n(929119),l=n(751995),r=n(961337),o=n(211965);const s=l.iK.div`
  position: absolute;
  height: 100%;

  :hover .sidebar-resizer::after {
    background-color: ${({theme:e})=>e.colors.primary.base};
  }

  .sidebar-resizer {
    // @z-index-above-sticky-header (100) + 1 = 101
    z-index: 101;
  }

  .sidebar-resizer::after {
    display: block;
    content: '';
    width: 1px;
    height: 100%;
    margin: 0 auto;
  }
`,d=({id:e,initialWidth:t,minWidth:n,maxWidth:l,enable:d,children:c})=>{const[u,g]=function(e,t){const n=(0,a.useRef)(),[i,l]=(0,a.useState)(t);return(0,a.useEffect)((()=>{var t;n.current=null!=(t=n.current)?t:(0,r.rV)(r.dR.CommonResizableSidebarWidths,{}),n.current[e]&&l(n.current[e])}),[e]),[i,function(t){l(t),(0,r.LS)(r.dR.CommonResizableSidebarWidths,{...n.current,[e]:t})}]}(e,t);return(0,o.tZ)(a.Fragment,null,(0,o.tZ)(s,null,(0,o.tZ)(i.e,{enable:{right:d},handleClasses:{right:"sidebar-resizer"},size:{width:u,height:"100%"},minWidth:n,maxWidth:l,onResizeStop:(e,t,n,a)=>g(u+a.width)})),c(u))}},486057:(e,t,n)=>{n.d(t,{Z:()=>s});var a=n(211965),i=(n(667294),n(751995)),l=n(178186),r=n(313322),o=n(358593);const s=function({warningMarkdown:e,size:t,marginRight:n}){const s=(0,i.Fg)();return(0,a.tZ)(o.u,{id:"warning-tooltip",title:(0,a.tZ)(l.Z,{source:e})},(0,a.tZ)(r.Z.AlertSolid,{iconColor:s.colors.alert.base,iconSize:t,css:(0,a.iv)({marginRight:null!=n?n:2*s.gridUnit},"","")}))}},804793:(e,t,n)=>{n.r(t),n.d(t,{datasetReducer:()=>Pt,default:()=>Zt});var a=n(667294),i=n(616550),l=n(431069),r=n(61988),o=n(68492),s=n(115926),d=n.n(s),c=n(672570);const u=(e,t)=>{const[n,i]=(0,a.useState)([]),s=t?encodeURIComponent(t):void 0,u=(0,a.useCallback)((async e=>{let t,n=[],a=0;for(;void 0===t||n.length<t;){const i=d().encode_uri({filters:e,page:a});try{const e=await l.Z.get({endpoint:`/api/v1/dataset/?q=${i}`});({count:t}=e.json);const{json:{result:r}}=e;n=[...n,...r],a+=1}catch(e){(0,c.Gb)((0,r.t)("There was an error fetching dataset")),o.Z.error((0,r.t)("There was an error fetching dataset"),e)}}i(n)}),[]);(0,a.useEffect)((()=>{const n=[{col:"database",opr:"rel_o_m",value:null==e?void 0:e.id},{col:"schema",opr:"eq",value:s},{col:"sql",opr:"dataset_is_null_or_empty",value:!0}];t&&u(n)}),[null==e?void 0:e.id,t,s,u]);const g=(0,a.useMemo)((()=>null==n?void 0:n.map((e=>e.table_name))),[n]);return{datasets:n,datasetNames:g}};var g,p=n(852564),h=n(835932),m=n(313322),b=n(683862);!function(e){e[e.SelectDatabase=0]="SelectDatabase",e[e.SelectSchema=1]="SelectSchema",e[e.SelectTable=2]="SelectTable",e[e.ChangeDataset=3]="ChangeDataset"}(g||(g={}));var v=n(751995),f=n(211965);const y=v.iK.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  background-color: ${({theme:e})=>e.colors.grayscale.light5};
`,x=v.iK.div`
  width: ${({theme:e,width:t})=>null!=t?t:80*e.gridUnit}px;
  max-width: ${({theme:e,width:t})=>null!=t?t:80*e.gridUnit}px;
  flex-direction: column;
  flex: 1 0 auto;
`,P=v.iK.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`,w=v.iK.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
`,Z=(0,v.iK)(w)`
  flex: 1 0 auto;
  position: relative;
`,S=(0,v.iK)(w)`
  flex: 1 0 auto;
  height: auto;
`,$=(0,v.iK)(w)`
  flex: 0 0 auto;
  height: ${({theme:e})=>16*e.gridUnit}px;
  z-index: 0;
`,E=v.iK.div`
  ${({theme:e})=>`\n  flex: 0 0 auto;\n  height: ${16*e.gridUnit}px;\n  border-bottom: 2px solid ${e.colors.grayscale.light2};\n\n  .header-with-actions {\n    height: ${15.5*e.gridUnit}px;\n  }\n  `}
`,_=v.iK.div`
  ${({theme:e})=>`\n  margin: ${4*e.gridUnit}px;\n  font-size: ${e.typography.sizes.xl}px;\n  font-weight: ${e.typography.weights.bold};\n  `}
`,I=v.iK.div`
  ${({theme:e})=>`\n  height: 100%;\n  border-right: 1px solid ${e.colors.grayscale.light2};\n  `}
`,T=v.iK.div`
  width: 100%;
  position: relative;
`,k=v.iK.div`
  ${({theme:e})=>`\n  border-left: 1px solid ${e.colors.grayscale.light2};\n  color: ${e.colors.success.base};\n  `}
`,U=v.iK.div`
  ${({theme:e})=>`\n  height: ${16*e.gridUnit}px;\n  width: 100%;\n  border-top: 1px solid ${e.colors.grayscale.light2};\n  border-bottom: 1px solid ${e.colors.grayscale.light2};\n  color: ${e.colors.info.base};\n  border-top: ${e.gridUnit/4}px solid\n    ${e.colors.grayscale.light2};\n  padding: ${4*e.gridUnit}px;\n  display: flex;\n  justify-content: flex-end;\n  background-color: ${e.colors.grayscale.light5};\n  z-index: ${e.zIndex.max}\n  `}
`,C=v.iK.div`
  .ant-btn {
    span {
      margin-right: 0;
    }

    &:disabled {
      svg {
        color: ${({theme:e})=>e.colors.grayscale.light1};
      }
    }
  }
`,N=e=>f.iv`
  width: ${21.5*e.gridUnit}px;

  &:disabled {
    background-color: ${e.colors.grayscale.light3};
    color: ${e.colors.grayscale.light1};
  }
`,L=(0,r.t)("New dataset"),z={text:(0,r.t)("Select a database table and create dataset"),placement:"bottomRight"},M=()=>(0,f.tZ)(h.Z,{buttonStyle:"primary",tooltip:null==z?void 0:z.text,placement:null==z?void 0:z.placement,disabled:!0,css:N},(0,f.tZ)(m.Z.Save,{iconSize:"m"}),(0,r.t)("Save")),A=()=>(0,f.tZ)(b.Menu,null,(0,f.tZ)(b.Menu.Item,null,(0,r.t)("Settings")),(0,f.tZ)(b.Menu.Item,null,(0,r.t)("Delete")));function K({setDataset:e,title:t=L,editing:n=!1}){const i={title:null!=t?t:L,placeholder:L,onSave:t=>{e({type:g.ChangeDataset,payload:{name:"dataset_name",value:t}})},canEdit:!1,label:(0,r.t)("dataset name")};return(0,f.tZ)(C,null,n?(0,f.tZ)(p.u,{editableTitleProps:i,showTitlePanelItems:!1,showFaveStar:!1,faveStarProps:{itemId:1,saveFaveStar:()=>{}},titlePanelAdditionalItems:(0,f.tZ)(a.Fragment,null),rightPanelAdditionalItems:M(),additionalActionsMenu:A(),menuDropdownProps:{disabled:!0},tooltipProps:z}):(0,f.tZ)(_,null,t||L))}var R,F,D=n(782607),O=n(171262),j=n(573126),V=n(473727),G=n(355786),Y=n(493197),W=n(94301);function B(){return B=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},B.apply(this,arguments)}const X=({title:e,titleId:t,...n},i)=>a.createElement("svg",B({xmlns:"http://www.w3.org/2000/svg",width:160,height:166,fill:"none",ref:i,"aria-labelledby":t},n),e?a.createElement("title",{id:t},e):null,R||(R=a.createElement("path",{fill:"#FAFAFA",fillRule:"evenodd",d:"M123.638 8a.5.5 0 0 0-.5.5V158h28.758V8.5a.5.5 0 0 0-.5-.5zM84.793 40.643a.5.5 0 0 1 .5-.5h27.759a.5.5 0 0 1 .5.5V158H84.793zM46.95 72.285a.5.5 0 0 0-.5.5V158h28.758V72.785a.5.5 0 0 0-.5-.5zM8.604 93.715a.5.5 0 0 0-.5.5V158h28.758V94.215a.5.5 0 0 0-.5-.5z",clipRule:"evenodd"})),F||(F=a.createElement("path",{fill:"#D9D9D9",d:"M123.138 158h-.5v.5h.5zm28.758 0v.5h.5v-.5zm-38.344 0v.5h.5v-.5zm-28.759 0h-.5v.5h.5zm-38.344-.001h-.5v.5h.5zm28.758 0v.5h.5v-.5zM8.104 158h-.5v.5h.5zm28.758 0v.5h.5v-.5zM123.639 8.5v-1a1 1 0 0 0-1 1zm0 149.5V8.5h-1V158zm28.258-.5h-28.758v1h28.758zm-.5-149V158h1V8.5zm0 0h1a1 1 0 0 0-1-1zm-27.758 0h27.758v-1h-27.758zM85.293 39.643a1 1 0 0 0-1 1h1zm27.759 0H85.293v1h27.759zm1 1a1 1 0 0 0-1-1v1zm0 117.357V40.643h-1V158zm-29.259.5h28.759v-1H84.793zm-.5-117.857V158h1V40.643zM46.95 72.785v-1a1 1 0 0 0-1 1zm0 85.214V72.785h-1V158zm28.258-.5H46.45v1h28.758zm-.5-84.714V158h1V72.785zm0 0h1a1 1 0 0 0-1-1zm-27.758 0h27.758v-1H46.95zM8.604 94.215v-1a1 1 0 0 0-1 1zm0 63.785V94.215h-1V158zm28.258-.5H8.104v1h28.758zm-.5-63.285V158h1V94.215zm0 0h1a1 1 0 0 0-1-1zm-27.758 0h27.758v-1H8.604z"}))),q=(0,a.forwardRef)(X);var H=n(414114),J=n(34858),Q=n(83648),ee=n(730381),te=n.n(ee),ne=n(751794),ae=n(358593);const ie=v.iK.div`
  & > span {
    width: 100%;
    display: flex;

    .ant-tooltip-open {
      display: inline;
    }
  }
`,le=v.iK.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  width: 100%;
  vertical-align: bottom;
`,re=v.iK.span`
  &:not(:last-child)::after {
    content: ', ';
  }
`,oe=v.iK.div`
  .link {
    color: ${({theme:e})=>e.colors.grayscale.light5};
    display: block;
    text-decoration: underline;
  }
`,se=v.iK.span`
  ${({theme:e})=>`\n  cursor: pointer;\n  color: ${e.colors.primary.dark1};\n  font-weight: ${e.typography.weights.normal};\n  `}
`;function de({items:e,renderVisibleItem:t=(e=>e),renderTooltipItem:n=(e=>e),getKey:i=(e=>e),maxLinks:l=20}){const[o,s,d,c]=(0,ne.Z)(),u=(0,a.useMemo)((()=>e.length>l?e.length-l:void 0),[e,l]),g=(0,a.useMemo)((()=>(0,f.tZ)(le,{ref:o},e.map((e=>(0,f.tZ)(re,{key:i(e)},t(e)))))),[i,e,t]),p=(0,a.useMemo)((()=>e.slice(0,l).map((e=>(0,f.tZ)(oe,{key:i(e)},n(e))))),[i,e,l,n]);return(0,f.tZ)(ie,null,(0,f.tZ)(ae.u,{placement:"top",title:d?(0,f.tZ)(a.Fragment,null,p,u&&(0,f.tZ)("span",null,(0,r.t)("+ %s more",u))):null},g,c&&(0,f.tZ)(se,{ref:s},"+",d)))}const ce=e=>({key:e.id,to:`/superset/dashboard/${e.id}`,target:"_blank",rel:"noreferer noopener",children:e.dashboard_title}),ue=e=>f.iv`
  color: ${e.colors.grayscale.light5};
  text-decoration: underline;
  &:hover {
    color: inherit;
  }
`,ge=[{key:"slice_name",title:(0,r.t)("Chart"),width:"320px",sorter:!0,render:(e,t)=>(0,f.tZ)(V.rU,{to:t.url},t.slice_name)},{key:"owners",title:(0,r.t)("Chart owners"),width:"242px",render:(e,t)=>{var n,a;return(0,f.tZ)(de,{items:null!=(n=null==(a=t.owners)?void 0:a.map((e=>`${e.first_name} ${e.last_name}`)))?n:[]})}},{key:"last_saved_at",title:(0,r.t)("Chart last modified"),width:"209px",sorter:!0,defaultSortOrder:"descend",render:(e,t)=>t.last_saved_at?te().utc(t.last_saved_at).fromNow():null},{key:"last_saved_by.first_name",title:(0,r.t)("Chart last modified by"),width:"216px",sorter:!0,render:(e,t)=>t.last_saved_by?`${t.last_saved_by.first_name} ${t.last_saved_by.last_name}`:null},{key:"dashboards",title:(0,r.t)("Dashboard usage"),width:"420px",render:(e,t)=>(0,f.tZ)(de,{items:t.dashboards,renderVisibleItem:e=>(0,f.tZ)(V.rU,ce(e)),renderTooltipItem:e=>(0,f.tZ)(V.rU,(0,j.Z)({},ce(e),{css:ue})),getKey:e=>e.id})}],pe=e=>f.iv`
  && th.ant-table-cell {
    color: ${e.colors.grayscale.light1};
  }

  .ant-table-placeholder {
    display: none;
  }
`,he=(0,f.tZ)(a.Fragment,null,(0,f.tZ)(m.Z.PlusOutlined,{iconSize:"m",css:f.iv`
        & > .anticon {
          line-height: 0;
        }
      `}),(0,r.t)("Create chart with dataset")),me=(0,v.iK)(W.XJ)`
  margin: ${({theme:e})=>13*e.gridUnit}px 0;
`,be=({datasetId:e})=>{const{loading:t,recordCount:n,data:i,onChange:l}=(e=>{const{addDangerToast:t}=(0,H.e1)(),n=(0,a.useMemo)((()=>[{id:"datasource_id",operator:Q.p.Equals,value:e}]),[e]),{state:{loading:i,resourceCount:l,resourceCollection:o},fetchData:s}=(0,J.Yi)("chart",(0,r.t)("chart"),t,!0,[],n),d=(0,a.useMemo)((()=>o.map((e=>({...e,key:e.id})))),[o]),c=(0,a.useCallback)(((e,t,n)=>{var a,i;const l=(null!=(a=e.current)?a:1)-1,r=null!=(i=e.pageSize)?i:0,o=(0,G.Z)(n).filter((({columnKey:e})=>"string"==typeof e)).map((({columnKey:e,order:t})=>({id:e,desc:"descend"===t})));s({pageIndex:l,pageSize:r,sortBy:o,filters:[]})}),[s]);return(0,a.useEffect)((()=>{s({pageIndex:0,pageSize:25,sortBy:[{id:"last_saved_at",desc:!0}],filters:[]})}),[s]),{loading:i,recordCount:l,data:d,onChange:c}})(e),o=(0,a.useCallback)((()=>window.open(`/explore/?dataset_type=table&dataset_id=${e}`,"_blank")),[e]);return(0,f.tZ)("div",{css:i.length?null:pe},(0,f.tZ)(Y.ZP,{columns:ge,data:i,size:Y.ex.Middle,defaultPageSize:25,recordCount:n,loading:t,onChange:l}),i.length||t?null:(0,f.tZ)(me,{image:(0,f.tZ)(q,null),title:(0,r.t)("No charts"),description:(0,r.t)("This dataset is not used to power any charts."),buttonText:he,buttonAction:o}))},ve=(0,v.iK)(O.ZP)`
  ${({theme:e})=>`\n  margin-top: ${8.5*e.gridUnit}px;\n  padding-left: ${4*e.gridUnit}px;\n  padding-right: ${4*e.gridUnit}px;\n\n  .ant-tabs-top > .ant-tabs-nav::before {\n    width: ${50*e.gridUnit}px;\n  }\n  `}
`,fe=v.iK.div`
  ${({theme:e})=>`\n  .ant-badge {\n    width: ${8*e.gridUnit}px;\n    margin-left: ${2.5*e.gridUnit}px;\n  }\n  `}
`,ye={USAGE_TEXT:(0,r.t)("Usage"),COLUMNS_TEXT:(0,r.t)("Columns"),METRICS_TEXT:(0,r.t)("Metrics")},xe=({id:e})=>{const{usageCount:t}=(e=>{const[t,n]=(0,a.useState)(0),i=(0,a.useCallback)((()=>l.Z.get({endpoint:`/api/v1/dataset/${e}/related_objects`}).then((({json:e})=>{n(null==e?void 0:e.charts.count)})).catch((e=>{(0,c.Gb)((0,r.t)("There was an error fetching dataset's related objects")),o.Z.error(e)}))),[e]);return(0,a.useEffect)((()=>{e&&i()}),[e,i]),{usageCount:t}})(e),n=(0,f.tZ)(fe,null,(0,f.tZ)("span",null,ye.USAGE_TEXT),t>0&&(0,f.tZ)(D.Z,{count:t}));return(0,f.tZ)(ve,{moreIcon:null,fullWidth:!1},(0,f.tZ)(O.ZP.TabPane,{tab:ye.COLUMNS_TEXT,key:"1"}),(0,f.tZ)(O.ZP.TabPane,{tab:ye.METRICS_TEXT,key:"2"}),(0,f.tZ)(O.ZP.TabPane,{tab:n,key:"3"},(0,f.tZ)(be,{datasetId:e})))};var Pe=n(229487);const we=(e,t,n)=>{var a;return null==t||null==(a=t[e])||null==a.localeCompare?void 0:a.localeCompare(null==n?void 0:n[e])};var Ze=n(289419);const Se=v.iK.div`
  padding: ${({theme:e})=>8*e.gridUnit}px
    ${({theme:e})=>6*e.gridUnit}px;

  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`,$e=(0,v.iK)(W.XJ)`
  max-width: 50%;

  p {
    width: ${({theme:e})=>115*e.gridUnit}px;
  }
`,Ee=(0,r.t)("Datasets can be created from database tables or SQL queries. Select a database table to the left or "),_e=(0,r.t)("create dataset from SQL query"),Ie=(0,r.t)(" to open SQL Lab. From there you can save the query as a dataset."),Te=(0,r.t)("Select dataset source"),ke=(0,r.t)("No table columns"),Ue=(0,r.t)("This database table does not contain any data. Please select a different table."),Ce=(0,r.t)("An Error Occurred"),Ne=(0,r.t)("Unable to load columns for the selected table. Please select a different table."),Le=e=>{const{hasError:t,tableName:n,hasColumns:i}=e;let l="empty-dataset.svg",r=Te,o=(0,f.tZ)(a.Fragment,null,Ee,(0,f.tZ)(V.rU,{to:"/sqllab"},(0,f.tZ)("span",{role:"button",tabIndex:0},_e)),Ie);return t?(r=Ce,o=(0,f.tZ)(a.Fragment,null,Ne),l=void 0):n&&!i&&(l="no-columns.svg",r=ke,o=(0,f.tZ)(a.Fragment,null,Ue)),(0,f.tZ)(Se,null,(0,f.tZ)($e,{image:l,title:r,description:o}))};var ze;!function(e){e.ABSOLUTE="absolute",e.RELATIVE="relative"}(ze||(ze={}));const Me=v.iK.div`
  ${({theme:e,position:t})=>`\n  position: ${t};\n  margin: ${4*e.gridUnit}px\n    ${3*e.gridUnit}px\n    ${3*e.gridUnit}px\n    ${6*e.gridUnit}px;\n  font-size: ${6*e.gridUnit}px;\n  font-weight: ${e.typography.weights.medium};\n  padding-bottom: ${3*e.gridUnit}px;\n\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n\n  .anticon:first-of-type {\n    margin-right: ${4*e.gridUnit}px;\n  }\n\n  .anticon:nth-of-type(2) {\n    margin-left: ${4*e.gridUnit}px;\n  `}
`,Ae=v.iK.div`
  ${({theme:e})=>`\n  margin-left: ${6*e.gridUnit}px;\n  margin-bottom: ${3*e.gridUnit}px;\n  font-weight: ${e.typography.weights.bold};\n  `}
`,Ke=v.iK.div`
  ${({theme:e})=>`\n  padding: ${8*e.gridUnit}px\n    ${6*e.gridUnit}px;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  `}
`,Re=v.iK.div`
  ${({theme:e})=>`\n  max-width: 50%;\n  width: 200px;\n\n  img {\n    width: 120px;\n    margin-left: 40px;\n  }\n\n  div {\n    width: 100%;\n    margin-top: ${3*e.gridUnit}px;\n    text-align: center;\n    font-weight: ${e.typography.weights.normal};\n    font-size: ${e.typography.sizes.l}px;\n    color: ${e.colors.grayscale.light1};\n  }\n  `}
`,Fe=v.iK.div`
  ${({theme:e})=>`\n  position: relative;\n  margin: ${3*e.gridUnit}px;\n  margin-left: ${6*e.gridUnit}px;\n  height: calc(100% - ${60*e.gridUnit}px);\n  overflow: auto;\n  `}
`,De=v.iK.div`
  ${({theme:e})=>`\n  position: relative;\n  margin: ${3*e.gridUnit}px;\n  margin-left: ${6*e.gridUnit}px;\n  height: calc(100% - ${30*e.gridUnit}px);\n  overflow: auto;\n  `}
`,Oe=v.iK.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  right: 0;
`,je=(0,v.iK)(Pe.Z)`
  ${({theme:e})=>`\n  border: 1px solid ${e.colors.info.base};\n  padding: ${4*e.gridUnit}px;\n  margin: ${6*e.gridUnit}px ${6*e.gridUnit}px\n    ${8*e.gridUnit}px;\n  .view-dataset-button {\n    position: absolute;\n    top: ${4*e.gridUnit}px;\n    right: ${4*e.gridUnit}px;\n    font-weight: ${e.typography.weights.normal};\n\n    &:hover {\n      color: ${e.colors.secondary.dark3};\n      text-decoration: underline;\n    }\n  }\n  `}
`,Ve=(0,r.t)("Refreshing columns"),Ge=(0,r.t)("Table columns"),Ye=(0,r.t)("Loading"),We=["5","10","15","25"],Be=[{title:"Column Name",dataIndex:"name",key:"name",sorter:(e,t)=>we("name",e,t)},{title:"Datatype",dataIndex:"type",key:"type",width:"100px",sorter:(e,t)=>we("type",e,t)}],Xe=[{title:"Name",dataIndex:"name",key:"name",sorter:(e,t)=>we("name",e,t)},{title:"Type",dataIndex:"type",key:"type",width:"100px",sorter:(e,t)=>we("type",e,t)}],qe=(0,r.t)("This table already has a dataset associated with it. You can only associate one dataset with a table.\n"),He=(0,r.t)("View Dataset"),Je=({tableName:e,columnList:t,loading:n,hasError:i,datasets:l,isCustom:o})=>{var s;const d=(0,v.Fg)(),c=null!=(s=(null==t?void 0:t.length)>0)&&s,u=null==l?void 0:l.map((e=>e.table_name)),g=null==l?void 0:l.find((t=>t.table_name===e));let p,h;return n&&(h=(0,f.tZ)(Ke,null,(0,f.tZ)(Re,null,(0,f.tZ)("img",{alt:Ye,src:Ze}),(0,f.tZ)("div",null,Ve)))),n||(p=!n&&e&&c&&!i?(0,f.tZ)(a.Fragment,null,(0,f.tZ)(Ae,null,Ge),g?(0,f.tZ)(Fe,null,(0,f.tZ)(Oe,null,(0,f.tZ)(Y.ZP,{loading:n,size:Y.ex.Small,columns:o?Xe:Be,data:t,pageSizeOptions:We,defaultPageSize:25}))):(0,f.tZ)(De,null,(0,f.tZ)(Oe,null,(0,f.tZ)(Y.ZP,{loading:n,size:Y.ex.Small,columns:o?Xe:Be,data:t,pageSizeOptions:We,defaultPageSize:25})))):(0,f.tZ)(Le,{hasColumns:c,hasError:i,tableName:e})),(0,f.tZ)(a.Fragment,null,e&&(0,f.tZ)(a.Fragment,null,(null==u?void 0:u.includes(e))&&(b=g,(0,f.tZ)(je,{closable:!1,type:"info",showIcon:!0,message:(0,r.t)("This table already has a dataset"),description:(0,f.tZ)(a.Fragment,null,qe,(0,f.tZ)("span",{role:"button",onClick:()=>{window.open(null==b?void 0:b.explore_url,"_blank","noreferrer noopener popup=false")},tabIndex:0,className:"view-dataset-button"},He))})),(0,f.tZ)(Me,{position:!n&&c?ze.RELATIVE:ze.ABSOLUTE,title:e||""},e&&(0,f.tZ)(m.Z.Table,{iconColor:d.colors.grayscale.base}),e)),p,h);var b},Qe=({tableName:e,dbId:t,schema:n,setHasColumns:i,datasets:s,isCustom:d,customColumns:u})=>{const[g,p]=(0,a.useState)([]),[h,m]=(0,a.useState)(!1),[b,v]=(0,a.useState)(!1),y=(0,a.useRef)(e);return(0,a.useEffect)((()=>{y.current=e,e&&n&&t&&(async e=>{const{dbId:t,tableName:n,schema:a}=e;m(!0),null==i||i(!1);const s=`/api/v1/database/${t}/table/${n}/${a}/`;try{const e=await l.Z.get({endpoint:s});if((e=>{let t=!0;if("string"!=typeof(null==e?void 0:e.name)&&(t=!1),t&&!Array.isArray(e.columns)&&(t=!1),t&&e.columns.length>0){const n=e.columns.some(((e,t)=>{const n=(e=>{let t=!0;const n="The object provided to isITableColumn does match the interface.";return"string"!=typeof(null==e?void 0:e.name)&&(t=!1,console.error(`${n} The property 'name' is required and must be a string`)),t&&"string"!=typeof(null==e?void 0:e.type)&&(t=!1,console.error(`${n} The property 'type' is required and must be a string`)),t})(e);return n||console.error(`The provided object does not match the IDatabaseTable interface. columns[${t}] is invalid and does not match the ITableColumn interface`),!n}));t=!n}return t})(null==e?void 0:e.json)){const t=e.json;t.name===y.current&&(p(t.columns),null==i||i(t.columns.length>0),v(!1))}else p([]),null==i||i(!1),v(!0),(0,c.Gb)((0,r.t)("The API response from %s does not match the IDatabaseTable interface.",s)),o.Z.error((0,r.t)("The API response from %s does not match the IDatabaseTable interface.",s))}catch(e){p([]),null==i||i(!1),v(!0)}finally{m(!1)}})({tableName:e,dbId:t,schema:n})}),[e,t,n]),(0,a.useEffect)((()=>{d&&null!=u&&u.length?p(u):p([])}),[d,u]),(0,f.tZ)(Je,{columnList:g,hasError:b,loading:h,tableName:e,datasets:s,isCustom:d})};var et=n(517982),tt=n(961337);const nt=v.iK.div`
  ${({theme:e})=>`\n    padding: ${4*e.gridUnit}px;\n    // height: 100%; - TODO: find out need or not\n    background-color: ${e.colors.grayscale.light5};\n    position: relative;\n    .emptystate {\n      height: auto;\n      margin-top: ${17.5*e.gridUnit}px;\n    }\n    .section-title {\n      margin-top: ${5.5*e.gridUnit}px;\n      margin-bottom: ${11*e.gridUnit}px;\n      font-weight: ${e.typography.weights.bold};\n    }\n    .table-title {\n      margin-top: ${11*e.gridUnit}px;\n      margin-bottom: ${6*e.gridUnit}px;\n      font-weight: ${e.typography.weights.bold};\n    }\n    .options-list {\n      overflow: auto;\n      position: absolute;\n      bottom: 0;\n      top: ${92.25*e.gridUnit}px;\n      left: ${3.25*e.gridUnit}px;\n      right: 0;\n\n      .no-scrollbar {\n        margin-right: ${4*e.gridUnit}px;\n      }\n\n      .options {\n        cursor: pointer;\n        padding: ${1.75*e.gridUnit}px;\n        border-radius: ${e.borderRadius}px;\n        :hover {\n          background-color: ${e.colors.grayscale.light4}\n        }\n      }\n\n      .options-highlighted {\n        cursor: pointer;\n        padding: ${1.75*e.gridUnit}px;\n        border-radius: ${e.borderRadius}px;\n        background-color: ${e.colors.primary.dark1};\n        color: ${e.colors.grayscale.light5};\n      }\n\n      .options, .options-highlighted {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n      }\n    }\n    form > span[aria-label="refresh"] {\n      position: absolute;\n      top: ${69*e.gridUnit}px;\n      left: ${42.75*e.gridUnit}px;\n      font-size: ${4.25*e.gridUnit}px;\n    }\n    .table-form {\n      margin-bottom: ${8*e.gridUnit}px;\n    }\n    .loading-container {\n      position: absolute;\n      top: ${89.75*e.gridUnit}px;\n      left: 0;\n      right: 0;\n      text-align: center;\n      img {\n        width: ${20*e.gridUnit}px;\n        margin-bottom: ${2.5*e.gridUnit}px;\n      }\n      p {\n        color: ${e.colors.grayscale.light1};\n      }\n    }\n`}
`;function at({setDataset:e,dataset:t,datasetNames:n}){const{addDangerToast:i}=(0,H.e1)(),l=(0,a.useCallback)((t=>{e({type:g.SelectDatabase,payload:{db:t}})}),[e]);(0,a.useEffect)((()=>{const e=(0,tt.rV)(tt.dR.Database,null);e&&l(e)}),[l]);const o=(0,a.useCallback)((e=>(0,f.tZ)(et.ez,{table:null!=n&&n.includes(e.value)?{...e,extra:{warning_markdown:(0,r.t)("This table already has a dataset")}}:e})),[n]);return(0,f.tZ)(nt,null,(0,f.tZ)(et.ZP,(0,j.Z)({database:null==t?void 0:t.db,handleError:i,emptyState:(0,W.UX)(!1),onDbChange:l,onSchemaChange:t=>{t&&e({type:g.SelectSchema,payload:{name:"schema",value:t}})},onTableSelectChange:t=>{e({type:g.SelectTable,payload:{name:"table_name",value:t}})},sqlLabMode:!1,customTableOptionLabelRenderer:o},(null==t?void 0:t.schema)&&{schema:t.schema})))}var it=n(797381),lt=n(203741);const rt=["db","schema","table_name"],ot=[lt.Ph,lt.FY,lt.Eh,lt.TA],st=(0,H.ZP)((function({datasetObject:e,addDangerToast:t,hasColumns:n=!1,datasets:l}){const o=(0,i.k6)(),{createResource:s}=(0,J.LE)("dataset",(0,r.t)("dataset"),t),d=(0,r.t)("Select a database table."),c=(0,r.t)("Create dataset and create chart"),u=!(null!=e&&e.table_name)||!n||(null==l?void 0:l.includes(null==e?void 0:e.table_name));return(0,f.tZ)(a.Fragment,null,(0,f.tZ)(h.Z,{onClick:()=>{if(e){const t=(e=>{let t=0;const n=Object.keys(e).reduce(((n,a)=>(rt.includes(a)&&e[a]&&(t+=1),t)),0);return ot[n]})(e);(0,it.logEvent)(t,e)}else(0,it.logEvent)(lt.Ph,{});o.goBack()}},(0,r.t)("Cancel")),(0,f.tZ)(h.Z,{buttonStyle:"primary",disabled:u,tooltip:null!=e&&e.table_name?void 0:d,onClick:()=>{if(e){var t;const n={database:null==(t=e.db)?void 0:t.id,schema:e.schema,table_name:e.table_name};s(n).then((t=>{t&&"number"==typeof t&&((0,it.logEvent)(lt.P$,e),o.push(`/chart/add/?dataset=${e.table_name}`))}))}}},c))}));var dt=n(280663);function ct({header:e,leftPanel:t,datasetPanel:n,rightPanel:a,footer:i}){const l=(0,v.Fg)();return(0,f.tZ)(y,null,e&&(0,f.tZ)(E,null,e),(0,f.tZ)(Z,null,t&&(0,f.tZ)(dt.Z,{id:"dataset",initialWidth:80*l.gridUnit,minWidth:80*l.gridUnit,enable:!0},(e=>(0,f.tZ)(x,{width:e},(0,f.tZ)(I,null,t)))),(0,f.tZ)(P,null,(0,f.tZ)(S,null,n&&(0,f.tZ)(T,null,n),a&&(0,f.tZ)(k,null,a)),(0,f.tZ)($,null,i&&(0,f.tZ)(U,null,i)))))}var ut=n(810689),gt=n(9875),pt=n(49238);const ht=v.iK.div`
  ${({theme:e})=>` \n   display: flex;\n  flex-direction: column;\n  padding: ${4*e.gridUnit}px;\n  gap: ${e.gridUnit}px;\n  `}
`,mt=(0,a.memo)((({className:e,customPanelData:t,setCustomPanelData:n})=>(0,f.tZ)(ht,null,(0,f.tZ)(pt.lX,null,(0,r.t)("Dataset name")),(0,f.tZ)(gt.II,{placeholder:(0,r.t)("Enter dataset name"),value:t.datasetName,onChange:e=>{var t;const a=(null==(t=e.target)?void 0:t.value)||"";n((e=>({...e,datasetName:a})))}}),(0,f.tZ)(pt.lX,null,(0,r.t)("Dataset JSON")),(0,f.tZ)(ut.Ad,{showLoadingForImport:!0,name:"json_metadata",value:t.jsonMetadata,onChange:e=>n((t=>({...t,jsonMetadata:e||""}))),tabSize:2,width:"100%",height:"320px",setOptions:{enableBasicAutocompletion:!0,enableLiveAutocompletion:!0,enableSnippets:!0,showLineNumbers:!0,tabSize:2,showGutter:!0},wrapEnabled:!0}))));var bt=n(828216);const vt=(0,H.ZP)((function({customPanelData:e,canSave:t}){const n=(0,i.k6)(),o=(0,bt.I0)(),s=(0,r.t)("Select a database table."),d=(0,r.t)("Fill dataset name and JSON");return(0,f.tZ)(a.Fragment,null,(0,f.tZ)(h.Z,{onClick:()=>{n.goBack()}},(0,r.t)("Cancel")),(0,f.tZ)(h.Z,{buttonStyle:"primary",disabled:!t||!e.datasetName,tooltip:e.jsonMetadata||e.datasetName?void 0:s,onClick:async()=>{try{await l.Z.post({endpoint:"/api/v1/dataset/create_json_dataset",body:JSON.stringify({table_name:e.datasetName,json_payload:JSON.parse(e.jsonMetadata)}),headers:{"Content-Type":"application/json"}}),o((0,c.ws)((0,r.t)("Dataset created successfully.")))}catch(e){o((0,c.Gb)((0,r.t)("Something went wrong.")))}}},d))})),ft=["Rows","Columns","Facts"],yt=e=>{try{const t=JSON.parse(e);return!!ft.every((e=>Object.keys(t).includes(e)))}catch(e){return!1}},xt=e=>{let t={};try{t=JSON.parse(e)}catch(e){return[]}return"object"!=typeof t?[]:Object.keys(t).filter((e=>ft.includes(e))).map((e=>t[e].map((t=>({name:t,type:e}))))).flat()};function Pt(e,t){const n={...e||{}};switch(t.type){case g.SelectDatabase:return{...n,...t.payload,schema:null,table_name:null};case g.SelectSchema:return{...n,[t.payload.name]:t.payload.value,table_name:null};case g.SelectTable:return{...n,[t.payload.name]:t.payload.value};case g.ChangeDataset:return{...n,[t.payload.name]:t.payload.value};default:return null}}const wt="/tablemodelview/list/?pageIndex=0&sortColumn=changed_on_delta_humanized&sortOrder=desc";function Zt(){const[e,t]=(0,a.useReducer)(Pt,null),[n,l]=(0,a.useState)("standart"),[o,s]=(0,a.useState)({datasetName:"",jsonMetadata:'\n        {\n        "_comment":"Заполните ключи Rows, Columns, Facts и DataViz значениями через запятую",\n        "Rows": ["One"],\n        "Columns": ["Two", "Three"], \n        "Facts": ["fact one","fact two"],\n        "Data_viz":["postview_column"]\n    }'}),[d,c]=(0,a.useState)(!1),[g,p]=(0,a.useState)(!1),{datasets:m,datasetNames:b}=u(null==e?void 0:e.db,null==e?void 0:e.schema),{datasetId:v}=(0,i.UO)();(0,a.useEffect)((()=>{Number.isNaN(parseInt(v,10))||p(!0)}),[v]);const y=e=>(0,f.tZ)(h.Z,{block:!0,buttonStyle:n===e?"primary":"link",onClick:()=>l(e)},(0,r.t)(e)),x=yt(o.jsonMetadata);return(0,f.tZ)(ct,{header:(0,f.tZ)(K,{setDataset:t,title:null==e?void 0:e.table_name}),leftPanel:g?null:(0,f.tZ)(a.Fragment,null,(0,f.tZ)("div",{style:{display:"flex"}},y("standart"),y("custom")),"standart"===n?(0,f.tZ)(at,{setDataset:t,dataset:e,datasetNames:b}):(0,f.tZ)(mt,{customPanelData:o,setCustomPanelData:s})),datasetPanel:g?(0,f.tZ)(xe,{id:v}):(0,f.tZ)(Qe,{tableName:"custom"===n?o.datasetName:null==e?void 0:e.table_name,dbId:null==e||null==(P=e.db)?void 0:P.id,schema:null==e?void 0:e.schema,setHasColumns:c,datasets:m,isCustom:"custom"===n,customColumns:x?xt(o.jsonMetadata):[]}),footer:"standart"===n?(0,f.tZ)(st,{url:wt,datasetObject:e,hasColumns:d,datasets:b}):(0,f.tZ)(vt,{canSave:x,customPanelData:o})});var P}},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),i=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var l=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(l))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(l<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var r=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var o=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),c=d?0:1,u=[],g=i.createPageFunctionFactory(e);if(s||u.push(i.createFirstPageLink(e)),o||u.push(i.createPreviousPageLink(e)),1+2*c+2*r+2*l>=t){var p=a.createRange(1,t).map(g);u.push.apply(u,p)}else{var h=l,m=a.createRange(1,h).map(g),b=t+1-l,v=t,f=a.createRange(b,v).map(g),y=Math.min(Math.max(n-r,h+c+1),b-c-2*r-1),x=y+2*r,P=a.createRange(y,x).map(g);if(u.push.apply(u,m),!d){var w=y-1,Z=(w===h+1?g:i.createFirstEllipsis)(w);u.push(Z)}if(u.push.apply(u,P),!d){var S=x+1,$=(S===b-1?g:i.createSecondEllipsis)(S);u.push($)}u.push.apply(u,f)}return o||u.push(i.createNextPageLink(e)),s||u.push(i.createLastPageLink(e)),u};var l=n(656590);t.ITEM_TYPES=l.ITEM_TYPES,t.ITEM_KEYS=l.ITEM_KEYS}}]);
//# sourceMappingURL=6552a68e1b433dfb00a7.chunk.js.map