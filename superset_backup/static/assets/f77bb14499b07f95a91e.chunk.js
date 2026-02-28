"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7177],{452630:(e,t,a)=>{t.iB=t.YM=void 0;var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},i=o(a(667294)),r=o(a(45697)),l=a(402371);function o(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,a=e.WrapperComponent,o=void 0===a?"div":a,s=function(e){var a=e.currentPage,r=e.totalPages,s=e.boundaryPagesRange,u=e.siblingPagesRange,d=e.hideEllipsis,c=e.hidePreviousAndNextPageLinks,p=e.hideFirstAndLastPageLinks,g=e.onChange,h=e.disabled,m=function(e,t){var a={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(a[n]=e[n]);return a}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,l.getPaginationModel)({currentPage:a,totalPages:r,boundaryPagesRange:s,siblingPagesRange:u,hideEllipsis:d,hidePreviousAndNextPageLinks:c,hideFirstAndLastPageLinks:p}),v=function(e,t,a){return function(r){var l,o,s,u=e[r.type],d=(o=(l=r).value,s=l.isDisabled,function(){!s&&a&&t!==o&&a(o)});return i.default.createElement(u,n({onClick:d},r))}}(t,a,g);return i.default.createElement(o,m,b.map((function(e){return v(n({},e,{isDisabled:!!h}))})))};return s.propTypes={currentPage:r.default.number.isRequired,totalPages:r.default.number.isRequired,boundaryPagesRange:r.default.number,siblingPagesRange:r.default.number,hideEllipsis:r.default.bool,hidePreviousAndNextPageLinks:r.default.bool,hideFirstAndLastPageLinks:r.default.bool,onChange:r.default.func,disabled:r.default.bool},s},t.iB=l.ITEM_TYPES},554070:(e,t,a)=>{a.d(t,{w:()=>s}),a(667294);var n=a(61988),i=a(358593),r=a(83379),l=a(491927),o=a(211965);const s=({user:e,date:t})=>{const a=(0,o.tZ)("span",{className:"no-wrap"},(0,l.L)(t));if(e){const t=(0,r.Z)(e),l=(0,n.t)("Modified by: %s",t);return(0,o.tZ)(i.u,{title:l,placement:"bottom"},a)}return a}},419259:(e,t,a)=>{a.d(t,{Z:()=>l});var n=a(667294),i=a(217198),r=a(211965);function l({title:e,description:t,onConfirm:a,children:l}){const[o,s]=(0,n.useState)(!1),[u,d]=(0,n.useState)([]),c=()=>{s(!1),d([])};return(0,r.tZ)(n.Fragment,null,null==l?void 0:l(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),s(!0),d(e)})),(0,r.tZ)(i.Z,{description:t,onConfirm:()=>{a(...u),c()},onHide:c,open:o,title:e}))}},217198:(e,t,a)=>{a.d(t,{Z:()=>p});var n=a(751995),i=a(61988),r=a(667294),l=a(9875),o=a(774069),s=a(49238),u=a(211965);const d=n.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,c=n.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function p({description:e,onConfirm:t,onHide:a,open:n,title:p}){const[g,h]=(0,r.useState)(!0),[m,b]=(0,r.useState)(""),v=()=>{b(""),t()};return(0,u.tZ)(o.default,{disablePrimaryButton:g,onHide:()=>{b(""),a()},onHandledPrimaryAction:v,primaryButtonName:(0,i.t)("delete"),primaryButtonType:"danger",show:n,title:p},(0,u.tZ)(c,null,e),(0,u.tZ)(d,null,(0,u.tZ)(s.lX,{htmlFor:"delete"},(0,i.t)('Type "%s" to confirm',(0,i.t)("DELETE"))),(0,u.tZ)(l.II,{type:"text",id:"delete",autoComplete:"off",value:m,onChange:e=>{var t;const a=null!=(t=e.target.value)?t:"";h(a.toUpperCase()!==(0,i.t)("DELETE")),b(a)},onPressEnter:()=>{g||v()}})))}},586074:(e,t,a)=>{a.d(t,{Z:()=>E});var n=a(23279),i=a.n(n),r=a(667294),l=a(616550),o=a(473727),s=a(751995),u=a(211965),d=a(61988),c=a(294184),p=a.n(c),g=a(358593),h=a(104715),m=a(683862),b=a(835932),v=a(313322);const f=s.iK.div`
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
`,y=e=>u.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:P}=m.MainNav,E=e=>{var t,a,n;const[s,c]=(0,r.useState)("horizontal"),[E,Z]=(0,r.useState)("nav-right");let w=!0;try{(0,l.k6)()}catch(e){w=!1}return(0,r.useEffect)((()=>{function t(){window.innerWidth<=767?c("inline"):c("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?Z("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&Z("nav-right-collapse")}t();const a=i()(t,10);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)}),[e.buttons]),(0,u.tZ)(f,null,(0,u.tZ)(h.X2,{className:"menu",role:"navigation"},e.name&&(0,u.tZ)("div",{className:"header"},e.name),(0,u.tZ)(m.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||w)&&t.usesRouter?(0,u.tZ)(m.Menu.Item,{key:t.label},(0,u.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,u.tZ)("div",null,(0,u.tZ)(o.rU,{to:t.url||""},t.label)))):(0,u.tZ)(m.Menu.Item,{key:t.label},(0,u.tZ)("div",{className:p()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,u.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,u.tZ)("div",{className:E},(0,u.tZ)(m.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(a=e.dropDownLinks)?void 0:a.map(((e,t)=>{var a;return(0,u.tZ)(P,{key:t,title:e.label,icon:(0,u.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(a=e.childs)?void 0:a.map((e=>"object"==typeof e?e.disable?(0,u.tZ)(m.MainNav.Item,{key:e.label,css:y},(0,u.tZ)(g.u,{placement:"top",title:(0,d.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,u.tZ)(m.MainNav.Item,{key:e.label},(0,u.tZ)("a",{href:e.url},e.label)):null)))}))),null==(n=e.buttons)?void 0:n.map(((e,t)=>(0,u.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},606065:(e,t,a)=>{a.r(t),a.d(t,{default:()=>K});var n=a(751995),i=a(61988),r=a(431069),l=a(667294),o=a(419259),s=a(313322),u=a(83648),d=a(414114),c=a(358593),p=a(586074),g=a(115926),h=a.n(g),m=a(34858),b=a(211965),v=a(774069),f=a(281315),y=a(9875),P=a(784101),E=a(49238),Z=a(608272);const w=[{label:(0,i.t)("Regular"),value:"Regular"},{label:(0,i.t)("Base"),value:"Base"}];var _;!function(e){e.Regular="Regular",e.Base="Base"}(_||(_={}));const S=b.iv`
  margin: 0;

  .ant-input {
    margin: 0;
  }
