"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[1611],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},i=l(n(667294)),o=l(n(45697)),r=n(402371);function l(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,l=void 0===n?"div":n,s=function(e){var n=e.currentPage,o=e.totalPages,s=e.boundaryPagesRange,d=e.siblingPagesRange,u=e.hideEllipsis,c=e.hidePreviousAndNextPageLinks,g=e.hideFirstAndLastPageLinks,m=e.onChange,h=e.disabled,p=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),b=(0,r.getPaginationModel)({currentPage:n,totalPages:o,boundaryPagesRange:s,siblingPagesRange:d,hideEllipsis:u,hidePreviousAndNextPageLinks:c,hideFirstAndLastPageLinks:g}),v=function(e,t,n){return function(o){var r,l,s,d=e[o.type],u=(l=(r=o).value,s=r.isDisabled,function(){!s&&n&&t!==l&&n(l)});return i.default.createElement(d,a({onClick:u},o))}}(t,n,m);return i.default.createElement(l,p,b.map((function(e){return v(a({},e,{isDisabled:!!h}))})))};return s.propTypes={currentPage:o.default.number.isRequired,totalPages:o.default.number.isRequired,boundaryPagesRange:o.default.number,siblingPagesRange:o.default.number,hideEllipsis:o.default.bool,hidePreviousAndNextPageLinks:o.default.bool,hideFirstAndLastPageLinks:o.default.bool,onChange:o.default.func,disabled:o.default.bool},s},t.iB=r.ITEM_TYPES},419259:(e,t,n)=>{n.d(t,{Z:()=>r});var a=n(667294),i=n(217198),o=n(211965);function r({title:e,description:t,onConfirm:n,children:r}){const[l,s]=(0,a.useState)(!1),[d,u]=(0,a.useState)([]),c=()=>{s(!1),u([])};return(0,o.tZ)(a.Fragment,null,null==r?void 0:r(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),s(!0),u(e)})),(0,o.tZ)(i.Z,{description:t,onConfirm:()=>{n(...d),c()},onHide:c,open:l,title:e}))}},217198:(e,t,n)=>{n.d(t,{Z:()=>g});var a=n(751995),i=n(61988),o=n(667294),r=n(9875),l=n(774069),s=n(49238),d=n(211965);const u=a.iK.div`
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
`;function d({actions:e}){return(0,r.tZ)(l,{className:"actions"},e.map(((e,t)=>{const n=o.Z[e.icon];return e.tooltip?(0,r.tZ)(i.u,{id:`${e.label}-tooltip`,title:e.tooltip,placement:e.placement,key:t},(0,r.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick},(0,r.tZ)(n,null))):(0,r.tZ)(s,{role:"button",tabIndex:0,className:"action-button",onClick:e.onClick,key:t},(0,r.tZ)(n,null))})))}},586074:(e,t,n)=>{n.d(t,{Z:()=>_});var a=n(23279),i=n.n(a),o=n(667294),r=n(616550),l=n(473727),s=n(751995),d=n(211965),u=n(61988),c=n(294184),g=n.n(c),m=n(358593),h=n(104715),p=n(683862),b=n(835932),v=n(313322);const f=s.iK.div`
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
`,{SubMenu:E}=p.MainNav,_=e=>{var t,n,a;const[s,c]=(0,o.useState)("horizontal"),[_,y]=(0,o.useState)("nav-right");let S=!0;try{(0,r.k6)()}catch(e){S=!1}return(0,o.useEffect)((()=>{function t(){window.innerWidth<=767?c("inline"):c("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?y("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&y("nav-right-collapse")}t();const n=i()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,d.tZ)(f,null,(0,d.tZ)(h.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(p.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||S)&&t.usesRouter?(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:g()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:_},(0,d.tZ)(p.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,d.tZ)(E,{key:t,title:e.label,icon:(0,d.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(p.MainNav.Item,{key:e.label,css:P},(0,d.tZ)(m.u,{placement:"top",title:(0,u.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(p.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(a=e.buttons)?void 0:a.map(((e,t)=>(0,d.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},598217:(e,t,n)=>{n.r(t),n.d(t,{default:()=>A});var a=n(667294),i=n(616550),o=n(473727),r=n(751995),l=n(211965),s=n(61988),d=n(431069),u=n(730381),c=n.n(u),g=n(115926),m=n.n(g),h=n(129848),p=n(419259),b=n(217198),v=n(83648),f=n(586074),P=n(998286),E=n(414114),_=n(34858),y=n(440768),S=n(662276),Z=n(313322),x=n(774069),L=n(810689);const I=r.iK.div`
  margin: ${({theme:e})=>2*e.gridUnit}px auto
    ${({theme:e})=>4*e.gridUnit}px auto;
