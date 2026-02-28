"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[4085],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},i=l(n(667294)),r=l(n(45697)),o=n(402371);function l(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,l=void 0===n?"div":n,s=function(e){var n=e.currentPage,r=e.totalPages,s=e.boundaryPagesRange,d=e.siblingPagesRange,u=e.hideEllipsis,c=e.hidePreviousAndNextPageLinks,m=e.hideFirstAndLastPageLinks,g=e.onChange,p=e.disabled,h=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,o.getPaginationModel)({currentPage:n,totalPages:r,boundaryPagesRange:s,siblingPagesRange:d,hideEllipsis:u,hidePreviousAndNextPageLinks:c,hideFirstAndLastPageLinks:m}),v=function(e,t,n){return function(r){var o,l,s,d=e[r.type],u=(l=(o=r).value,s=o.isDisabled,function(){!s&&n&&t!==l&&n(l)});return i.default.createElement(d,a({onClick:u},r))}}(t,n,g);return i.default.createElement(l,h,b.map((function(e){return v(a({},e,{isDisabled:!!p}))})))};return s.propTypes={currentPage:r.default.number.isRequired,totalPages:r.default.number.isRequired,boundaryPagesRange:r.default.number,siblingPagesRange:r.default.number,hideEllipsis:r.default.bool,hidePreviousAndNextPageLinks:r.default.bool,hideFirstAndLastPageLinks:r.default.bool,onChange:r.default.func,disabled:r.default.bool},s},t.iB=o.ITEM_TYPES},554070:(e,t,n)=>{n.d(t,{w:()=>s}),n(667294);var a=n(61988),i=n(358593),r=n(83379),o=n(491927),l=n(211965);const s=({user:e,date:t})=>{const n=(0,l.tZ)("span",{className:"no-wrap"},(0,o.L)(t));if(e){const t=(0,r.Z)(e),o=(0,a.t)("Modified by: %s",t);return(0,l.tZ)(i.u,{title:o,placement:"bottom"},n)}return n}},419259:(e,t,n)=>{n.d(t,{Z:()=>o});var a=n(667294),i=n(217198),r=n(211965);function o({title:e,description:t,onConfirm:n,children:o}){const[l,s]=(0,a.useState)(!1),[d,u]=(0,a.useState)([]),c=()=>{s(!1),u([])};return(0,r.tZ)(a.Fragment,null,null==o?void 0:o(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),s(!0),u(e)})),(0,r.tZ)(i.Z,{description:t,onConfirm:()=>{n(...d),c()},onHide:c,open:l,title:e}))}},217198:(e,t,n)=>{n.d(t,{Z:()=>m});var a=n(751995),i=n(61988),r=n(667294),o=n(9875),l=n(774069),s=n(49238),d=n(211965);const u=a.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,c=a.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function m({description:e,onConfirm:t,onHide:n,open:a,title:m}){const[g,p]=(0,r.useState)(!0),[h,b]=(0,r.useState)(""),v=()=>{b(""),t()};return(0,d.tZ)(l.default,{disablePrimaryButton:g,onHide:()=>{b(""),n()},onHandledPrimaryAction:v,primaryButtonName:(0,i.t)("delete"),primaryButtonType:"danger",show:a,title:m},(0,d.tZ)(c,null,e),(0,d.tZ)(u,null,(0,d.tZ)(s.lX,{htmlFor:"delete"},(0,i.t)('Type "%s" to confirm',(0,i.t)("DELETE"))),(0,d.tZ)(o.II,{type:"text",id:"delete",autoComplete:"off",value:h,onChange:e=>{var t;const n=null!=(t=e.target.value)?t:"";p(n.toUpperCase()!==(0,i.t)("DELETE")),b(n)},onPressEnter:()=>{g||v()}})))}},129848:(e,t,n)=>{n.d(t,{Z:()=>d}),n(667294);var a=n(751995),i=n(358593),r=n(313322),o=n(211965);const l=a.iK.span`
  white-space: nowrap;
  min-width: 100px;
  svg,
  i {
    margin-right: 8px;

    &:hover {
      path {
        fill: ${({theme:e})=>e.colors.primary.base};
      }
    }
  }
