"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[4502],{452630:(e,t,a)=>{t.iB=t.YM=void 0;var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},o=l(a(667294)),i=l(a(45697)),r=a(402371);function l(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,a=e.WrapperComponent,l=void 0===a?"div":a,s=function(e){var a=e.currentPage,i=e.totalPages,s=e.boundaryPagesRange,d=e.siblingPagesRange,u=e.hideEllipsis,c=e.hidePreviousAndNextPageLinks,g=e.hideFirstAndLastPageLinks,p=e.onChange,h=e.disabled,m=function(e,t){var a={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(a[n]=e[n]);return a}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,r.getPaginationModel)({currentPage:a,totalPages:i,boundaryPagesRange:s,siblingPagesRange:d,hideEllipsis:u,hidePreviousAndNextPageLinks:c,hideFirstAndLastPageLinks:g}),v=function(e,t,a){return function(i){var r,l,s,d=e[i.type],u=(l=(r=i).value,s=r.isDisabled,function(){!s&&a&&t!==l&&a(l)});return o.default.createElement(d,n({onClick:u},i))}}(t,a,p);return o.default.createElement(l,m,b.map((function(e){return v(n({},e,{isDisabled:!!h}))})))};return s.propTypes={currentPage:i.default.number.isRequired,totalPages:i.default.number.isRequired,boundaryPagesRange:i.default.number,siblingPagesRange:i.default.number,hideEllipsis:i.default.bool,hidePreviousAndNextPageLinks:i.default.bool,hideFirstAndLastPageLinks:i.default.bool,onChange:i.default.func,disabled:i.default.bool},s},t.iB=r.ITEM_TYPES},554070:(e,t,a)=>{a.d(t,{w:()=>s}),a(667294);var n=a(61988),o=a(358593),i=a(83379),r=a(491927),l=a(211965);const s=({user:e,date:t})=>{const a=(0,l.tZ)("span",{className:"no-wrap"},(0,r.L)(t));if(e){const t=(0,i.Z)(e),r=(0,n.t)("Modified by: %s",t);return(0,l.tZ)(o.u,{title:r,placement:"bottom"},a)}return a}},217198:(e,t,a)=>{a.d(t,{Z:()=>g});var n=a(751995),o=a(61988),i=a(667294),r=a(9875),l=a(774069),s=a(49238),d=a(211965);const u=n.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,c=n.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function g({description:e,onConfirm:t,onHide:a,open:n,title:g}){const[p,h]=(0,i.useState)(!0),[m,b]=(0,i.useState)(""),v=()=>{b(""),t()};return(0,d.tZ)(l.default,{disablePrimaryButton:p,onHide:()=>{b(""),a()},onHandledPrimaryAction:v,primaryButtonName:(0,o.t)("delete"),primaryButtonType:"danger",show:n,title:g},(0,d.tZ)(c,null,e),(0,d.tZ)(u,null,(0,d.tZ)(s.lX,{htmlFor:"delete"},(0,o.t)('Type "%s" to confirm',(0,o.t)("DELETE"))),(0,d.tZ)(r.II,{type:"text",id:"delete",autoComplete:"off",value:m,onChange:e=>{var t;const a=null!=(t=e.target.value)?t:"";h(a.toUpperCase()!==(0,o.t)("DELETE")),b(a)},onPressEnter:()=>{p||v()}})))}},586074:(e,t,a)=>{a.d(t,{Z:()=>f});var n=a(23279),o=a.n(n),i=a(667294),r=a(616550),l=a(473727),s=a(751995),d=a(211965),u=a(61988),c=a(294184),g=a.n(c),p=a(358593),h=a(104715),m=a(683862),b=a(835932),v=a(313322);const E=s.iK.div`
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
`,_=e=>d.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:P}=m.MainNav,f=e=>{var t,a,n;const[s,c]=(0,i.useState)("horizontal"),[f,y]=(0,i.useState)("nav-right");let S=!0;try{(0,r.k6)()}catch(e){S=!1}return(0,i.useEffect)((()=>{function t(){window.innerWidth<=767?c("inline"):c("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?y("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&y("nav-right-collapse")}t();const a=o()(t,10);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)}),[e.buttons]),(0,d.tZ)(E,null,(0,d.tZ)(h.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(m.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||S)&&t.usesRouter?(0,d.tZ)(m.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(m.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:g()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:f},(0,d.tZ)(m.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(a=e.dropDownLinks)?void 0:a.map(((e,t)=>{var a;return(0,d.tZ)(P,{key:t,title:e.label,icon:(0,d.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(a=e.childs)?void 0:a.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(m.MainNav.Item,{key:e.label,css:_},(0,d.tZ)(p.u,{placement:"top",title:(0,u.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(m.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(n=e.buttons)?void 0:n.map(((e,t)=>(0,d.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},395731:(e,t,a)=>{a.r(t),a.d(t,{default:()=>K});var n=a(175049),o=a(751995),i=a(61988),r=a(431069),l=a(667294),s=a(115926),d=a.n(s),u=a(828216),c=a(535755),g=a(961337),p=a(838703),h=a(34858),m=a(440768),b=a(414114),v=a(586074),E=a(217198),_=a(23525),P=a(427600),f=a(358593),y=a(313322),S=a(922318),w=a(83648),L=a(232228),I=a(501315),Z=a(554070),k=a(400012),N=a(211965);const x=(0,n.I)(),T=x.get("database.delete.related"),A=x.get("databaseconnection.extraOption"),M=(0,o.iK)(y.Z.Check)`
  color: ${({theme:e})=>e.colors.grayscale.dark1};
