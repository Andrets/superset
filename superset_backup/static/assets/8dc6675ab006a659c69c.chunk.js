"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[906],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},i=l(n(667294)),o=l(n(45697)),r=n(402371);function l(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,l=void 0===n?"div":n,s=function(e){var n=e.currentPage,o=e.totalPages,s=e.boundaryPagesRange,d=e.siblingPagesRange,u=e.hideEllipsis,c=e.hidePreviousAndNextPageLinks,g=e.hideFirstAndLastPageLinks,m=e.onChange,h=e.disabled,p=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,r.getPaginationModel)({currentPage:n,totalPages:o,boundaryPagesRange:s,siblingPagesRange:d,hideEllipsis:u,hidePreviousAndNextPageLinks:c,hideFirstAndLastPageLinks:g}),v=function(e,t,n){return function(o){var r,l,s,d=e[o.type],u=(l=(r=o).value,s=r.isDisabled,function(){!s&&n&&t!==l&&n(l)});return i.default.createElement(d,a({onClick:u},o))}}(t,n,m);return i.default.createElement(l,p,b.map((function(e){return v(a({},e,{isDisabled:!!h}))})))};return s.propTypes={currentPage:o.default.number.isRequired,totalPages:o.default.number.isRequired,boundaryPagesRange:o.default.number,siblingPagesRange:o.default.number,hideEllipsis:o.default.bool,hidePreviousAndNextPageLinks:o.default.bool,hideFirstAndLastPageLinks:o.default.bool,onChange:o.default.func,disabled:o.default.bool},s},t.iB=r.ITEM_TYPES},554070:(e,t,n)=>{n.d(t,{w:()=>s}),n(667294);var a=n(61988),i=n(358593),o=n(83379),r=n(491927),l=n(211965);const s=({user:e,date:t})=>{const n=(0,l.tZ)("span",{className:"no-wrap"},(0,r.L)(t));if(e){const t=(0,o.Z)(e),r=(0,a.t)("Modified by: %s",t);return(0,l.tZ)(i.u,{title:r,placement:"bottom"},n)}return n}},419259:(e,t,n)=>{n.d(t,{Z:()=>r});var a=n(667294),i=n(217198),o=n(211965);function r({title:e,description:t,onConfirm:n,children:r}){const[l,s]=(0,a.useState)(!1),[d,u]=(0,a.useState)([]),c=()=>{s(!1),u([])};return(0,o.tZ)(a.Fragment,null,null==r?void 0:r(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),s(!0),u(e)})),(0,o.tZ)(i.Z,{description:t,onConfirm:()=>{n(...d),c()},onHide:c,open:l,title:e}))}},217198:(e,t,n)=>{n.d(t,{Z:()=>g});var a=n(751995),i=n(61988),o=n(667294),r=n(9875),l=n(774069),s=n(49238),d=n(211965);const u=a.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,c=a.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function g({description:e,onConfirm:t,onHide:n,open:a,title:g}){const[m,h]=(0,o.useState)(!0),[p,b]=(0,o.useState)(""),v=()=>{b(""),t()};return(0,d.tZ)(l.default,{disablePrimaryButton:m,onHide:()=>{b(""),n()},onHandledPrimaryAction:v,primaryButtonName:(0,i.t)("delete"),primaryButtonType:"danger",show:a,title:g},(0,d.tZ)(c,null,e),(0,d.tZ)(u,null,(0,d.tZ)(s.lX,{htmlFor:"delete"},(0,i.t)('Type "%s" to confirm',(0,i.t)("DELETE"))),(0,d.tZ)(r.II,{type:"text",id:"delete",autoComplete:"off",value:p,onChange:e=>{var t;const n=null!=(t=e.target.value)?t:"";h(n.toUpperCase()!==(0,i.t)("DELETE")),b(n)},onPressEnter:()=>{m||v()}})))}},129848:(e,t,n)=>{n.d(t,{Z:()=>d}),n(667294);var a=n(751995),i=n(358593),o=n(313322),r=n(211965);const l=a.iK.span`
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
`;function d({actions:e}){return(0,r.tZ)(l,{className:"actions"},e.map(((e,t)=>{const n=o.Z[e.icon];return e.tooltip?(0,r.tZ)(i.u,{id:`${e.label}-tooltip`,title:e.tooltip,placement:e.placement,key:t},(0,r.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick},(0,r.tZ)(n,null))):(0,r.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick,key:t},(0,r.tZ)(n,null))})))}},586074:(e,t,n)=>{n.d(t,{Z:()=>E});var a=n(23279),i=n.n(a),o=n(667294),r=n(616550),l=n(473727),s=n(751995),d=n(211965),u=n(61988),c=n(294184),g=n.n(c),m=n(358593),h=n(104715),p=n(683862),b=n(835932),v=n(313322);const y=s.iK.div`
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
`,P=e=>d.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:f}=p.MainNav,E=e=>{var t,n,a;const[s,c]=(0,o.useState)("horizontal"),[E,S]=(0,o.useState)("nav-right");let _=!0;try{(0,r.k6)()}catch(e){_=!1}return(0,o.useEffect)((()=>{function t(){window.innerWidth<=767?c("inline"):c("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?S("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&S("nav-right-collapse")}t();const n=i()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,d.tZ)(y,null,(0,d.tZ)(h.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(p.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||_)&&t.usesRouter?(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:g()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:E},(0,d.tZ)(p.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,d.tZ)(f,{key:t,title:e.label,icon:(0,d.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(p.MainNav.Item,{key:e.label,css:P},(0,d.tZ)(m.u,{placement:"top",title:(0,u.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(p.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(a=e.buttons)?void 0:a.map(((e,t)=>(0,d.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},778768:(e,t,n)=>{n.r(t),n.d(t,{default:()=>w});var a=n(667294),i=n(115926),o=n.n(i),r=n(61988),l=n(431069),s=n(616550),d=n(473727),u=n(34858),c=n(440768),g=n(414114),m=n(586074),h=n(129848),p=n(83648),b=n(217198),v=n(419259),y=n(751995),P=n(313322),f=n(774069),E=n(211965);const S=y.iK.div`
  margin: ${({theme:e})=>2*e.gridUnit}px auto
    ${({theme:e})=>4*e.gridUnit}px auto;
