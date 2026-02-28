"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[5946],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},r=l(n(667294)),i=l(n(45697)),o=n(402371);function l(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,l=void 0===n?"div":n,s=function(e){var n=e.currentPage,i=e.totalPages,s=e.boundaryPagesRange,u=e.siblingPagesRange,d=e.hideEllipsis,g=e.hidePreviousAndNextPageLinks,c=e.hideFirstAndLastPageLinks,h=e.onChange,p=e.disabled,b=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),m=(0,o.getPaginationModel)({currentPage:n,totalPages:i,boundaryPagesRange:s,siblingPagesRange:u,hideEllipsis:d,hidePreviousAndNextPageLinks:g,hideFirstAndLastPageLinks:c}),P=function(e,t,n){return function(i){var o,l,s,u=e[i.type],d=(l=(o=i).value,s=o.isDisabled,function(){!s&&n&&t!==l&&n(l)});return r.default.createElement(u,a({onClick:d},i))}}(t,n,h);return r.default.createElement(l,b,m.map((function(e){return P(a({},e,{isDisabled:!!p}))})))};return s.propTypes={currentPage:i.default.number.isRequired,totalPages:i.default.number.isRequired,boundaryPagesRange:i.default.number,siblingPagesRange:i.default.number,hideEllipsis:i.default.bool,hidePreviousAndNextPageLinks:i.default.bool,hideFirstAndLastPageLinks:i.default.bool,onChange:i.default.func,disabled:i.default.bool},s},t.iB=o.ITEM_TYPES},194222:(e,t,n)=>{n.d(t,{Z:()=>d});var a=n(751995),r=n(61988),i=(n(667294),n(358593)),o=n(313322),l=n(690335),s=n(211965);function u(e,t,n){switch(e){case l.Z9.Working:return n.colors.primary.base;case l.Z9.Error:return n.colors.error.base;case l.Z9.Success:return t?n.colors.success.base:n.colors.alert.base;case l.Z9.Noop:return n.colors.success.base;case l.Z9.Grace:return n.colors.alert.base;default:return n.colors.grayscale.base}}function d({state:e,isReportEnabled:t=!1}){const n=(0,a.Fg)(),d={icon:o.Z.Check,label:"",status:""};switch(e){case l.Z9.Success:d.icon=t?o.Z.Check:o.Z.AlertSolidSmall,d.label=t?(0,r.t)("Report sent"):(0,r.t)("Alert triggered, notification sent"),d.status=l.Z9.Success;break;case l.Z9.Working:d.icon=o.Z.Running,d.label=t?(0,r.t)("Report sending"):(0,r.t)("Alert running"),d.status=l.Z9.Working;break;case l.Z9.Error:d.icon=o.Z.XSmall,d.label=t?(0,r.t)("Report failed"):(0,r.t)("Alert failed"),d.status=l.Z9.Error;break;case l.Z9.Noop:d.icon=o.Z.Check,d.label=(0,r.t)("Nothing triggered"),d.status=l.Z9.Noop;break;case l.Z9.Grace:d.icon=o.Z.AlertSolidSmall,d.label=(0,r.t)("Alert Triggered, In Grace Period"),d.status=l.Z9.Grace;break;default:d.icon=o.Z.Check,d.label=(0,r.t)("Nothing triggered"),d.status=l.Z9.Noop}const g=d.icon;return(0,s.tZ)(i.u,{title:d.label,placement:"bottomLeft"},(0,s.tZ)(g,{iconColor:u(d.status,t,n)}))}},586074:(e,t,n)=>{n.d(t,{Z:()=>I});var a=n(23279),r=n.n(a),i=n(667294),o=n(616550),l=n(473727),s=n(751995),u=n(211965),d=n(61988),g=n(294184),c=n.n(g),h=n(358593),p=n(104715),b=n(683862),m=n(835932),P=n(313322);const v=s.iK.div`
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
`,E=e=>u.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:f}=b.MainNav,I=e=>{var t,n,a;const[s,g]=(0,i.useState)("horizontal"),[I,S]=(0,i.useState)("nav-right");let L=!0;try{(0,o.k6)()}catch(e){L=!1}return(0,i.useEffect)((()=>{function t(){window.innerWidth<=767?g("inline"):g("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?S("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&S("nav-right-collapse")}t();const n=r()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,u.tZ)(v,null,(0,u.tZ)(p.X2,{className:"menu",role:"navigation"},e.name&&(0,u.tZ)("div",{className:"header"},e.name),(0,u.tZ)(b.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||L)&&t.usesRouter?(0,u.tZ)(b.Menu.Item,{key:t.label},(0,u.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,u.tZ)("div",null,(0,u.tZ)(l.rU,{to:t.url||""},t.label)))):(0,u.tZ)(b.Menu.Item,{key:t.label},(0,u.tZ)("div",{className:c()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,u.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,u.tZ)("div",{className:I},(0,u.tZ)(b.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,u.tZ)(f,{key:t,title:e.label,icon:(0,u.tZ)(P.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,u.tZ)(b.MainNav.Item,{key:e.label,css:E},(0,u.tZ)(h.u,{placement:"top",title:(0,d.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,u.tZ)(b.MainNav.Item,{key:e.label},(0,u.tZ)("a",{href:e.url},e.label)):null)))}))),null==(a=e.buttons)?void 0:a.map(((e,t)=>(0,u.tZ)(m.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),r=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var i=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(i))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(i<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var o=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(o))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(o<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var l=Boolean(e.hidePreviousAndNextPageLinks),s=Boolean(e.hideFirstAndLastPageLinks),u=Boolean(e.hideEllipsis),d=u?0:1,g=[],c=r.createPageFunctionFactory(e);if(s||g.push(r.createFirstPageLink(e)),l||g.push(r.createPreviousPageLink(e)),1+2*d+2*o+2*i>=t){var h=a.createRange(1,t).map(c);g.push.apply(g,h)}else{var p=i,b=a.createRange(1,p).map(c),m=t+1-i,P=t,v=a.createRange(m,P).map(c),E=Math.min(Math.max(n-o,p+d+1),m-d-2*o-1),f=E+2*o,I=a.createRange(E,f).map(c);if(g.push.apply(g,b),!u){var S=E-1,L=(S===p+1?c:r.createFirstEllipsis)(S);g.push(L)}if(g.push.apply(g,I),!u){var k=f+1,_=(k===m-1?c:r.createSecondEllipsis)(k);g.push(_)}g.push.apply(g,v)}return l||g.push(r.createNextPageLink(e)),s||g.push(r.createLastPageLink(e)),g};var i=n(656590);t.ITEM_TYPES=i.ITEM_TYPES,t.ITEM_KEYS=i.ITEM_KEYS}}]);
//# sourceMappingURL=4986d9b875e39f5f51dc.chunk.js.map