`,C=(0,o.iK)(y.Z.CancelX)`
  color: ${({theme:e})=>e.colors.grayscale.light1};
`,$=o.iK.div`
  color: ${({theme:e})=>e.colors.grayscale.base};

  .action-button {
    display: inline-block;
    height: 100%;
  }
`;function R({value:e}){return e?(0,N.tZ)(M,null):(0,N.tZ)(C,null)}const K=(0,b.ZP)((function({addDangerToast:e,addSuccessToast:t,user:a}){const{state:{loading:n,resourceCount:o,resourceCollection:s},hasPerm:b,fetchData:x,refreshData:M}=(0,h.Yi)("database",(0,i.t)("database"),e),C=(0,u.v9)((e=>e.user)),K=(0,_.eY)(P.KD.showDatabaseModal),[U,D]=(0,c.Kx)({databaseAdded:c.dJ}),[Y,O]=(0,l.useState)(K||!1),[F,G]=(0,l.useState)(null),[z,H]=(0,l.useState)(null),[q,X]=(0,l.useState)(!1),B=(0,S.i5)(C),V=q||B,[j,Q]=(0,l.useState)(!1),{roles:W}=C,{CSV_EXTENSIONS:J,COLUMNAR_EXTENSIONS:ee,EXCEL_EXTENSIONS:te,ALLOWED_EXTENSIONS:ae}=(0,u.v9)((e=>e.common.conf));function ne({database:e=null,modalOpen:t=!1}={}){H(e),O(t)}(0,l.useEffect)((()=>{null!=U&&U.databaseAdded&&(D({databaseAdded:void 0}),M())}),[U,D,M]);const oe=b("can_write"),ie=b("can_write"),re=b("can_write"),le=b("can_export"),{canUploadCSV:se,canUploadColumnar:de,canUploadExcel:ue}=(0,m.Mc)(W,J,ee,te,ae),ce=B&&!q,ge=[{label:(0,i.t)("Upload file to database"),childs:[{label:(0,i.t)("Upload CSV"),name:"Upload CSV file",url:"/csvtodatabaseview/form",perm:se&&V,disable:ce},{label:(0,i.t)("Upload columnar file"),name:"Upload columnar file",url:"/columnartodatabaseview/form",perm:de&&V,disable:ce},{label:(0,i.t)("Upload Excel file"),name:"Upload Excel file",url:"/exceltodatabaseview/form",perm:ue&&V,disable:ce}]}];(0,l.useEffect)((()=>{r.Z.get({endpoint:`/api/v1/database/?q=${d().encode({filters:[{col:"allow_file_upload",opr:"upload_is_enabled",value:!0}]})}`}).then((({json:e})=>{var t;const a=(null==e||null==(t=e.result)?void 0:t.filter((e=>{var t;return null==e||null==(t=e.engine_information)?void 0:t.supports_file_upload})))||[];X((null==a?void 0:a.length)>=1)}))}),[Y]);const pe={activeChild:"Databases",dropDownLinks:ge.reduce(((e,t)=>(t.childs=t.childs.filter((e=>e.perm)),t.childs.length?(e.push(t),e):e)),[]),name:(0,i.t)("Databases")};oe&&(pe.buttons=[{"data-test":"btn-create-database",name:(0,N.tZ)(l.Fragment,null,(0,N.tZ)("i",{className:"fa fa-plus"})," ",(0,i.t)("Database")," "),buttonStyle:"primary",onClick:()=>{ne({modalOpen:!0})}}]);const he=(0,l.useMemo)((()=>[{accessor:"database_name",Header:(0,i.t)("Name")},{accessor:"backend",Header:(0,i.t)("Backend"),size:"lg",disableSortBy:!0},{accessor:"allow_run_async",Header:(0,N.tZ)(f.u,{id:"allow-run-async-header-tooltip",title:(0,i.t)("Asynchronous query execution"),placement:"top"},(0,N.tZ)("span",null,(0,i.t)("AQE"))),Cell:({row:{original:{allow_run_async:e}}})=>(0,N.tZ)(R,{value:e}),size:"sm"},{accessor:"allow_dml",Header:(0,N.tZ)(f.u,{id:"allow-dml-header-tooltip",title:(0,i.t)("Allow data manipulation language"),placement:"top"},(0,N.tZ)("span",null,(0,i.t)("DML"))),Cell:({row:{original:{allow_dml:e}}})=>(0,N.tZ)(R,{value:e}),size:"sm"},{accessor:"allow_file_upload",Header:(0,i.t)("CSV upload"),Cell:({row:{original:{allow_file_upload:e}}})=>(0,N.tZ)(R,{value:e}),size:"md"},{accessor:"expose_in_sqllab",Header:(0,i.t)("Expose in SQL Lab"),Cell:({row:{original:{expose_in_sqllab:e}}})=>(0,N.tZ)(R,{value:e}),size:"md"},{Cell:({row:{original:{changed_by:e,changed_on_delta_humanized:t}}})=>(0,N.tZ)(Z.w,{date:t,user:e}),Header:(0,i.t)("Last modified"),accessor:"changed_on_delta_humanized",size:"xl"},{Cell:({row:{original:e}})=>ie||re||le?(0,N.tZ)($,{className:"actions"},re&&(0,N.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:()=>{return t=e,r.Z.get({endpoint:`/api/v1/database/${t.id}/related_objects/`}).then((({json:e={}})=>{G({...t,chart_count:e.charts.count,dashboard_count:e.dashboards.count,sqllab_tab_count:e.sqllab_tab_states.count})})).catch((0,m.v$)((e=>(0,i.t)("An error occurred while fetching database related data: %s",e))));var t}},(0,N.tZ)(f.u,{id:"delete-action-tooltip",title:(0,i.t)("Delete database"),placement:"bottom"},(0,N.tZ)(y.Z.Trash,null))),le&&(0,N.tZ)(f.u,{id:"export-action-tooltip",title:(0,i.t)("Export"),placement:"bottom"},(0,N.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:()=>{var t;void 0!==(t=e).id&&((0,L.Z)("database",[t.id],(()=>{Q(!1)})),Q(!0))}},(0,N.tZ)(y.Z.Share,null))),ie&&(0,N.tZ)(f.u,{id:"edit-action-tooltip",title:(0,i.t)("Edit"),placement:"bottom"},(0,N.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:()=>ne({database:e,modalOpen:!0})},(0,N.tZ)(y.Z.EditAlt,null)))):null,Header:(0,i.t)("Actions"),id:"actions",hidden:!ie&&!re,disableSortBy:!0},{accessor:k.J.ChangedBy,hidden:!0}]),[re,ie,le]),me=(0,l.useMemo)((()=>[{Header:(0,i.t)("Name"),key:"search",id:"database_name",input:"search",operator:w.p.Contains},{Header:(0,i.t)("Expose in SQL Lab"),key:"expose_in_sql_lab",id:"expose_in_sqllab",input:"select",operator:w.p.Equals,unfilteredLabel:(0,i.t)("All"),selects:[{label:(0,i.t)("Yes"),value:!0},{label:(0,i.t)("No"),value:!1}]},{Header:(0,N.tZ)(f.u,{id:"allow-run-async-filter-header-tooltip",title:(0,i.t)("Asynchronous query execution"),placement:"top"},(0,N.tZ)("span",null,(0,i.t)("AQE"))),key:"allow_run_async",id:"allow_run_async",input:"select",operator:w.p.Equals,unfilteredLabel:(0,i.t)("All"),selects:[{label:(0,i.t)("Yes"),value:!0},{label:(0,i.t)("No"),value:!1}]},{Header:(0,i.t)("Modified by"),key:"changed_by",id:"changed_by",input:"select",operator:w.p.RelationOneMany,unfilteredLabel:(0,i.t)("All"),fetchSelects:(0,m.tm)("database","changed_by",(0,m.v$)((e=>(0,i.t)("An error occurred while fetching dataset datasource values: %s",e))),a),paginate:!0}]),[]);return(0,N.tZ)(l.Fragment,null,(0,N.tZ)(v.Z,pe),(0,N.tZ)(I.ZP,{databaseId:null==z?void 0:z.id,show:Y,onHide:ne,onDatabaseAdd:()=>{M()}}),F&&(0,N.tZ)(E.Z,{description:(0,N.tZ)(l.Fragment,null,(0,N.tZ)("p",null,(0,i.t)("The database %s is linked to %s charts that appear on %s dashboards and users have %s SQL Lab tabs using this database open. Are you sure you want to continue? Deleting the database will break those objects.",F.database_name,F.chart_count,F.dashboard_count,F.sqllab_tab_count)),T&&(0,N.tZ)(T,{database:F})),onConfirm:()=>{F&&function(a){const{id:n,database_name:o}=a;r.Z.delete({endpoint:`/api/v1/database/${n}`}).then((()=>{M(),t((0,i.t)("Deleted: %s",o)),null!=A&&A.onDelete&&A.onDelete(a),(0,g.LS)(g.dR.Database,null),G(null)}),(0,m.v$)((t=>e((0,i.t)("There was an issue deleting %s: %s",o,t)))))}(F)},onHide:()=>G(null),open:!0,title:(0,i.t)("Delete Database?")}),(0,N.tZ)(w.Z,{className:"database-list-view",columns:he,count:o,data:s,fetchData:x,filters:me,initialSort:[{id:"changed_on_delta_humanized",desc:!0}],loading:n,addDangerToast:e,addSuccessToast:t,refreshData:()=>{},pageSize:25}),j&&(0,N.tZ)(p.Z,null))}))},491927:(e,t,a)=>{a.d(t,{L:()=>o});var n=a(61988);function o(e=""){if("now"===e)return(0,n.t)("now");let[t,a,o]=e.split(" ");"a"!==t.toLowerCase()&&"an"!==t.toLowerCase()||(t="1");const i={year:["%s year","%s years"],years:["%s year","%s years"],month:["%s month","%s months"],months:["%s month","%s months"],week:["%s week","%s weeks"],weeks:["%s week","%s weeks"],day:["%s day","%s days"],days:["%s day","%s days"],hour:["%s hour","%s hours"],hours:["%s hour","%s hours"],minute:["%s minute","%s minutes"],minutes:["%s minute","%s minutes"],second:["%s second","%s seconds"],seconds:["%s second","%s seconds"]}[a];return i&&"1"===t?`${(0,n.tn)(i[0],i[1],t,t)} ${(0,n.t)(o)}`.slice(2):i?`${(0,n.tn)(i[0],i[1],t,t)} ${(0,n.t)(o)}`:e}},232228:(e,t,a)=>{a.d(t,{Z:()=>s});var n=a(589816),o=a(115926),i=a.n(o),r=a(714670),l=a.n(r);function s(e,t,a,o=200){const r=l().generate(),s=`/api/v1/${e}/export/?q=${i().encode(t)}&token=${r}`,d=document.createElement("iframe");d.style.display="none",d.src=s,document.body.appendChild(d);const u=window.setInterval((()=>{"done"===(0,n.Z)()[r]&&(window.clearInterval(u),document.body.removeChild(d),a())}),o)}},83379:(e,t,a)=>{function n(e){return e?`${e.first_name} ${e.last_name}`:""}a.d(t,{Z:()=>n})},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,a)=>{var n=a(656590);t.createFirstEllipsis=function(e){return{type:n.ITEM_TYPES.ELLIPSIS,key:n.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:n.ITEM_TYPES.ELLIPSIS,key:n.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:n.ITEM_TYPES.FIRST_PAGE_LINK,key:n.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:n.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:n.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,a=e.totalPages;return{type:n.ITEM_TYPES.NEXT_PAGE_LINK,key:n.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(a,t+1),isActive:t===a}},t.createLastPageLink=function(e){var t=e.currentPage,a=e.totalPages;return{type:n.ITEM_TYPES.LAST_PAGE_LINK,key:n.ITEM_KEYS.LAST_PAGE_LINK,value:a,isActive:t===a}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:n.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var a=[],n=e;n<=t;n++)a.push(n);return a}},402371:(e,t,a)=>{var n=a(1158),o=a(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var a=Number(e.currentPage);if(isNaN(a))throw new Error("getPaginationModel(): currentPage should be a number");if(a<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(a>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var i=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(i))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(i<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var r=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var l=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),u=d?0:1,c=[],g=o.createPageFunctionFactory(e);if(s||c.push(o.createFirstPageLink(e)),l||c.push(o.createPreviousPageLink(e)),1+2*u+2*r+2*i>=t){var p=n.createRange(1,t).map(g);c.push.apply(c,p)}else{var h=i,m=n.createRange(1,h).map(g),b=t+1-i,v=t,E=n.createRange(b,v).map(g),_=Math.min(Math.max(a-r,h+u+1),b-u-2*r-1),P=_+2*r,f=n.createRange(_,P).map(g);if(c.push.apply(c,m),!d){var y=_-1,S=(y===h+1?g:o.createFirstEllipsis)(y);c.push(S)}if(c.push.apply(c,f),!d){var w=P+1,L=(w===b-1?g:o.createSecondEllipsis)(w);c.push(L)}c.push.apply(c,E)}return l||c.push(o.createNextPageLink(e)),s||c.push(o.createLastPageLink(e)),c};var i=a(656590);t.ITEM_TYPES=i.ITEM_TYPES,t.ITEM_KEYS=i.ITEM_KEYS}}]);
//# sourceMappingURL=8ea523674be0d62fc66f.chunk.js.map