`,k=(0,n.iK)(v.default)`
  max-width: 1200px;
  min-width: min-content;
  width: 100%;
  .ant-modal-footer {
    white-space: nowrap;
  }
`,x=e=>b.iv`
  margin: auto ${2*e.gridUnit}px auto 0;
  color: ${e.colors.grayscale.base};
`,L=n.iK.div`
  display: flex;
  flex-direction: column;
  padding: ${({theme:e})=>`${3*e.gridUnit}px ${4*e.gridUnit}px ${2*e.gridUnit}px`};

  label,
  .control-label {
    display: inline-block;
    font-size: ${({theme:e})=>e.typography.sizes.s}px;
    color: ${({theme:e})=>e.colors.grayscale.base};
    vertical-align: middle;
  }

  .info-solid-small {
    vertical-align: middle;
    padding-bottom: ${({theme:e})=>e.gridUnit/2}px;
  }
`,T=n.iK.div`
  display: flex;
  flex-direction: column;
  margin: ${({theme:e})=>e.gridUnit}px;
  margin-bottom: ${({theme:e})=>4*e.gridUnit}px;

  .input-container {
    display: flex;
    align-items: center;

    > div {
      width: 100%;
    }
  }

  input,
  textarea {
    flex: 1 1 auto;
  }

  .required {
    margin-left: ${({theme:e})=>e.gridUnit/2}px;
    color: ${({theme:e})=>e.colors.error.base};
  }
`,N=(0,n.iK)(y.Kx)`
  resize: none;
  margin-top: ${({theme:e})=>e.gridUnit}px;