`,k=(0,r.iK)(L.Ad)`
  border-radius: ${({theme:e})=>e.borderRadius}px;
  border: 1px solid ${({theme:e})=>e.colors.secondary.light2};
`,T=r.iK.div`
  margin-bottom: ${({theme:e})=>5*e.gridUnit}px;

  .control-label {
    margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
  }

  .required {
    margin-left: ${({theme:e})=>e.gridUnit/2}px;
    color: ${({theme:e})=>e.colors.error.base};
  }

  textarea {
    flex: 1 1 auto;
    height: ${({theme:e})=>17*e.gridUnit}px;
    resize: none;
    width: 100%;
  }

  textarea,
  input[type='text'] {
    padding: ${({theme:e})=>1.5*e.gridUnit}px
      ${({theme:e})=>2*e.gridUnit}px;
    border: 1px solid ${({theme:e})=>e.colors.grayscale.light2};
    border-radius: ${({theme:e})=>e.gridUnit}px;
  }

  input[type='text'] {
    width: 65%;
  }
`,N=(0,E.ZP)((({addDangerToast:e,addSuccessToast:t,annotationLayerId:n,annotation:i=null,onAnnotationAdd:o,onHide:r,show:d})=>{var u,g;const[m,h]=(0,a.useState)(!0),[p,b]=(0,a.useState)(null),v=null!==i,{state:{loading:f,resource:P},fetchResource:E,createResource:L,updateResource:N}=(0,_.LE)(`annotation_layer/${n}/annotation`,(0,s.t)("annotation"),e),w=()=>{b({short_descr:"",start_dttm:"",end_dttm:"",json_metadata:"",long_descr:""})},A=()=>{v?b(P):w(),r()},$=e=>{const{target:t}=e,n={...p,end_dttm:p?p.end_dttm:"",short_descr:p?p.short_descr:"",start_dttm:p?p.start_dttm:""};n[t.name]=t.value,b(n)};return(0,a.useEffect)((()=>{if(v&&(null==p||!p.id||i&&i.id!==p.id||d)){if(null!==(null==i?void 0:i.id)&&!f){const e=i.id||0;E(e)}}else v||p&&!p.id&&!d||w()}),[i]),(0,a.useEffect)((()=>{P&&b(P)}),[P]),(0,a.useEffect)((()=>{var e,t,n;null!=p&&null!=(e=p.short_descr)&&e.length&&null!=p&&null!=(t=p.start_dttm)&&t.length&&null!=p&&null!=(n=p.end_dttm)&&n.length?h(!1):h(!0)}),[p?p.short_descr:"",p?p.start_dttm:"",p?p.end_dttm:""]),(0,l.tZ)(x.default,{disablePrimaryButton:m,onHandledPrimaryAction:()=>{if(v){if(null!=p&&p.id){const e=p.id;delete p.id,delete p.created_by,delete p.changed_by,delete p.changed_on_delta_humanized,delete p.layer,N(e,p).then((e=>{e&&(o&&o(),A(),t((0,s.t)("The annotation has been updated")))}))}}else p&&L(p).then((e=>{e&&(o&&o(),A(),t((0,s.t)("The annotation has been saved")))}))},onHide:A,primaryButtonName:v?(0,s.t)("Save"):(0,s.t)("Add"),show:d,width:"55%",title:(0,l.tZ)("h4",null,v?(0,l.tZ)(Z.Z.EditAlt,{css:y.xL}):(0,l.tZ)(Z.Z.PlusLarge,{css:y.xL}),v?(0,s.t)("Edit annotation"):(0,s.t)("Add annotation"))},(0,l.tZ)(I,null,(0,l.tZ)("h4",null,(0,s.t)("Basic information"))),(0,l.tZ)(T,null,(0,l.tZ)("div",{className:"control-label"},(0,s.t)("Name"),(0,l.tZ)("span",{className:"required"},"*")),(0,l.tZ)("input",{name:"short_descr",onChange:$,type:"text",value:null==p?void 0:p.short_descr})),(0,l.tZ)(T,null,(0,l.tZ)("div",{className:"control-label"},(0,s.t)("date"),(0,l.tZ)("span",{className:"required"},"*")),(0,l.tZ)(S.S,{placeholder:[(0,s.t)("Start date"),(0,s.t)("End date")],format:"YYYY-MM-DD HH:mm",onChange:(e,t)=>{const n={...p,end_dttm:p&&t[1].length?c()(t[1]).format("YYYY-MM-DD HH:mm"):"",short_descr:p?p.short_descr:"",start_dttm:p&&t[0].length?c()(t[0]).format("YYYY-MM-DD HH:mm"):""};b(n)},showTime:{format:"hh:mm a"},use12Hours:!0,value:null!=p&&null!=(u=p.start_dttm)&&u.length||null!=p&&null!=(g=p.end_dttm)&&g.length?[c()(p.start_dttm),c()(p.end_dttm)]:null})),(0,l.tZ)(I,null,(0,l.tZ)("h4",null,(0,s.t)("Additional information"))),(0,l.tZ)(T,null,(0,l.tZ)("div",{className:"control-label"},(0,s.t)("description")),(0,l.tZ)("textarea",{name:"long_descr",value:p?p.long_descr:"",placeholder:(0,s.t)("Description (this can be seen in the list)"),onChange:$})),(0,l.tZ)(T,null,(0,l.tZ)("div",{className:"control-label"},(0,s.t)("JSON metadata")),(0,l.tZ)(k,{onChange:e=>{const t={...p,end_dttm:p?p.end_dttm:"",json_metadata:e,short_descr:p?p.short_descr:"",start_dttm:p?p.start_dttm:""};b(t)},value:null!=p&&p.json_metadata?p.json_metadata:"",width:"100%",height:"120px"})))})),w=r.iK.div`
  ${({theme:e})=>l.iv`
    display: flex;
    flex-direction: row;

    a,
    Link {
      margin-left: ${4*e.gridUnit}px;
      font-size: ${e.typography.sizes.s}px;
      font-weight: ${e.typography.weights.normal};
      text-decoration: underline;
    }
  `}
