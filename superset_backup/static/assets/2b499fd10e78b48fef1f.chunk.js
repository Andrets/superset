"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7637],{679789:(t,e,n)=>{n.d(e,{Z:()=>d});var i=n(667294),a=n(751995),l=n(61988),r=n(313322),o=n(358593),s=n(211965);const d=function({certifiedBy:t,details:e,size:n="l"}){const d=(0,a.Fg)();return(0,s.tZ)(o.u,{id:"certified-details-tooltip",title:(0,s.tZ)(i.Fragment,null,t&&(0,s.tZ)("div",null,(0,s.tZ)("strong",null,(0,l.t)("Certified by %s",t))),(0,s.tZ)("div",null,e))},(0,s.tZ)(r.Z.Certified,{iconColor:d.colors.primary.base,iconSize:n}))}},222545:(t,e,n)=>{n.d(e,{Z:()=>h}),n(667294);var i=n(281545),a=n(751995),l=n(358593),r=n(104715);var o,s,d=n(211965);const g=null!=(o=null==(s=(0,i.Z)().get())?void 0:s.colors)?o:[],c=t=>`\n  width: ${6*t.gridUnit}px;\n  height: ${6*t.gridUnit}px;\n  line-height: ${6*t.gridUnit}px;\n  font-size: ${t.typography.sizes.m}px;\n`,u=(0,a.iK)(r.qE)`
  ${({theme:t})=>c(t)}
`,p=(0,a.iK)(r.qE.Group)`
  .ant-avatar {
    ${({theme:t})=>c(t)}
  }
`;function h({users:t,maxCount:e=4}){return(0,d.tZ)(p,{maxCount:e},t.map((({first_name:t,last_name:e,id:n})=>{var i,a;const r=`${t} ${e}`,o=function(t,e){return t?e[function(t,e){const n=[...t].map((t=>t.charCodeAt(0))),i=n.length,a=i%(e-1)+1,l=n.reduce(((t,e)=>t+e))%e;let r=n[0]%e;return[...new Array(i)].forEach((()=>{r=(a*r+l)%e})),r}(t,e.length)]:"transparent"}(`${n}-${t}-${e}`,g);return(0,d.tZ)(l.u,{key:r,title:r,placement:"top"},(0,d.tZ)(u,{key:r,style:{backgroundColor:o,borderColor:o}},null==t||null==(i=t[0])?void 0:i.toLocaleUpperCase(),null==e||null==(a=e[0])?void 0:a.toLocaleUpperCase()))})))}},583556:(t,e,n)=>{n.d(e,{P:()=>c});var i=n(667294),a=n(751995),l=n(59361),r=n(358593),o=n(211965);const s=(0,a.iK)(l.Z)`
  ${({theme:t})=>`\n  margin-top: ${t.gridUnit}px;\n  margin-bottom: ${t.gridUnit}px;\n  font-size: ${t.typography.sizes.s}px;\n  `};
`,d=({name:t,id:e,index:n,onDelete:a,editable:l=!1,onClick:d,toolTipTitle:g=t})=>{const c=(0,i.useMemo)((()=>t.length>20),[t])?`${t.slice(0,20)}...`:t;return(0,o.tZ)(i.Fragment,null,l?(0,o.tZ)(r.u,{title:g,key:g},(0,o.tZ)(s,{key:e,closable:l,onClose:()=>n?null==a?void 0:a(n):null,color:"blue"},c)):(0,o.tZ)(r.u,{title:g,key:g},(0,o.tZ)(s,{role:"link",key:e,onClick:d},e?(0,o.tZ)("a",{href:`/superset/all_entities/?id=${e}`,target:"_blank",rel:"noreferrer"},c):c)))},g=a.iK.div`
  max-width: 100%;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
