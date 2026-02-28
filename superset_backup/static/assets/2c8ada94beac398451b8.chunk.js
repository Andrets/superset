"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[2774],{452630:(e,t,n)=>{t.iB=t.YM=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},i=s(n(667294)),r=s(n(45697)),o=n(402371);function s(e){return e&&e.__esModule?e:{default:e}}t.YM=function(e){var t=e.itemTypeToComponent,n=e.WrapperComponent,s=void 0===n?"div":n,l=function(e){var n=e.currentPage,r=e.totalPages,l=e.boundaryPagesRange,d=e.siblingPagesRange,c=e.hideEllipsis,u=e.hidePreviousAndNextPageLinks,g=e.hideFirstAndLastPageLinks,p=e.onChange,h=e.disabled,f=function(e,t){var n={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(n[a]=e[a]);return n}(e,["currentPage","totalPages","boundaryPagesRange","siblingPagesRange","hideEllipsis","hidePreviousAndNextPageLinks","hideFirstAndLastPageLinks","onChange","disabled"]),v=(0,o.getPaginationModel)({currentPage:n,totalPages:r,boundaryPagesRange:l,siblingPagesRange:d,hideEllipsis:c,hidePreviousAndNextPageLinks:u,hideFirstAndLastPageLinks:g}),P=function(e,t,n){return function(r){var o,s,l,d=e[r.type],c=(s=(o=r).value,l=o.isDisabled,function(){!l&&n&&t!==s&&n(s)});return i.default.createElement(d,a({onClick:c},r))}}(t,n,p);return i.default.createElement(s,f,v.map((function(e){return P(a({},e,{isDisabled:!!h}))})))};return l.propTypes={currentPage:r.default.number.isRequired,totalPages:r.default.number.isRequired,boundaryPagesRange:r.default.number,siblingPagesRange:r.default.number,hideEllipsis:r.default.bool,hidePreviousAndNextPageLinks:r.default.bool,hideFirstAndLastPageLinks:r.default.bool,onChange:r.default.func,disabled:r.default.bool},l},t.iB=o.ITEM_TYPES},679789:(e,t,n)=>{n.d(t,{Z:()=>d});var a=n(667294),i=n(751995),r=n(61988),o=n(313322),s=n(358593),l=n(211965);const d=function({certifiedBy:e,details:t,size:n="l"}){const d=(0,i.Fg)();return(0,l.tZ)(s.u,{id:"certified-details-tooltip",title:(0,l.tZ)(a.Fragment,null,e&&(0,l.tZ)("div",null,(0,l.tZ)("strong",null,(0,r.t)("Certified by %s",e))),(0,l.tZ)("div",null,t))},(0,l.tZ)(o.Z.Certified,{iconColor:d.colors.primary.base,iconSize:n}))}},222545:(e,t,n)=>{n.d(t,{Z:()=>h}),n(667294);var a=n(281545),i=n(751995),r=n(358593),o=n(104715);var s,l,d=n(211965);const c=null!=(s=null==(l=(0,a.Z)().get())?void 0:l.colors)?s:[],u=e=>`\n  width: ${6*e.gridUnit}px;\n  height: ${6*e.gridUnit}px;\n  line-height: ${6*e.gridUnit}px;\n  font-size: ${e.typography.sizes.m}px;\n`,g=(0,i.iK)(o.qE)`
  ${({theme:e})=>u(e)}
`,p=(0,i.iK)(o.qE.Group)`
  .ant-avatar {
    ${({theme:e})=>u(e)}
  }