`,A=(0,E.ZP)((function({addDangerToast:e,addSuccessToast:t}){const{annotationLayerId:n}=(0,i.UO)(),{state:{loading:r,resourceCount:u,resourceCollection:g,bulkSelectEnabled:E},fetchData:S,refreshData:Z,toggleBulkSelect:x}=(0,_.Yi)(`annotation_layer/${n}/annotation`,(0,s.t)("annotation"),e,!1),[L,I]=(0,a.useState)(!1),[k,T]=(0,a.useState)(""),[A,$]=(0,a.useState)(null),[M,C]=(0,a.useState)(null),R=e=>{$(e),I(!0)},K=(0,a.useCallback)((async function(){try{const e=await d.Z.get({endpoint:`/api/v1/annotation_layer/${n}`});T(e.json.result.name)}catch(t){await(0,P.O$)(t).then((({error:t})=>{e(t.error||t.statusText||t)}))}}),[n]);(0,a.useEffect)((()=>{K()}),[K]);const U=[{id:"short_descr",desc:!0}],Y=(0,a.useMemo)((()=>[{accessor:"short_descr",Header:(0,s.t)("Name")},{accessor:"long_descr",Header:(0,s.t)("Description")},{Cell:({row:{original:{start_dttm:e}}})=>c()(new Date(e)).format("ll"),Header:(0,s.t)("Start"),accessor:"start_dttm"},{Cell:({row:{original:{end_dttm:e}}})=>c()(new Date(e)).format("ll"),Header:(0,s.t)("End"),accessor:"end_dttm"},{Cell:({row:{original:e}})=>{const t=[{label:"edit-action",tooltip:(0,s.t)("Edit annotation"),placement:"bottom",icon:"Edit",onClick:()=>R(e)},{label:"delete-action",tooltip:(0,s.t)("Delete annotation"),placement:"bottom",icon:"Trash",onClick:()=>C(e)}];return(0,l.tZ)(h.Z,{actions:t})},Header:(0,s.t)("Actions"),id:"actions",disableSortBy:!0}]),[!0,!0]),D=[];D.push({name:(0,l.tZ)(a.Fragment,null,(0,l.tZ)("i",{className:"fa fa-plus"})," ",(0,s.t)("Annotation")),buttonStyle:"primary",onClick:()=>{R(null)}}),D.push({name:(0,s.t)("Bulk select"),onClick:x,buttonStyle:"secondary","data-test":"annotation-bulk-select"});let F=!0;try{(0,i.k6)()}catch(e){F=!1}const G={title:(0,s.t)("No annotation yet"),image:"filter-results.svg",buttonAction:()=>{R(null)},buttonText:(0,l.tZ)(a.Fragment,null,(0,l.tZ)("i",{className:"fa fa-plus"})," ",(0,s.t)("Annotation"))};return(0,l.tZ)(a.Fragment,null,(0,l.tZ)(f.Z,{name:(0,l.tZ)(w,null,(0,l.tZ)("span",null,(0,s.t)("Annotation Layer %s",k)),(0,l.tZ)("span",null,F?(0,l.tZ)(o.rU,{to:"/annotationlayer/list/"},(0,s.t)("Back to all")):(0,l.tZ)("a",{href:"/annotationlayer/list/"},(0,s.t)("Back to all")))),buttons:D}),(0,l.tZ)(N,{addDangerToast:e,addSuccessToast:t,annotation:A,show:L,onAnnotationAdd:()=>Z(),annotationLayerId:n,onHide:()=>I(!1)}),M&&(0,l.tZ)(b.Z,{description:(0,s.t)("Are you sure you want to delete %s?",null==M?void 0:M.short_descr),onConfirm:()=>{M&&(({id:a,short_descr:i})=>{d.Z.delete({endpoint:`/api/v1/annotation_layer/${n}/annotation/${a}`}).then((()=>{Z(),C(null),t((0,s.t)("Deleted: %s",i))}),(0,y.v$)((t=>e((0,s.t)("There was an issue deleting %s: %s",i,t)))))})(M)},onHide:()=>C(null),open:!0,title:(0,s.t)("Delete Annotation?")}),(0,l.tZ)(p.Z,{title:(0,s.t)("Please confirm"),description:(0,s.t)("Are you sure you want to delete the selected annotations?"),onConfirm:a=>{d.Z.delete({endpoint:`/api/v1/annotation_layer/${n}/annotation/?q=${m().encode(a.map((({id:e})=>e)))}`}).then((({json:e={}})=>{Z(),t(e.message)}),(0,y.v$)((t=>e((0,s.t)("There was an issue deleting the selected annotations: %s",t)))))}},(n=>{const a=[{key:"delete",name:(0,s.t)("Delete"),onSelect:n,type:"danger"}];return(0,l.tZ)(v.Z,{className:"annotations-list-view",bulkActions:a,bulkSelectEnabled:E,columns:Y,count:u,data:g,disableBulkSelect:x,emptyState:G,fetchData:S,addDangerToast:e,addSuccessToast:t,refreshData:Z,initialSort:U,loading:r,pageSize:25})})))}))},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),i=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var o=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(o))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(o<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var r=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var l=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),u=d?0:1,c=[],g=i.createPageFunctionFactory(e);if(s||c.push(i.createFirstPageLink(e)),l||c.push(i.createPreviousPageLink(e)),1+2*u+2*r+2*o>=t){var m=a.createRange(1,t).map(g);c.push.apply(c,m)}else{var h=o,p=a.createRange(1,h).map(g),b=t+1-o,v=t,f=a.createRange(b,v).map(g),P=Math.min(Math.max(n-r,h+u+1),b-u-2*r-1),E=P+2*r,_=a.createRange(P,E).map(g);if(c.push.apply(c,p),!d){var y=P-1,S=(y===h+1?g:i.createFirstEllipsis)(y);c.push(S)}if(c.push.apply(c,_),!d){var Z=E+1,x=(Z===b-1?g:i.createSecondEllipsis)(Z);c.push(x)}c.push.apply(c,f)}return l||c.push(i.createNextPageLink(e)),s||c.push(i.createLastPageLink(e)),c};var o=n(656590);t.ITEM_TYPES=o.ITEM_TYPES,t.ITEM_KEYS=o.ITEM_KEYS}}]);
//# sourceMappingURL=fb075dd180310097f98f.chunk.js.map