`,c=({tags:t,editable:e=!1,onDelete:n,maxTags:a})=>{const[l,r]=(0,i.useState)(a),s=t=>{null==n||n(t)},c=(0,i.useMemo)((()=>l?t.length>l:null),[t.length,l]),u=(0,i.useMemo)((()=>"number"==typeof l?t.length-l+1:null),[c,t.length,l]);return(0,o.tZ)(g,{className:"tag-list"},c&&"number"==typeof l?(0,o.tZ)(i.Fragment,null,t.slice(0,l-1).map(((t,n)=>(0,o.tZ)(d,{id:t.id,key:t.id,name:t.name,index:n,onDelete:s,editable:e}))),t.length>l?(0,o.tZ)(d,{name:`+${u}...`,onClick:()=>r(void 0),toolTipTitle:t.map((t=>t.name)).join(", ")}):null):(0,o.tZ)(i.Fragment,null,t.map(((t,n)=>(0,o.tZ)(d,{id:t.id,key:t.id,name:t.name,index:n,onDelete:s,editable:e}))),a&&t.length>a?(0,o.tZ)(d,{name:"...",onClick:()=>r(a)}):null))}},707628:(t,e,n)=>{n.r(e),n.d(e,{default:()=>S});var i=n(211965),a=n(751995),l=n(61988),r=n(667294),o=n(835932),s=n(838703),d=n(414114),g=n(767697),c=n(852564),u=n(730381),p=n.n(u),h=n(676962),m=n(583556),y=n(222545),Z=n(94301);const b=a.iK.div`
  text-align: left;
  border-radius: ${({theme:t})=>1*t.gridUnit}px 0;
  .table {
    table-layout: fixed;
  }
  .td {
    width: 33%;
  }
  .entity-title {
    font-family: Inter;
    font-size: ${({theme:t})=>t.typography.sizes.m}px;
    font-weight: ${({theme:t})=>t.typography.weights.medium};
    line-height: 17px;
    letter-spacing: 0px;
    text-align: left;
    margin: ${({theme:t})=>4*t.gridUnit}px 0;
  }
`;function f({search:t="",setShowTagModal:e,objects:n}){const a=n.dashboard.length>0||n.chart.length>0||n.query.length>0,o=t=>{const e=n[t].map((e=>({[t]:(0,i.tZ)("a",{href:e.url},e.name),modified:p().utc(e.changed_on).fromNow(),tags:e.tags,owners:e.owners})));return(0,i.tZ)(h.Z,{className:"table-condensed",emptyWrapperType:h.u.Small,data:e,pageSize:10,columns:[{accessor:t,Header:"Title"},{Cell:({row:{original:{tags:t=[]}}})=>(0,i.tZ)(m.P,{tags:t.filter((t=>"TagTypes.custom"===t.type||1===t.type)),maxTags:3}),Header:(0,l.t)("Tags"),accessor:"tags",disableSortBy:!0},{Cell:({row:{original:{owners:t=[]}}})=>(0,i.tZ)(y.Z,{users:t}),Header:(0,l.t)("Owners"),accessor:"owners",disableSortBy:!0,size:"xl"}]})};return(0,i.tZ)(b,null,a?(0,i.tZ)(r.Fragment,null,(0,i.tZ)("div",{className:"entity-title"},(0,l.t)("Dashboards")),o("dashboard"),(0,i.tZ)("div",{className:"entity-title"},(0,l.t)("Charts")),o("chart"),(0,i.tZ)("div",{className:"entity-title"},(0,l.t)("Queries")),o("query")):(0,i.tZ)(Z.XJ,{image:"dashboard.svg",title:(0,l.t)("No entities have this tag currently assigned"),buttonAction:()=>e(!0),buttonText:(0,l.t)("Add tag to entities")}))}var x=n(745181),$=n(848273),v=n(83379),w=n(535755),T=n(491927);const k=t=>i.iv`
  display: flex;
  align-items: center;
  margin-left: ${t.gridUnit}px;
  & > span {
    margin-right: ${3*t.gridUnit}px;
  }
`,U=a.iK.div`
  ${({theme:t})=>`\n  background-color: ${t.colors.grayscale.light4};\n  .select-control {\n    margin-left: ${4*t.gridUnit}px;\n    margin-right: ${4*t.gridUnit}px;\n    margin-bottom: ${2*t.gridUnit}px;\n  }\n  .select-control-label {\n    text-transform: uppercase;\n    font-size: ${3*t.gridUnit}px;\n    color: ${t.colors.grayscale.base};\n    margin-bottom: ${1*t.gridUnit}px;\n  }\n  .entities {\n    margin: ${6*t.gridUnit}px; 0px;\n  }\n  .pagination-container {\n    background-color: transparent;\n  }\n  `}