`;function h({users:e,maxCount:t=4}){return(0,d.tZ)(p,{maxCount:t},e.map((({first_name:e,last_name:t,id:n})=>{var a,i;const o=`${e} ${t}`,s=function(e,t){return e?t[function(e,t){const n=[...e].map((e=>e.charCodeAt(0))),a=n.length,i=a%(t-1)+1,r=n.reduce(((e,t)=>e+t))%t;let o=n[0]%t;return[...new Array(a)].forEach((()=>{o=(i*o+r)%t})),o}(e,t.length)]:"transparent"}(`${n}-${e}-${t}`,c);return(0,d.tZ)(r.u,{key:o,title:o,placement:"top"},(0,d.tZ)(g,{key:o,style:{backgroundColor:s,borderColor:s}},null==e||null==(a=e[0])?void 0:a.toLocaleUpperCase(),null==t||null==(i=t[0])?void 0:i.toLocaleUpperCase()))})))}},236674:(e,t,n)=>{n.d(t,{Z:()=>c});var a=n(667294),i=n(751995),r=n(211965),o=n(61988),s=n(358593),l=n(313322);const d=i.iK.a`
  ${({theme:e})=>r.iv`
    font-size: ${e.typography.sizes.xl}px;
    display: flex;
    padding: 0 0 0 ${2*e.gridUnit}px;
  `};
`,c=({itemId:e,isStarred:t,showTooltip:n,saveFaveStar:i,fetchFaveStar:c})=>{(0,a.useEffect)((()=>{null==c||c(e)}),[c,e]);const u=(0,a.useCallback)((n=>{n.preventDefault(),i(e,!!t)}),[t,e,i]),g=(0,r.tZ)(d,{href:"#",onClick:u,className:"fave-unfave-icon",role:"button"},t?(0,r.tZ)(l.Z.FavoriteSelected,null):(0,r.tZ)(l.Z.FavoriteUnselected,null));return n?(0,r.tZ)(s.u,{id:"fave-unfave-tooltip",title:(0,o.t)("Click to favorite/unfavorite")},g):g}},737921:(e,t,n)=>{n.d(t,{Z:()=>s});var a=n(573126),i=n(211965),r=(n(667294),n(104715)),o=n(751995);function s(e){const t=(0,o.Fg)(),{colors:n,transitionTiming:s}=t,{type:l="default",onClick:d,children:c,...u}=e,{alert:g,primary:p,secondary:h,grayscale:f,success:v,warning:P,error:b,info:E}=n;let m=f.light3,y=d?p.light2:f.light3,I=d?f.light2:"transparent",T=d?p.light1:"transparent",L=f.dark1;if("default"!==l){let e;L=f.light4,"alert"===l?(L=f.dark1,e=g):e="success"===l?v:"warning"===l?P:"danger"===l?b:"info"===l?E:"secondary"===l?h:p,m=e.base,y=d?e.dark1:e.base,I=d?e.dark1:"transparent",T=d?e.dark2:"transparent"}return(0,i.tZ)(r.Vp,(0,a.Z)({onClick:d},u,{css:(0,i.iv)({transition:`background-color ${s}s`,whiteSpace:"nowrap",cursor:d?"pointer":"default",overflow:"hidden",textOverflow:"ellipsis",backgroundColor:m,borderColor:I,borderRadius:21,padding:"0.35em 0.8em",lineHeight:1,color:L,maxWidth:"100%","&:hover":{backgroundColor:y,borderColor:T,opacity:1}},"","")}),c)}},21742:(e,t,n)=>{n.d(t,{Z:()=>T});var a=n(211965),i=n(667294),r=n(751995),o=n(104715),s=n(358593),l=n(204144),d=n(679789);const c=r.iK.div`
  width: 64px;
  display: flex;
  justify-content: flex-end;
`,u=(0,r.iK)(o.Ak)`
  ${({theme:e})=>`\n    border: 1px solid ${e.colors.grayscale.light2};\n    border-radius: ${e.gridUnit}px;\n    overflow: hidden;\n\n    .ant-card-body {\n      padding: ${4*e.gridUnit}px\n        ${2*e.gridUnit}px;\n    }\n    .ant-card-meta-detail > div:not(:last-child) {\n      margin-bottom: 0;\n    }\n    .ant-tooltip-open {\n      display: block;\n    }\n    .gradient-container {\n      position: relative;\n      height: 100%;\n    }\n    &:hover {\n      box-shadow: 8px 8px 28px 0px ${e.colors.grayscale.light1};\n      transition: box-shadow ${e.transitionTiming}s ease-in-out;\n\n      .cover-footer {\n        transform: translateY(0);\n      }\n    }\n  `}