`,_=y.iK.div`
  margin-bottom: ${({theme:e})=>10*e.gridUnit}px;

  .control-label {
    margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
  }

  .required {
    margin-left: ${({theme:e})=>e.gridUnit/2}px;
    color: ${({theme:e})=>e.colors.error.base};
  }

  textarea,
  input[type='text'] {
    padding: ${({theme:e})=>1.5*e.gridUnit}px
      ${({theme:e})=>2*e.gridUnit}px;
    border: 1px solid ${({theme:e})=>e.colors.grayscale.light2};
    border-radius: ${({theme:e})=>e.gridUnit}px;
    width: 50%;
  }

  input,
  textarea {
    flex: 1 1 auto;
  }

  textarea {
    width: 100%;
    height: 160px;
    resize: none;
  }

  input::placeholder,
  textarea::placeholder {
    color: ${({theme:e})=>e.colors.grayscale.light1};
  }
`,L=(0,g.ZP)((({addDangerToast:e,addSuccessToast:t,onLayerAdd:n,onHide:i,show:o,layer:l=null})=>{const[s,d]=(0,a.useState)(!0),[g,m]=(0,a.useState)(),[h,p]=(0,a.useState)(!0),b=null!==l,{state:{loading:v,resource:y},fetchResource:L,createResource:Z,updateResource:k}=(0,u.LE)("annotation_layer",(0,r.t)("annotation_layer"),e),w=()=>{m({name:"",descr:""})},x=()=>{p(!0),w(),i()},I=e=>{const{target:t}=e,n={...g,name:g?g.name:"",descr:g?g.descr:""};n[t.name]=t.value,m(n)};return(0,a.useEffect)((()=>{if(b&&(null==g||!g.id||l&&l.id!==g.id||h&&o)){if(o&&l&&null!==l.id&&!v){const e=l.id||0;L(e)}}else!b&&(!g||g.id||h&&o)&&w()}),[l,o]),(0,a.useEffect)((()=>{y&&m(y)}),[y]),(0,a.useEffect)((()=>{var e;null!=g&&null!=(e=g.name)&&e.length?d(!1):d(!0)}),[g?g.name:"",g?g.descr:""]),h&&o&&p(!1),(0,E.tZ)(f.default,{disablePrimaryButton:s,onHandledPrimaryAction:()=>{if(b){if(null!=g&&g.id){const e=g.id;delete g.id,delete g.created_by,k(e,g).then((e=>{e&&(x(),t((0,r.t)("Annotation template updated")))}))}}else g&&Z(g).then((e=>{e&&(n&&n(e),x(),t((0,r.t)("Annotation template created")))}))},onHide:x,primaryButtonName:b?(0,r.t)("Save"):(0,r.t)("Add"),show:o,width:"55%",title:(0,E.tZ)("h4",null,b?(0,E.tZ)(P.Z.EditAlt,{css:c.xL}):(0,E.tZ)(P.Z.PlusLarge,{css:c.xL}),b?(0,r.t)("Edit annotation layer properties"):(0,r.t)("Add annotation layer"))},(0,E.tZ)(S,null,(0,E.tZ)("h4",null,(0,r.t)("Basic information"))),(0,E.tZ)(_,null,(0,E.tZ)("div",{className:"control-label"},(0,r.t)("Annotation layer name"),(0,E.tZ)("span",{className:"required"},"*")),(0,E.tZ)("input",{name:"name",onChange:I,type:"text",value:null==g?void 0:g.name})),(0,E.tZ)(_,null,(0,E.tZ)("div",{className:"control-label"},(0,r.t)("description")),(0,E.tZ)("textarea",{name:"descr",value:null==g?void 0:g.descr,placeholder:(0,r.t)("Description (this can be seen in the list)"),onChange:I})))}));var Z=n(554070),k=n(400012);const w=(0,g.ZP)((function({addDangerToast:e,addSuccessToast:t,user:n}){const{state:{loading:i,resourceCount:g,resourceCollection:y,bulkSelectEnabled:P},hasPerm:f,fetchData:S,refreshData:_,toggleBulkSelect:w}=(0,u.Yi)("annotation_layer",(0,r.t)("Annotation layers"),e),[x,I]=(0,a.useState)(!1),[N,T]=(0,a.useState)(null),[A,$]=(0,a.useState)(null),M=f("can_write"),C=f("can_write"),R=f("can_write");function K(e){T(e),I(!0)}const U=[{id:"name",desc:!0}],F=(0,a.useMemo)((()=>[{accessor:"name",Header:(0,r.t)("Name"),Cell:({row:{original:{id:e,name:t}}})=>{let n=!0;try{(0,s.k6)()}catch(e){n=!1}return n?(0,E.tZ)(d.rU,{to:`/annotationlayer/${e}/annotation`},t):(0,E.tZ)("a",{href:`/annotationlayer/${e}/annotation`},t)}},{accessor:"descr",Header:(0,r.t)("Description")},{Cell:({row:{original:{changed_on_delta_humanized:e,changed_by:t}}})=>(0,E.tZ)(Z.w,{date:e,user:t}),Header:(0,r.t)("Last modified"),accessor:"changed_on",size:"xl"},{Cell:({row:{original:e}})=>{const t=[C?{label:"edit-action",tooltip:(0,r.t)("Edit template"),placement:"bottom",icon:"Edit",onClick:()=>K(e)}:null,R?{label:"delete-action",tooltip:(0,r.t)("Delete template"),placement:"bottom",icon:"Trash",onClick:()=>$(e)}:null].filter((e=>!!e));return(0,E.tZ)(h.Z,{actions:t})},Header:(0,r.t)("Actions"),id:"actions",disableSortBy:!0,hidden:!C&&!R,size:"xl"},{accessor:k.J.ChangedBy,hidden:!0}]),[R,M]),D=[];M&&D.push({name:(0,E.tZ)(a.Fragment,null,(0,E.tZ)("i",{className:"fa fa-plus"})," ",(0,r.t)("Annotation layer")),buttonStyle:"primary",onClick:()=>{K(null)}}),R&&D.push({name:(0,r.t)("Bulk select"),onClick:w,buttonStyle:"secondary"});const G=(0,a.useMemo)((()=>[{Header:(0,r.t)("Name"),key:"search",id:"name",input:"search",operator:p.p.Contains},{Header:(0,r.t)("Changed by"),key:"changed_by",id:"changed_by",input:"select",operator:p.p.RelationOneMany,unfilteredLabel:(0,r.t)("All"),fetchSelects:(0,c.tm)("annotation_layer","changed_by",(0,c.v$)((e=>(0,r.t)("An error occurred while fetching dataset datasource values: %s",e))),n),paginate:!0}]),[]),Y={title:(0,r.t)("No annotation layers yet"),image:"filter-results.svg",buttonAction:()=>K(null),buttonText:(0,E.tZ)(a.Fragment,null,(0,E.tZ)("i",{className:"fa fa-plus"})," ",(0,r.t)("Annotation layer"))};return(0,E.tZ)(a.Fragment,null,(0,E.tZ)(m.Z,{name:(0,r.t)("Annotation layers"),buttons:D}),(0,E.tZ)(L,{addDangerToast:e,layer:N,onLayerAdd:e=>{window.location.href=`/annotationlayer/${e}/annotation`},onHide:()=>{_(),I(!1)},show:x}),A&&(0,E.tZ)(b.Z,{description:(0,r.t)("This action will permanently delete the layer."),onConfirm:()=>{A&&(({id:n,name:a})=>{l.Z.delete({endpoint:`/api/v1/annotation_layer/${n}`}).then((()=>{_(),$(null),t((0,r.t)("Deleted: %s",a))}),(0,c.v$)((t=>e((0,r.t)("There was an issue deleting %s: %s",a,t)))))})(A)},onHide:()=>$(null),open:!0,title:(0,r.t)("Delete Layer?")}),(0,E.tZ)(v.Z,{title:(0,r.t)("Please confirm"),description:(0,r.t)("Are you sure you want to delete the selected layers?"),onConfirm:n=>{l.Z.delete({endpoint:`/api/v1/annotation_layer/?q=${o().encode(n.map((({id:e})=>e)))}`}).then((({json:e={}})=>{_(),t(e.message)}),(0,c.v$)((t=>e((0,r.t)("There was an issue deleting the selected layers: %s",t)))))}},(n=>{const a=R?[{key:"delete",name:(0,r.t)("Delete"),onSelect:n,type:"danger"}]:[];return(0,E.tZ)(p.Z,{className:"annotation-layers-list-view",columns:F,count:g,data:y,fetchData:S,filters:G,initialSort:U,loading:i,pageSize:25,bulkActions:a,bulkSelectEnabled:P,disableBulkSelect:w,addDangerToast:e,addSuccessToast:t,emptyState:Y,refreshData:_})})))}))},491927:(e,t,n)=>{n.d(t,{L:()=>i});var a=n(61988);function i(e=""){if("now"===e)return(0,a.t)("now");let[t,n,i]=e.split(" ");"a"!==t.toLowerCase()&&"an"!==t.toLowerCase()||(t="1");const o={year:["%s year","%s years"],years:["%s year","%s years"],month:["%s month","%s months"],months:["%s month","%s months"],week:["%s week","%s weeks"],weeks:["%s week","%s weeks"],day:["%s day","%s days"],days:["%s day","%s days"],hour:["%s hour","%s hours"],hours:["%s hour","%s hours"],minute:["%s minute","%s minutes"],minutes:["%s minute","%s minutes"],second:["%s second","%s seconds"],seconds:["%s second","%s seconds"]}[n];return o&&"1"===t?`${(0,a.tn)(o[0],o[1],t,t)} ${(0,a.t)(i)}`.slice(2):o?`${(0,a.tn)(o[0],o[1],t,t)} ${(0,a.t)(i)}`:e}},83379:(e,t,n)=>{function a(e){return e?`${e.first_name} ${e.last_name}`:""}n.d(t,{Z:()=>a})},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),i=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var o=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(o))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(o<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var r=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var l=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),u=d?0:1,c=[],g=i.createPageFunctionFactory(e);if(s||c.push(i.createFirstPageLink(e)),l||c.push(i.createPreviousPageLink(e)),1+2*u+2*r+2*o>=t){var m=a.createRange(1,t).map(g);c.push.apply(c,m)}else{var h=o,p=a.createRange(1,h).map(g),b=t+1-o,v=t,y=a.createRange(b,v).map(g),P=Math.min(Math.max(n-r,h+u+1),b-u-2*r-1),f=P+2*r,E=a.createRange(P,f).map(g);if(c.push.apply(c,p),!d){var S=P-1,_=(S===h+1?g:i.createFirstEllipsis)(S);c.push(_)}if(c.push.apply(c,E),!d){var L=f+1,Z=(L===b-1?g:i.createSecondEllipsis)(L);c.push(Z)}c.push.apply(c,y)}return l||c.push(i.createNextPageLink(e)),s||c.push(i.createLastPageLink(e)),c};var o=n(656590);t.ITEM_TYPES=o.ITEM_TYPES,t.ITEM_KEYS=o.ITEM_KEYS}}]);
//# sourceMappingURL=8dc6675ab006a659c69c.chunk.js.map