`,C=a.iK.div`
  ${({theme:t})=>`\n  height: ${12.5*t.gridUnit}px;\n  background-color: ${t.colors.grayscale.light5};\n  margin-bottom: ${4*t.gridUnit}px;\n  .navbar-brand {\n    margin-left: ${2*t.gridUnit}px;\n    font-weight: ${t.typography.weights.bold};\n  }\n  .header {\n    font-weight: ${t.typography.weights.bold};\n    margin-right:  ${3*t.gridUnit}px;\n    text-align: left;\n    font-size: ${4.5*t.gridUnit}px;\n    padding: ${3*t.gridUnit}px;\n    display: inline-block;\n    line-height: ${9*t.gridUnit}px;\n  }\n  `};
`,S=(0,d.ZP)((function(){const[t]=(0,w.Wd)("id",w.yz),[e,n]=(0,r.useState)(null),[a,u]=(0,r.useState)(!1),{addSuccessToast:p,addDangerToast:h}=(0,d.e1)(),[m,y]=(0,r.useState)(!1),[Z,b]=(0,r.useState)({dashboard:[],chart:[],query:[]}),S={title:(null==e?void 0:e.name)||"",placeholder:"testing",onSave:t=>{},canEdit:!1,label:(0,l.t)("dataset name")},z=[];if(null!=e&&e.description){const t={type:g.pG.Description,value:(null==e?void 0:e.description)||""};z.push(t)}const _={type:g.pG.Owner,createdBy:(0,v.Z)(null==e?void 0:e.created_by),createdOn:(0,T.L)((null==e?void 0:e.created_on_delta_humanized)||"")};z.push(_);const F={type:g.pG.LastModified,value:(0,T.L)((null==e?void 0:e.changed_on_delta_humanized)||""),modifiedBy:(0,v.Z)(null==e?void 0:e.changed_by)};z.push(F);const D=()=>{y(!0),e?(0,$.AN)({tagIds:[null==e?void 0:e.id]||0,types:null},(t=>{const e={dashboard:[],chart:[],query:[]};t.forEach((function(t){const n=t.type;e[n].push(t)})),b(e),y(!1)}),(t=>{h("Error Fetching Tagged Objects"),y(!1)})):h("Error tag object is not referenced!")},E=t=>{(0,$.LS)(t,(t=>{n(t),y(!1)}),(t=>{h((0,l.t)("Error Fetching Tagged Objects")),y(!1)}))};return(0,r.useEffect)((()=>{t&&(y(!0),E(t))}),[t]),(0,r.useEffect)((()=>{e&&D()}),[e]),m?(0,i.tZ)(s.Z,null):(0,i.tZ)(U,null,(0,i.tZ)(x.Z,{show:a,onHide:()=>{u(!1)},editTag:e,addSuccessToast:p,addDangerToast:h,refreshData:()=>{D(),t&&E(t)}}),(0,i.tZ)(C,null,(0,i.tZ)(c.u,{additionalActionsMenu:(0,i.tZ)(r.Fragment,null),editableTitleProps:S,faveStarProps:{itemId:1,saveFaveStar:()=>{}},showFaveStar:!1,showTitlePanelItems:!0,titlePanelAdditionalItems:(0,i.tZ)("div",{css:k},(0,i.tZ)(g.ZP,{items:z,tooltipPlacement:"bottom"})),rightPanelAdditionalItems:(0,i.tZ)(r.Fragment,null,(0,i.tZ)(o.Z,{buttonStyle:"secondary",onClick:()=>u(!0),showMarginRight:!1},(0,l.t)("Edit Tag")," ")),menuDropdownProps:{disabled:!0},showMenuDropdown:!1})),(0,i.tZ)("div",{className:"entities"},(0,i.tZ)(f,{search:(null==e?void 0:e.name)||"",setShowTagModal:u,objects:Z})))}))}}]);
//# sourceMappingURL=2b499fd10e78b48fef1f.chunk.js.map