`,s=a.iK.span`
  color: ${({theme:e})=>e.colors.grayscale.base};
`;function d({actions:e}){return(0,o.tZ)(l,{className:"actions"},e.map(((e,t)=>{const n=r.Z[e.icon];return e.tooltip?(0,o.tZ)(i.u,{id:`${e.label}-tooltip`,title:e.tooltip,placement:e.placement,key:t},(0,o.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick},(0,o.tZ)(n,null))):(0,o.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick,key:t},(0,o.tZ)(n,null))})))}},586074:(e,t,n)=>{n.d(t,{Z:()=>y});var a=n(23279),i=n.n(a),r=n(667294),o=n(616550),l=n(473727),s=n(751995),d=n(211965),u=n(61988),c=n(294184),m=n.n(c),g=n(358593),p=n(104715),h=n(683862),b=n(835932),v=n(313322);const P=s.iK.div`
  margin-bottom: ${({theme:e})=>4*e.gridUnit}px;
  .header {
    font-weight: ${({theme:e})=>e.typography.weights.bold};
    margin-right: ${({theme:e})=>3*e.gridUnit}px;
    text-align: left;
    font-size: 18px;
    padding: ${({theme:e})=>3*e.gridUnit}px;
    display: inline-block;
    line-height: ${({theme:e})=>9*e.gridUnit}px;
  }
  .nav-right {
    display: flex;
    align-items: center;
    padding: ${({theme:e})=>3.5*e.gridUnit}px 0;
    margin-right: ${({theme:e})=>3*e.gridUnit}px;
    float: right;
    position: absolute;
    right: 0;
    ul.ant-menu-root {
      padding: 0px;
    }
    li[role='menuitem'] {
      border: 0;
      border-bottom: none;
      &:hover {
        border-bottom: transparent;
      }
    }
  }
  .nav-right-collapse {
    display: flex;
    align-items: center;
    padding: 14px 0;
    margin-right: 0;
    float: left;
    padding-left: 10px;
  }
  .menu {
    background-color: ${({theme:e})=>e.colors.grayscale.light5};
    .ant-menu-horizontal {
      line-height: inherit;
      .ant-menu-item {
        border-bottom: none;
        &:hover {
          border-bottom: none;
          text-decoration: none;
        }
      }
    }
    .ant-menu {
      padding: ${({theme:e})=>4*e.gridUnit}px 0px;
    }
  }

  .ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-item {
    margin: 0 ${({theme:e})=>e.gridUnit+1}px;
  }

  .menu .ant-menu-item {
    li,
    div {
      a,
      div {
        font-size: ${({theme:e})=>e.typography.sizes.s}px;
        color: ${({theme:e})=>e.colors.secondary.dark1};

        a {
          margin: 0;
          padding: ${({theme:e})=>2*e.gridUnit}px
            ${({theme:e})=>4*e.gridUnit}px;
          line-height: ${({theme:e})=>5*e.gridUnit}px;

          &:hover {
            text-decoration: none;
          }
        }
      }

      &.no-router a {
        padding: ${({theme:e})=>2*e.gridUnit}px
          ${({theme:e})=>4*e.gridUnit}px;
      }

      &.active a {
        background: ${({theme:e})=>e.colors.secondary.light4};
        border-radius: ${({theme:e})=>e.borderRadius}px;
      }
    }

    li.active > a,
    li.active > div,
    div.active > div,
    li > a:hover,
    li > a:focus,
    li > div:hover,
    div > div:hover,
    div > a:hover {
      background: ${({theme:e})=>e.colors.secondary.light4};
      border-bottom: none;
      border-radius: ${({theme:e})=>e.borderRadius}px;
      margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
      text-decoration: none;
    }
  }

  .btn-link {
    padding: 10px 0;
  }
  .ant-menu-horizontal {
    border: none;
  }
  @media (max-width: 767px) {
    .header,
    .nav-right {
      position: relative;
      margin-left: ${({theme:e})=>2*e.gridUnit}px;
    }
  }
  .ant-menu-submenu {
    span[role='img'] {
      position: absolute;
      right: ${({theme:e})=>-e.gridUnit-2}px;
      top: ${({theme:e})=>e.gridUnit+1}px !important;
    }
  }
  .dropdown-menu-links > div.ant-menu-submenu-title,
  .ant-menu-submenu-open.ant-menu-submenu-active > div.ant-menu-submenu-title {
    color: ${({theme:e})=>e.colors.primary.dark1};
  }