`,g=r.iK.div`
  height: 264px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.grayscale.light2};
  overflow: hidden;

  .cover-footer {
    transform: translateY(${({theme:e})=>9*e.gridUnit}px);
    transition: ${({theme:e})=>e.transitionTiming}s ease-out;
  }
`,p=r.iK.div`
  display: flex;
  justify-content: flex-start;
  flex-direction: column;

  .card-actions {
    margin-left: auto;
    align-self: flex-start;
    padding-left: ${({theme:e})=>e.gridUnit}px;
    span[role='img'] {
      display: flex;
      align-items: center;
    }
  }

  .titleRow {
    display: flex;
    justify-content: flex-start;
    flex-direction: row;
  }
`,h=r.iK.span`
  overflow: hidden;
  text-overflow: ellipsis;

  ${({isDashboardCard:e})=>e&&a.iv`
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: break-spaces;
      height: 50px;
    `}

  & a {
    color: ${({theme:e})=>e.colors.grayscale.dark1} !important;
  }
`,f=r.iK.span`
  position: absolute;
  right: -1px;
  bottom: ${({theme:e})=>e.gridUnit}px;
`,v=r.iK.div`
  display: flex;
  flex-wrap: nowrap;
  position: relative;
  top: -${({theme:e})=>9*e.gridUnit}px;
  padding: 0 8px;
`,P=r.iK.div`
  flex: 1;
  overflow: hidden;
`,b=r.iK.div`
  align-self: flex-end;
  margin-left: auto;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
`,E=(0,r.iK)(o.Od)`
  h3 {
    margin: ${({theme:e})=>e.gridUnit}px 0;
  }

  ul {
    margin-bottom: 0;
  }