`,I={name:"",filter_type:_.Regular,tables:[],roles:[],clause:"",group_key:"",description:""},R=function(e){const{rule:t,addDangerToast:a,addSuccessToast:n,onHide:o,show:u}=e,[d,c]=(0,l.useState)({...I}),[p,g]=(0,l.useState)(!0),v=null!==t,{state:{loading:y,resource:R,error:A},fetchResource:M,createResource:$,updateResource:C,clearError:K}=(0,m.LE)("rowlevelsecurity",(0,i.t)("rowlevelsecurity"),a),F=(e,t)=>{c((a=>({...a,[e]:t})))},U=(0,l.useCallback)((()=>{var e,t;if(!R)return null;const a=[],n=[];return null==(e=R.tables)||e.forEach((e=>{a.push({key:e.id,label:e.schema?`${e.schema}.${e.table_name}`:e.table_name,value:e.id})})),null==(t=R.roles)||t.forEach((e=>{n.push({key:e.id,label:e.name,value:e.id})})),{tables:a,roles:n}}),[null==R?void 0:R.tables,null==R?void 0:R.roles]);(0,l.useEffect)((()=>{v?null===(null==t?void 0:t.id)||y||A||M(t.id):c({...I})}),[t]),(0,l.useEffect)((()=>{if(R){c({...R,id:null==t?void 0:t.id});const e=U();F("tables",(null==e?void 0:e.tables)||[]),F("roles",(null==e?void 0:e.roles)||[])}}),[R]);const D=d||{};(0,l.useEffect)((()=>{var e;null!=d&&d.name&&null!=d&&d.clause&&null!=(e=d.tables)&&e.length?g(!1):g(!0)}),[D.name,D.clause,null==D?void 0:D.tables]);const G=e=>{F(e.name,e.value)},z=()=>{K(),c({...I}),o()},Y=(0,l.useMemo)((()=>(e="",t,a)=>{const n=h().encode({filter:e,page:t,page_size:a});return r.Z.get({endpoint:`/api/v1/rowlevelsecurity/related/tables?q=${n}`}).then((e=>({data:e.json.result.map((e=>({label:e.text,value:e.value}))),totalCount:e.json.count})))}),[]),B=(0,l.useMemo)((()=>(e="",t,a)=>{const n=h().encode({filter:e,page:t,page_size:a});return r.Z.get({endpoint:`/api/v1/rowlevelsecurity/related/roles?q=${n}`}).then((e=>({data:e.json.result.map((e=>({label:e.text,value:e.value}))),totalCount:e.json.count})))}),[]);return(0,b.tZ)(k,{className:"no-content-padding",responsive:!0,show:u,onHide:z,primaryButtonName:v?(0,i.t)("Save"):(0,i.t)("Add"),disablePrimaryButton:p,onHandledPrimaryAction:()=>{var e,t;const a=[],r=[];null==(e=d.tables)||e.forEach((e=>a.push(e.key))),null==(t=d.roles)||t.forEach((e=>r.push(e.key)));const l={...d,tables:a,roles:r};if(v&&d.id){const e=d.id;delete l.id,C(e,l).then((e=>{e&&(n("Rule updated"),z())}))}else d&&$(l).then((e=>{e&&(n((0,i.t)("Rule added")),z())}))},width:"30%",maxWidth:"1450px",title:(0,b.tZ)("h4",null,v?(0,b.tZ)(s.Z.EditAlt,{css:x}):(0,b.tZ)(s.Z.PlusLarge,{css:x}),v?(0,i.t)("Edit Rule"):(0,i.t)("Add Rule"))},(0,b.tZ)(L,null,(0,b.tZ)("div",{className:"main-section"},(0,b.tZ)(T,null,(0,b.tZ)(E.QA,{id:"name",name:"name",className:"labeled-input",value:d?d.name:"",required:!0,validationMethods:{onChange:({target:e})=>G(e)},css:S,label:(0,i.t)("Rule Name"),tooltipText:(0,i.t)("The name of the rule must be unique"),hasTooltip:!0})),(0,b.tZ)(T,null,(0,b.tZ)("div",{className:"control-label"},(0,i.t)("Filter Type")," ",(0,b.tZ)(Z.Z,{tooltip:(0,i.t)("Regular filters add where clauses to queries if a user belongs to a role referenced in the filter, base filters apply filters to all queries except the roles defined in the filter, and can be used to define what users can see if no RLS filters within a filter group apply to them.")})),(0,b.tZ)("div",{className:"input-container"},(0,b.tZ)(f.Z,{name:"filter_type",ariaLabel:(0,i.t)("Filter Type"),placeholder:(0,i.t)("Filter Type"),onChange:e=>{F("filter_type",e)},value:null==d?void 0:d.filter_type,options:w}))),(0,b.tZ)(T,null,(0,b.tZ)("div",{className:"control-label"},(0,i.t)("Datasets")," ",(0,b.tZ)("span",{className:"required"},"*"),(0,b.tZ)(Z.Z,{tooltip:(0,i.t)("These are the datasets this filter will be applied to.")})),(0,b.tZ)("div",{className:"input-container"},(0,b.tZ)(P.Z,{ariaLabel:(0,i.t)("Tables"),mode:"multiple",onChange:e=>{F("tables",e||[])},value:(null==d?void 0:d.tables)||[],options:Y}))),(0,b.tZ)(T,null,(0,b.tZ)("div",{className:"control-label"},d.filter_type===_.Base?(0,i.t)("Excluded roles"):(0,i.t)("Roles")," ",(0,b.tZ)(Z.Z,{tooltip:(0,i.t)("For regular filters, these are the roles this filter will be applied to. For base filters, these are the roles that the filter DOES NOT apply to, e.g. Admin if admin should see all data.")})),(0,b.tZ)("div",{className:"input-container"},(0,b.tZ)(P.Z,{ariaLabel:(0,i.t)("Roles"),mode:"multiple",onChange:e=>{F("roles",e||[])},value:(null==d?void 0:d.roles)||[],options:B}))),(0,b.tZ)(T,null,(0,b.tZ)(E.QA,{id:"group_key",name:"group_key",value:d?d.group_key:"",validationMethods:{onChange:({target:e})=>G(e)},css:S,label:(0,i.t)("Group Key"),hasTooltip:!0,tooltipText:(0,i.t)("Filters with the same group key will be ORed together within the group, while different filter groups will be ANDed together. Undefined group keys are treated as unique groups, i.e. are not grouped together. For example, if a table has three filters, of which two are for departments Finance and Marketing (group key = 'department'), and one refers to the region Europe (group key = 'region'), the filter clause would apply the filter (department = 'Finance' OR department = 'Marketing') AND (region = 'Europe').")})),(0,b.tZ)(T,null,(0,b.tZ)("div",{className:"control-label"},(0,b.tZ)(E.QA,{id:"clause",name:"clause",value:d?d.clause:"",required:!0,validationMethods:{onChange:({target:e})=>G(e)},css:S,label:(0,i.t)("Clause"),hasTooltip:!0,tooltipText:(0,i.t)("This is the condition that will be added to the WHERE clause. For example, to only return rows for a particular client, you might define a regular filter with the clause `client_id = 9`. To display no rows unless a user belongs to a RLS filter role, a base filter can be created with the clause `1 = 0` (always false).")}))),(0,b.tZ)(T,null,(0,b.tZ)("div",{className:"control-label"},(0,i.t)("Description")),(0,b.tZ)("div",{className:"input-container"},(0,b.tZ)(N,{rows:4,name:"description",value:d?d.description:"",onChange:e=>G(e.target)}))))))};var A=a(440768),M=a(554070),$=a(400012);const C=n.iK.div`
  color: ${({theme:e})=>e.colors.grayscale.base};