`,f=e=>d.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:E}=h.MainNav,y=e=>{var t,n,a;const[s,c]=(0,r.useState)("horizontal"),[y,_]=(0,r.useState)("nav-right");let S=!0;try{(0,o.k6)()}catch(e){S=!1}return(0,r.useEffect)((()=>{function t(){window.innerWidth<=767?c("inline"):c("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?_("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&_("nav-right-collapse")}t();const n=i()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,d.tZ)(P,null,(0,d.tZ)(p.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(h.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||S)&&t.usesRouter?(0,d.tZ)(h.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(h.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:m()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:y},(0,d.tZ)(h.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,d.tZ)(E,{key:t,title:e.label,icon:(0,d.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(h.MainNav.Item,{key:e.label,css:f},(0,d.tZ)(g.u,{placement:"top",title:(0,u.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(h.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(a=e.buttons)?void 0:a.map(((e,t)=>(0,d.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},936942:(e,t,n)=>{n.r(t),n.d(t,{default:()=>w});var a=n(667294),i=n(61988),r=n(431069),o=n(115926),l=n.n(o),s=n(34858),d=n(440768),u=n(414114),c=n(586074),m=n(217198),g=n(419259),p=n(129848),h=n(83648),b=n(751995),v=n(313322),P=n(774069),f=n(810689),E=n(211965);const y=b.iK.div`
  margin: ${({theme:e})=>2*e.gridUnit}px auto
    ${({theme:e})=>4*e.gridUnit}px auto;
`,_=(0,b.iK)(f.ry)`
  border-radius: ${({theme:e})=>e.borderRadius}px;
  border: 1px solid ${({theme:e})=>e.colors.secondary.light2};
`,S=b.iK.div`
  margin-bottom: ${({theme:e})=>10*e.gridUnit}px;

  .control-label {
    margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
  }

  .required {
    margin-left: ${({theme:e})=>e.gridUnit/2}px;
    color: ${({theme:e})=>e.colors.error.base};
  }

  input[type='text'] {
    padding: ${({theme:e})=>1.5*e.gridUnit}px
      ${({theme:e})=>2*e.gridUnit}px;
    border: 1px solid ${({theme:e})=>e.colors.grayscale.light2};
    border-radius: ${({theme:e})=>e.gridUnit}px;
    width: 50%;
  }
