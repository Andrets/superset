"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[409],{770409:(l,e,t)=>{t.r(e),t.d(e,{default:()=>T});var n=t(667294),i=t(751995),a=t(61988),r=t(828216),s=t(269296),o=t(115926),u=t.n(o),d=t(431069),c=t(998286),m=t(211965);const v=i.iK.span``,f=i.iK.span`
  font-weight: bold;
  margin-right: 0.5em;
`,p=i.iK.span`
  font-size: 0.9em;
`,h=i.iK.span`
  margin-right: 0.5em;

  &.showArrow {
    :before {
      content: '→';
      margin-right: 0.5em;
      font-size: 1.2em;
    }
  }
`,g=(l,e)=>l.replace("T00:00:00","")||(e?"-∞":"∞"),b=(l,e,t="col")=>{const n=l.split(" : ");if(1===n.length)return l;const i=(0,s.X0)(e);return"Calendar"==i||"Common"==i?`${e} по (${g(n[1])})`:`${g(n[0],!0)} ≤ ${t} < ${g(n[1])}`},y=l=>{const{type:e,name:t,id:i,label:a,first:r}=l,[s,o]=(0,n.useState)(a);return(0,n.useEffect)((()=>{"filter_time"===e?(async l=>{const e=`/api/v1/time_range/?q=${u().encode_uri(l)}`;try{var t,n,i,a,r,s;const l=await d.Z.get({endpoint:e}),o=`${(null==l||null==(t=l.json)||null==(n=t.result)?void 0:n.since)||""} : ${(null==l||null==(i=l.json)||null==(a=i.result)?void 0:a.until)||""}`;return{value:b(o,null==l||null==(r=l.json)||null==(s=r.result)?void 0:s.timeRange)}}catch(l){const e=await(0,c.O$)(l);return{error:e.message||e.error||l.statusText}}})(a).then((l=>o(null==l?void 0:l.value))):o(a)}),[a]),(0,m.tZ)(v,{id:i},(0,m.tZ)(h,{className:r?void 0:"showArrow"},(0,m.tZ)(f,null,t,":"),(0,m.tZ)(p,null,s)))},k=i.iK.div``,Z=i.iK.span`
  font-size: 0.9em;
`,w=i.iK.span`
  font-weight: bold;
  margin-right: 0.5em;
`,$=i.iK.div`
  & > span:not(:last-child) {
    margin-right: 0.5em;
  }
`,K=[{key:"market",label:"Рынок:"},{key:"marketAll",label:"100% Рынок:"},{key:"product",label:"Продукт:"},{key:"productAll",label:"100% Продукт:"},{key:"period",label:"Период:"},{key:"comparisonPeriod",label:"Период сравнения:"},{key:"facts",label:"Факт:"}],S=({selectors:l})=>{const e=K.map((e=>{const t=null==l?void 0:l[e.key],i=(l=>{var e,t,n,i;return null!=l&&l.isActive?null!=(e=null==l||null==(t=l.initialSelectedOptions)||null==(n=t[0])?void 0:n.label)?e:null==l||null==(i=l.initialSelectedOptions)?void 0:i.label:void 0})(t);return null!=t&&t.showInDashboardLegend&&i?(0,m.tZ)(n.Fragment,null,(0,m.tZ)(w,null,e.label),(0,m.tZ)(Z,null,i)):null})).filter(Boolean);return e.length?(0,m.tZ)("div",{style:{marginBottom:16}},(0,m.tZ)("div",{style:{fontWeight:600,marginBottom:4}},(0,a.t)("Selectors")),(0,m.tZ)($,null,e.map(((l,e)=>(0,m.tZ)("span",{key:e},l))))):null},F=({nativeFilters:l,dataMask:e})=>{const[t,i]=(0,n.useState)([]);return(0,n.useEffect)((()=>{const t=[];Object.keys((null==l?void 0:l.filters)||{}).forEach((n=>{var i,a,r,s,o,u;t.push({id:n,name:null==l?void 0:l.filters[n].name,label:"filter_time"!==(null==l||null==(i=l.filters[n])?void 0:i.filterType)?null==(a=e[n])||null==(r=a.filterState)?void 0:r.label:null==(s=e[n])||null==(o=s.filterState)?void 0:o.value,type:null==l?void 0:l.filters[n].filterType,first:!0,show:null==l||null==(u=l.filters[n])?void 0:u.showViewFilterControl})}));const n=t.filter((l=>(null==l?void 0:l.label)&&(null==l?void 0:l.show))).map((l=>(0,m.tZ)(y,{id:l.id,name:l.name,key:l.id,label:l.label,type:l.type,first:l.first})));i(n)}),[e,l]),t.length?(0,m.tZ)("div",{style:{marginBottom:16}},(0,m.tZ)("div",{style:{fontWeight:600,marginBottom:4}},(0,a.t)("Filters")),(0,m.tZ)("div",null,t)):null},T=({dashboardData:l})=>{const e=(0,r.v9)((l=>l.selectors.selectors)),{nativeFilters:t,dataMask:n}=l;return(0,m.tZ)(k,null,(0,m.tZ)(F,{nativeFilters:t,dataMask:n}),(0,m.tZ)(S,{selectors:e}))}}}]);
//# sourceMappingURL=ef21434f3de9164c4782.chunk.js.map