`,K=(0,d.ZP)((function(e){const{addDangerToast:t,addSuccessToast:a,user:n}=e,[d,g]=(0,l.useState)(!1),[v,f]=(0,l.useState)(null),{state:{loading:y,resourceCount:P,resourceCollection:E,bulkSelectEnabled:Z},hasPerm:w,fetchData:_,refreshData:S,toggleBulkSelect:k}=(0,m.Yi)("rowlevelsecurity",(0,i.t)("Row Level Security"),t,!0,void 0,void 0,!0);function x(e){f(e),g(!0)}function L(){f(null),g(!1),S()}const T=w("can_write"),N=w("can_write"),I=w("can_export"),K=(0,l.useMemo)((()=>[{accessor:"name",Header:(0,i.t)("Name")},{accessor:"filter_type",Header:(0,i.t)("Filter Type"),size:"xl"},{accessor:"group_key",Header:(0,i.t)("Group Key"),size:"xl"},{accessor:"clause",Header:(0,i.t)("Clause")},{Cell:({row:{original:{changed_on_delta_humanized:e,changed_by:t}}})=>(0,b.tZ)(M.w,{date:e,user:t}),Header:(0,i.t)("Last modified"),accessor:"changed_on_delta_humanized",size:"xl"},{Cell:({row:{original:e}})=>(0,b.tZ)(C,{className:"actions"},T&&(0,b.tZ)(o.Z,{title:(0,i.t)("Please confirm"),description:(0,b.tZ)(l.Fragment,null,(0,i.t)("Are you sure you want to delete")," ",(0,b.tZ)("b",null,e.name)),onConfirm:()=>function({id:e,name:t},a,n,l){return r.Z.delete({endpoint:`/api/v1/rowlevelsecurity/${e}`}).then((()=>{a(),n((0,i.t)("Deleted %s",t))}),(0,A.v$)((e=>l((0,i.t)("There was an issue deleting %s: %s",t,e)))))}(e,S,a,t)},(e=>(0,b.tZ)(c.u,{id:"delete-action-tooltip",title:(0,i.t)("Delete"),placement:"bottom"},(0,b.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:e},(0,b.tZ)(s.Z.Trash,null))))),N&&(0,b.tZ)(c.u,{id:"edit-action-tooltip",title:(0,i.t)("Edit"),placement:"bottom"},(0,b.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:()=>x(e)},(0,b.tZ)(s.Z.EditAlt,null)))),Header:(0,i.t)("Actions"),id:"actions",hidden:!N&&!T&&!I,disableSortBy:!0},{accessor:$.J.ChangedBy,hidden:!0}]),[n.userId,N,T,I,w,S,t,a]),F={title:(0,i.t)("No Rules yet"),image:"filter-results.svg",buttonAction:()=>x(null),buttonText:N?(0,b.tZ)(l.Fragment,null,(0,b.tZ)("i",{className:"fa fa-plus"})," ","Rule"," "):null},U=(0,l.useMemo)((()=>[{Header:(0,i.t)("Name"),key:"search",id:"name",input:"search",operator:u.p.StartsWith},{Header:(0,i.t)("Filter Type"),key:"filter_type",id:"filter_type",input:"select",operator:u.p.Equals,unfilteredLabel:(0,i.t)("Any"),selects:[{label:(0,i.t)("Regular"),value:"Regular"},{label:(0,i.t)("Base"),value:"Base"}]},{Header:(0,i.t)("Group Key"),key:"search",id:"group_key",input:"search",operator:u.p.StartsWith},{Header:(0,i.t)("Modified by"),key:"changed_by",id:"changed_by",input:"select",operator:u.p.RelationOneMany,unfilteredLabel:(0,i.t)("All"),fetchSelects:(0,A.tm)("rowlevelsecurity","changed_by",(0,A.v$)((e=>(0,i.t)("An error occurred while fetching dataset datasource values: %s",e))),n),paginate:!0}]),[n]),D=[{id:"changed_on_delta_humanized",desc:!0}],G=[];return T&&(G.push({name:(0,b.tZ)(l.Fragment,null,(0,b.tZ)("i",{className:"fa fa-plus"})," ",(0,i.t)("Rule")),buttonStyle:"primary",onClick:()=>x(null)}),G.push({name:(0,i.t)("Bulk select"),buttonStyle:"secondary","data-test":"bulk-select",onClick:k})),(0,b.tZ)(l.Fragment,null,(0,b.tZ)(p.Z,{name:(0,i.t)("Row Level Security"),buttons:G}),(0,b.tZ)(o.Z,{title:(0,i.t)("Please confirm"),description:(0,i.t)("Are you sure you want to delete the selected rules?"),onConfirm:function(e){const n=e.map((({id:e})=>e));return r.Z.delete({endpoint:`/api/v1/rowlevelsecurity/?q=${h().encode(n)}`}).then((()=>{S(),a((0,i.t)("Deleted"))}),(0,A.v$)((e=>t((0,i.t)("There was an issue deleting rules: %s",e)))))}},(e=>{const n=[];return T&&n.push({key:"delete",name:(0,i.t)("Delete"),type:"danger",onSelect:e}),(0,b.tZ)(l.Fragment,null,(0,b.tZ)(R,{rule:v,addDangerToast:t,onHide:L,addSuccessToast:a,show:d}),(0,b.tZ)(u.Z,{className:"rls-list-view",bulkActions:n,bulkSelectEnabled:Z,disableBulkSelect:k,columns:K,count:P,data:E,emptyState:F,fetchData:_,filters:U,initialSort:D,loading:y,addDangerToast:t,addSuccessToast:a,refreshData:()=>{},pageSize:25}))})))}))},491927:(e,t,a)=>{a.d(t,{L:()=>i});var n=a(61988);function i(e=""){if("now"===e)return(0,n.t)("now");let[t,a,i]=e.split(" ");"a"!==t.toLowerCase()&&"an"!==t.toLowerCase()||(t="1");const r={year:["%s year","%s years"],years:["%s year","%s years"],month:["%s month","%s months"],months:["%s month","%s months"],week:["%s week","%s weeks"],weeks:["%s week","%s weeks"],day:["%s day","%s days"],days:["%s day","%s days"],hour:["%s hour","%s hours"],hours:["%s hour","%s hours"],minute:["%s minute","%s minutes"],minutes:["%s minute","%s minutes"],second:["%s second","%s seconds"],seconds:["%s second","%s seconds"]}[a];return r&&"1"===t?`${(0,n.tn)(r[0],r[1],t,t)} ${(0,n.t)(i)}`.slice(2):r?`${(0,n.tn)(r[0],r[1],t,t)} ${(0,n.t)(i)}`:e}},83379:(e,t,a)=>{function n(e){return e?`${e.first_name} ${e.last_name}`:""}a.d(t,{Z:()=>n})},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,a)=>{var n=a(656590);t.createFirstEllipsis=function(e){return{type:n.ITEM_TYPES.ELLIPSIS,key:n.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:n.ITEM_TYPES.ELLIPSIS,key:n.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:n.ITEM_TYPES.FIRST_PAGE_LINK,key:n.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:n.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:n.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,a=e.totalPages;return{type:n.ITEM_TYPES.NEXT_PAGE_LINK,key:n.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(a,t+1),isActive:t===a}},t.createLastPageLink=function(e){var t=e.currentPage,a=e.totalPages;return{type:n.ITEM_TYPES.LAST_PAGE_LINK,key:n.ITEM_KEYS.LAST_PAGE_LINK,value:a,isActive:t===a}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:n.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var a=[],n=e;n<=t;n++)a.push(n);return a}},402371:(e,t,a)=>{var n=a(1158),i=a(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var a=Number(e.currentPage);if(isNaN(a))throw new Error("getPaginationModel(): currentPage should be a number");if(a<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(a>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var r=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var l=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(l))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(l<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var o=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),u=Boolean(e.hideEllipsis),d=u?0:1,c=[],p=i.createPageFunctionFactory(e);if(s||c.push(i.createFirstPageLink(e)),o||c.push(i.createPreviousPageLink(e)),1+2*d+2*l+2*r>=t){var g=n.createRange(1,t).map(p);c.push.apply(c,g)}else{var h=r,m=n.createRange(1,h).map(p),b=t+1-r,v=t,f=n.createRange(b,v).map(p),y=Math.min(Math.max(a-l,h+d+1),b-d-2*l-1),P=y+2*l,E=n.createRange(y,P).map(p);if(c.push.apply(c,m),!u){var Z=y-1,w=(Z===h+1?p:i.createFirstEllipsis)(Z);c.push(w)}if(c.push.apply(c,E),!u){var _=P+1,S=(_===b-1?p:i.createSecondEllipsis)(_);c.push(S)}c.push.apply(c,f)}return o||c.push(i.createNextPageLink(e)),s||c.push(i.createLastPageLink(e)),c};var r=a(656590);t.ITEM_TYPES=r.ITEM_TYPES,t.ITEM_KEYS=r.ITEM_KEYS}}]);
//# sourceMappingURL=f77bb14499b07f95a91e.chunk.js.map