`,L=(0,u.ZP)((({addDangerToast:e,onCssTemplateAdd:t,onHide:n,show:r,cssTemplate:o=null})=>{const[l,u]=(0,a.useState)(!0),[c,m]=(0,a.useState)(null),[g,p]=(0,a.useState)(!0),h=null!==o,{state:{loading:b,resource:f},fetchResource:L,createResource:Z,updateResource:k}=(0,s.LE)("css_template",(0,i.t)("css_template"),e),w=()=>{p(!0),n()};return(0,a.useEffect)((()=>{if(h&&(null==c||!c.id||o&&(null==o?void 0:o.id)!==c.id||g&&r)){if(null!==(null==o?void 0:o.id)&&!b){const e=o.id||0;L(e)}}else!h&&(!c||c.id||g&&r)&&m({template_name:"",css:""})}),[o]),(0,a.useEffect)((()=>{f&&m(f)}),[f]),(0,a.useEffect)((()=>{var e;null!=c&&c.template_name.length&&null!=c&&null!=(e=c.css)&&e.length?u(!1):u(!0)}),[c?c.template_name:"",c?c.css:""]),g&&r&&p(!1),(0,E.tZ)(P.default,{disablePrimaryButton:l,onHandledPrimaryAction:()=>{if(h){if(null!=c&&c.id){const e=c.id;delete c.id,delete c.created_by,delete c.changed_by,delete c.changed_on_delta_humanized,k(e,c).then((e=>{e&&(t&&t(),w())}))}}else c&&Z(c).then((e=>{e&&(t&&t(),w())}))},onHide:w,primaryButtonName:h?(0,i.t)("Save"):(0,i.t)("Add"),show:r,width:"55%",title:(0,E.tZ)("h4",null,h?(0,E.tZ)(v.Z.EditAlt,{css:d.xL}):(0,E.tZ)(v.Z.PlusLarge,{css:d.xL}),h?(0,i.t)("Edit CSS template properties"):(0,i.t)("Add CSS template"))},(0,E.tZ)(y,null,(0,E.tZ)("h4",null,(0,i.t)("Basic information"))),(0,E.tZ)(S,null,(0,E.tZ)("div",{className:"control-label"},(0,i.t)("Name"),(0,E.tZ)("span",{className:"required"},"*")),(0,E.tZ)("input",{name:"template_name",onChange:e=>{const{target:t}=e,n={...c,template_name:c?c.template_name:"",css:c?c.css:""};n[t.name]=t.value,m(n)},type:"text",value:null==c?void 0:c.template_name})),(0,E.tZ)(S,null,(0,E.tZ)("div",{className:"control-label"},(0,i.t)("css"),(0,E.tZ)("span",{className:"required"},"*")),(0,E.tZ)(_,{onChange:e=>{const t={...c,template_name:c?c.template_name:"",css:e};m(t)},value:null==c?void 0:c.css,width:"100%"})))}));var Z=n(554070),k=n(400012);const w=(0,u.ZP)((function({addDangerToast:e,addSuccessToast:t,user:n}){const{state:{loading:o,resourceCount:u,resourceCollection:b,bulkSelectEnabled:v},hasPerm:P,fetchData:f,refreshData:y,toggleBulkSelect:_}=(0,s.Yi)("css_template",(0,i.t)("CSS templates"),e),[S,w]=(0,a.useState)(!1),[I,T]=(0,a.useState)(null),x=P("can_write"),N=P("can_write"),A=P("can_write"),[$,M]=(0,a.useState)(null),C=[{id:"template_name",desc:!0}],R=(0,a.useMemo)((()=>[{accessor:"template_name",Header:(0,i.t)("Name")},{Cell:({row:{original:{changed_on_delta_humanized:e,changed_by:t}}})=>(0,E.tZ)(Z.w,{date:e,user:t}),Header:(0,i.t)("Last modified"),accessor:"changed_on_delta_humanized",size:"xl",disableSortBy:!0},{Cell:({row:{original:e}})=>{const t=[N?{label:"edit-action",tooltip:(0,i.t)("Edit template"),placement:"bottom",icon:"Edit",onClick:()=>(T(e),void w(!0))}:null,A?{label:"delete-action",tooltip:(0,i.t)("Delete template"),placement:"bottom",icon:"Trash",onClick:()=>M(e)}:null].filter((e=>!!e));return(0,E.tZ)(p.Z,{actions:t})},Header:(0,i.t)("Actions"),id:"actions",disableSortBy:!0,hidden:!N&&!A,size:"xl"},{accessor:k.J.ChangedBy,hidden:!0}]),[A,x]),K={name:(0,i.t)("CSS templates")},U=[];x&&U.push({name:(0,E.tZ)(a.Fragment,null,(0,E.tZ)("i",{className:"fa fa-plus"})," ",(0,i.t)("CSS template")),buttonStyle:"primary",onClick:()=>{T(null),w(!0)}}),A&&U.push({name:(0,i.t)("Bulk select"),onClick:_,buttonStyle:"secondary"}),K.buttons=U;const F=(0,a.useMemo)((()=>[{Header:(0,i.t)("Name"),key:"search",id:"template_name",input:"search",operator:h.p.Contains},{Header:(0,i.t)("Modified by"),key:"changed_by",id:"changed_by",input:"select",operator:h.p.RelationOneMany,unfilteredLabel:(0,i.t)("All"),fetchSelects:(0,d.tm)("css_template","changed_by",(0,d.v$)((e=>(0,i.t)("An error occurred while fetching dataset datasource values: %s",e))),n),paginate:!0}]),[]);return(0,E.tZ)(a.Fragment,null,(0,E.tZ)(c.Z,K),(0,E.tZ)(L,{addDangerToast:e,cssTemplate:I,onCssTemplateAdd:()=>y(),onHide:()=>w(!1),show:S}),$&&(0,E.tZ)(m.Z,{description:(0,i.t)("This action will permanently delete the template."),onConfirm:()=>{$&&(({id:n,template_name:a})=>{r.Z.delete({endpoint:`/api/v1/css_template/${n}`}).then((()=>{y(),M(null),t((0,i.t)("Deleted: %s",a))}),(0,d.v$)((t=>e((0,i.t)("There was an issue deleting %s: %s",a,t)))))})($)},onHide:()=>M(null),open:!0,title:(0,i.t)("Delete Template?")}),(0,E.tZ)(g.Z,{title:(0,i.t)("Please confirm"),description:(0,i.t)("Are you sure you want to delete the selected templates?"),onConfirm:n=>{r.Z.delete({endpoint:`/api/v1/css_template/?q=${l().encode(n.map((({id:e})=>e)))}`}).then((({json:e={}})=>{y(),t(e.message)}),(0,d.v$)((t=>e((0,i.t)("There was an issue deleting the selected templates: %s",t)))))}},(n=>{const a=A?[{key:"delete",name:(0,i.t)("Delete"),onSelect:n,type:"danger"}]:[];return(0,E.tZ)(h.Z,{className:"css-templates-list-view",columns:R,count:u,data:b,fetchData:f,filters:F,initialSort:C,loading:o,pageSize:25,bulkActions:a,bulkSelectEnabled:v,disableBulkSelect:_,addDangerToast:e,addSuccessToast:t,refreshData:y})})))}))},491927:(e,t,n)=>{n.d(t,{L:()=>i});var a=n(61988);function i(e=""){if("now"===e)return(0,a.t)("now");let[t,n,i]=e.split(" ");"a"!==t.toLowerCase()&&"an"!==t.toLowerCase()||(t="1");const r={year:["%s year","%s years"],years:["%s year","%s years"],month:["%s month","%s months"],months:["%s month","%s months"],week:["%s week","%s weeks"],weeks:["%s week","%s weeks"],day:["%s day","%s days"],days:["%s day","%s days"],hour:["%s hour","%s hours"],hours:["%s hour","%s hours"],minute:["%s minute","%s minutes"],minutes:["%s minute","%s minutes"],second:["%s second","%s seconds"],seconds:["%s second","%s seconds"]}[n];return r&&"1"===t?`${(0,a.tn)(r[0],r[1],t,t)} ${(0,a.t)(i)}`.slice(2):r?`${(0,a.tn)(r[0],r[1],t,t)} ${(0,a.t)(i)}`:e}},83379:(e,t,n)=>{function a(e){return e?`${e.first_name} ${e.last_name}`:""}n.d(t,{Z:()=>a})},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),i=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var r=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var o=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(o))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(o<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var l=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),u=d?0:1,c=[],m=i.createPageFunctionFactory(e);if(s||c.push(i.createFirstPageLink(e)),l||c.push(i.createPreviousPageLink(e)),1+2*u+2*o+2*r>=t){var g=a.createRange(1,t).map(m);c.push.apply(c,g)}else{var p=r,h=a.createRange(1,p).map(m),b=t+1-r,v=t,P=a.createRange(b,v).map(m),f=Math.min(Math.max(n-o,p+u+1),b-u-2*o-1),E=f+2*o,y=a.createRange(f,E).map(m);if(c.push.apply(c,h),!d){var _=f-1,S=(_===p+1?m:i.createFirstEllipsis)(_);c.push(S)}if(c.push.apply(c,y),!d){var L=E+1,Z=(L===b-1?m:i.createSecondEllipsis)(L);c.push(Z)}c.push.apply(c,P)}return l||c.push(i.createNextPageLink(e)),s||c.push(i.createLastPageLink(e)),c};var r=n(656590);t.ITEM_TYPES=r.ITEM_TYPES,t.ITEM_KEYS=r.ITEM_KEYS}}]);
//# sourceMappingURL=74bc9ed796398b9f149d.chunk.js.map