`,m={rows:1,width:150},y=({to:e,children:t})=>(0,a.tZ)("a",{href:e},t);function I({title:e,subtitle:t,url:n,linkComponent:c,titleRight:I,imgURL:T,imgFallbackURL:L,description:_,coverLeft:S,coverRight:w,actions:x,avatar:N,loading:Z,imgPosition:k="top",cover:A,certifiedBy:$,certificationDetails:R,isDashboardCard:M=!1}){const K=n&&c?c:y,j=(0,r.Fg)();return(0,a.tZ)(u,{cover:A||(0,a.tZ)(s.u,{mouseEnterDelay:.5,title:_},(0,a.tZ)(g,null,(0,a.tZ)(K,{to:n},(0,a.tZ)("div",{className:"gradient-container"},(0,a.tZ)(l.Z,{src:T||"",fallback:L||"",isLoading:Z,position:k}))),(0,a.tZ)(v,{className:"cover-footer"},!Z&&S&&(0,a.tZ)(P,null,S),!Z&&w&&(0,a.tZ)(b,null,w))))},Z&&(0,a.tZ)(o.Ak.Meta,{title:(0,a.tZ)(i.Fragment,null,(0,a.tZ)(p,null,(0,a.tZ)(o.Od.Input,{active:!0,size:"small",css:(0,a.iv)({width:Math.trunc(62.5*j.gridUnit)},"","")}),(0,a.tZ)("div",{className:"card-actions"},(0,a.tZ)(o.Od.Button,{active:!0,shape:"circle"})," ",(0,a.tZ)(o.Od.Button,{active:!0,css:(0,a.iv)({width:10*j.gridUnit},"","")})))),description:(0,a.tZ)(E,{round:!0,active:!0,title:!1,paragraph:m})}),!Z&&(0,a.tZ)(o.Ak.Meta,{title:(0,a.tZ)(p,null,t||null,(0,a.tZ)("div",{className:"titleRow"},(0,a.tZ)(s.u,{title:e},(0,a.tZ)(h,{isDashboardCard:M},$&&(0,a.tZ)(i.Fragment,null,(0,a.tZ)(d.Z,{certifiedBy:$,details:R})," "),e)),I&&(0,a.tZ)(f,null,I),(0,a.tZ)("div",{className:"card-actions"},x))),description:"",avatar:N||null}))}I.Actions=c;const T=I},848273:(e,t,n)=>{n.d(t,{$3:()=>u,AN:()=>f,LS:()=>c,OY:()=>g,Qz:()=>p,_U:()=>h,g:()=>s});var a=n(431069),i=n(115926),r=n.n(i);const o=Object.freeze(["dashboard","chart","saved_query"]),s=Object.freeze({DASHBOARD:"dashboard",CHART:"chart",QUERY:"saved_query"}),l={saved_query:1,chart:2,dashboard:3},d=e=>{if(!o.includes(e))throw new Error(`objectType ${e} is invalid`);return l[e]};function c(e,t,n){a.Z.get({endpoint:`/api/v1/tag/${e}`}).then((({json:e})=>t(e.result))).catch((e=>n(e)))}function u({objectType:e,objectId:t,includeTypes:n=!1},i,r){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!o.includes(e))throw new Error(`objectType ${e} is invalid`);a.Z.get({endpoint:`/api/v1/${e}/${t}`}).then((({json:e})=>i(e.result.tags.filter((e=>1===e.type))))).catch((e=>r(e)))}function g({objectType:e,objectId:t},n,i,r){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!o.includes(e))throw new Error(`objectType ${e} is invalid`);a.Z.delete({endpoint:`/api/v1/tag/${d(e)}/${t}/${n.name}`}).then((({json:e})=>i(e?JSON.stringify(e):"Successfully Deleted Tagged Objects"))).catch((e=>{const t=e.message;return r(t||"Error Deleting Tagged Objects")}))}function p(e,t,n){const i=e.map((e=>e.name));a.Z.delete({endpoint:`/api/v1/tag/?q=${r().encode(i)}`}).then((({json:e})=>e.message?t(e.message):t("Successfully Deleted Tag"))).catch((e=>{const t=e.message;return n(t||"Error Deleting Tag")}))}function h({objectType:e,objectId:t,includeTypes:n=!1},i,r,o){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");const s=d(e);a.Z.post({endpoint:`/api/v1/tag/${s}/${t}/`,body:JSON.stringify({properties:{tags:[i]}}),parseMethod:"json",headers:{"Content-Type":"application/json"}}).then((({json:e})=>r(JSON.stringify(e)))).catch((e=>o(e)))}function f({tagIds:e=[],types:t},n,i){let r=`/api/v1/tag/get_objects/?tagIds=${e}`;t&&(r+=`&types=${t}`),a.Z.get({endpoint:r}).then((({json:e})=>n(e.result))).catch((e=>i(e)))}},656590:(e,t)=>{t.ITEM_TYPES={PAGE:"PAGE",ELLIPSIS:"ELLIPSIS",FIRST_PAGE_LINK:"FIRST_PAGE_LINK",PREVIOUS_PAGE_LINK:"PREVIOUS_PAGE_LINK",NEXT_PAGE_LINK:"NEXT_PAGE_LINK",LAST_PAGE_LINK:"LAST_PAGE_LINK"},t.ITEM_KEYS={FIRST_ELLIPSIS:-1,SECOND_ELLIPSIS:-2,FIRST_PAGE_LINK:-3,PREVIOUS_PAGE_LINK:-4,NEXT_PAGE_LINK:-5,LAST_PAGE_LINK:-6}},653804:(e,t,n)=>{var a=n(656590);t.createFirstEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.FIRST_ELLIPSIS,value:e,isActive:!1}},t.createSecondEllipsis=function(e){return{type:a.ITEM_TYPES.ELLIPSIS,key:a.ITEM_KEYS.SECOND_ELLIPSIS,value:e,isActive:!1}},t.createFirstPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.FIRST_PAGE_LINK,key:a.ITEM_KEYS.FIRST_PAGE_LINK,value:1,isActive:1===t}},t.createPreviousPageLink=function(e){var t=e.currentPage;return{type:a.ITEM_TYPES.PREVIOUS_PAGE_LINK,key:a.ITEM_KEYS.PREVIOUS_PAGE_LINK,value:Math.max(1,t-1),isActive:1===t}},t.createNextPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.NEXT_PAGE_LINK,key:a.ITEM_KEYS.NEXT_PAGE_LINK,value:Math.min(n,t+1),isActive:t===n}},t.createLastPageLink=function(e){var t=e.currentPage,n=e.totalPages;return{type:a.ITEM_TYPES.LAST_PAGE_LINK,key:a.ITEM_KEYS.LAST_PAGE_LINK,value:n,isActive:t===n}},t.createPageFunctionFactory=function(e){var t=e.currentPage;return function(e){return{type:a.ITEM_TYPES.PAGE,key:e,value:e,isActive:e===t}}}},1158:(e,t)=>{t.createRange=function(e,t){for(var n=[],a=e;a<=t;a++)n.push(a);return n}},402371:(e,t,n)=>{var a=n(1158),i=n(653804);t.getPaginationModel=function(e){if(null==e)throw new Error("getPaginationModel(): options object should be a passed");var t=Number(e.totalPages);if(isNaN(t))throw new Error("getPaginationModel(): totalPages should be a number");if(t<0)throw new Error("getPaginationModel(): totalPages shouldn't be a negative number");var n=Number(e.currentPage);if(isNaN(n))throw new Error("getPaginationModel(): currentPage should be a number");if(n<0)throw new Error("getPaginationModel(): currentPage shouldn't be a negative number");if(n>t)throw new Error("getPaginationModel(): currentPage shouldn't be greater than totalPages");var r=null==e.boundaryPagesRange?1:Number(e.boundaryPagesRange);if(isNaN(r))throw new Error("getPaginationModel(): boundaryPagesRange should be a number");if(r<0)throw new Error("getPaginationModel(): boundaryPagesRange shouldn't be a negative number");var o=null==e.siblingPagesRange?1:Number(e.siblingPagesRange);if(isNaN(o))throw new Error("getPaginationModel(): siblingPagesRange should be a number");if(o<0)throw new Error("getPaginationModel(): siblingPagesRange shouldn't be a negative number");var s=Boolean(e.hidePreviousAndNextPageLinks),l=Boolean(e.hideFirstAndLastPageLinks),d=Boolean(e.hideEllipsis),c=d?0:1,u=[],g=i.createPageFunctionFactory(e);if(l||u.push(i.createFirstPageLink(e)),s||u.push(i.createPreviousPageLink(e)),1+2*c+2*o+2*r>=t){var p=a.createRange(1,t).map(g);u.push.apply(u,p)}else{var h=r,f=a.createRange(1,h).map(g),v=t+1-r,P=t,b=a.createRange(v,P).map(g),E=Math.min(Math.max(n-o,h+c+1),v-c-2*o-1),m=E+2*o,y=a.createRange(E,m).map(g);if(u.push.apply(u,f),!d){var I=E-1,T=(I===h+1?g:i.createFirstEllipsis)(I);u.push(T)}if(u.push.apply(u,y),!d){var L=m+1,_=(L===v-1?g:i.createSecondEllipsis)(L);u.push(_)}u.push.apply(u,b)}return s||u.push(i.createNextPageLink(e)),l||u.push(i.createLastPageLink(e)),u};var r=n(656590);t.ITEM_TYPES=r.ITEM_TYPES,t.ITEM_KEYS=r.ITEM_KEYS}}]);
//# sourceMappingURL=2c8ada94beac398451b8.chunk.js.map