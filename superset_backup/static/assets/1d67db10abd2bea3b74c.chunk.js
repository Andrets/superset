"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[1090],{927845:(e,t,a)=>{a.d(t,{Z:()=>u,j:()=>r});var n=a(573126),l=a(667294),i=a(799299),o=a(211965);const r=()=>{var e;return null==(e=document.getElementById("controlSections"))?void 0:e.lastElementChild},s=e=>{var t,a;const n=null==(t=window)?void 0:t.innerHeight,l=null==e||null==(a=e.getBoundingClientRect())?void 0:a.top;return n&&l?l/n:0},u=({getPopupContainer:e,getVisibilityRatio:t=s,visible:a,destroyTooltipOnHide:u=!1,...c})=>{const d=(0,l.useRef)(),[m,p]=(0,l.useState)(void 0===a?c.defaultVisible:a),[h,v]=l.useState("right"),g=(0,l.useCallback)((()=>{const e=t(d.current);v(e<.35&&"rightTop"!==h?"rightTop":e>.65&&"rightBottom"!==h?"rightBottom":"right")}),[t]),Z=(0,l.useCallback)((e=>{const t=r();t&&t.style.setProperty("overflow-y",e?"hidden":"auto","important")}),[g]),f=(0,l.useCallback)((t=>(d.current=t,(null==e?void 0:e(t))||document.body)),[g,e]),y=(0,l.useCallback)((e=>{void 0===e&&Z(e),p(!!e),null==c.onVisibleChange||c.onVisibleChange(!!e)}),[c,Z]),b=(0,l.useCallback)((e=>{"Escape"===e.key&&(p(!1),null==c.onVisibleChange||c.onVisibleChange(!1))}),[c]);return(0,l.useEffect)((()=>{void 0!==a&&p(!!a)}),[a]),(0,l.useEffect)((()=>{void 0!==m&&Z(m)}),[m,Z]),(0,l.useEffect)((()=>(m&&document.addEventListener("keydown",b),()=>{document.removeEventListener("keydown",b)})),[b,m]),(0,l.useEffect)((()=>{m&&g()}),[m,g]),(0,o.tZ)(i.Z,(0,n.Z)({},c,{visible:m,arrowPointAtCenter:!0,placement:h,onVisibleChange:y,getPopupContainer:f,destroyTooltipOnHide:u}))}},374092:(e,t,a)=>{a.d(t,{Z:()=>K});var n=a(667294),l=a(751995),i=a(211965),o=a(903297),r=a(5364),s=a(61988),u=a(835932),c=a(482342),d=a(774069),m=a(104715),p=a(313322),h=a(281315),v=a(358593),g=a(112515),Z=a(427600),f=a(454076),y=a(927845),b=a(61230),C=a(287183);function w(e){let t="Last week";return b.bk.has(e.value)?t=e.value:e.onChange(t),(0,i.tZ)(n.Fragment,null,(0,i.tZ)("div",{className:"section-title"},(0,s.t)("Configure Time Range: Last...")),(0,i.tZ)(C.Y.Group,{value:t,onChange:t=>e.onChange(t.target.value)},b.Sm.map((({value:e,label:t})=>(0,i.tZ)(C.Y,{key:e,value:e,className:"vertical-radio"},t)))))}var E=a(831209);function D({onChange:e,value:t}){return(0,n.useEffect)((()=>{b.LY.has(t)||e(E.gT)}),[e,t]),b.LY.has(t)?(0,i.tZ)(n.Fragment,null,(0,i.tZ)("div",{className:"section-title"},(0,s.t)("Configure Time Range: Previous...")),(0,i.tZ)(C.Y.Group,{value:t,onChange:t=>e(t.target.value)},b._S.map((({value:e,label:t})=>(0,i.tZ)(C.Y,{key:e,value:e,className:"vertical-radio"},t))))):null}var x=a(593754),M=a.n(x),T=a(828216),$=a(458146),S=a(9875),k=a(662276),N=a(409882);function A(e){var t;const{customRange:a,matchedFlag:n}=(0,b.c_)(e.value);n||e.onChange((0,b.jK)(a));const{sinceDatetime:l,sinceMode:o,sinceGrain:r,sinceGrainValue:u,untilDatetime:c,untilMode:d,untilGrain:p,untilGrainValue:v,anchorValue:g,anchorMode:Z}={...a};function f(t,n){e.onChange((0,b.jK)({...a,[t]:n}))}function y(t,n){M()(n)&&n>0&&e.onChange((0,b.jK)({...a,[t]:n}))}const w=(0,T.v9)((e=>{var t;return null==e||null==(t=e.common)?void 0:t.locale})),E=null==(t=$.locales[b.ZU[w]])?void 0:t.DatePicker;return(0,i.tZ)("div",null,(0,i.tZ)("div",{className:"section-title"},(0,s.t)("Configure custom time range")),(0,i.tZ)(m.X2,{gutter:24},(0,i.tZ)(m.JX,{span:12},(0,i.tZ)("div",{className:"control-label"},(0,s.t)("START (INCLUSIVE)")," ",(0,i.tZ)(N.V,{tooltip:(0,s.t)("Start date included in time range"),placement:"right"})),(0,i.tZ)(h.Z,{ariaLabel:(0,s.t)("START (INCLUSIVE)"),options:b._d,value:o,onChange:e=>f("sinceMode",e)}),"specific"===o&&(0,i.tZ)(m.X2,null,(0,i.tZ)(k.M,{showTime:!0,defaultValue:(0,b.DL)(l),onChange:e=>f("sinceDatetime",e.format(b.KZ)),allowClear:!1,locale:E})),"relative"===o&&(0,i.tZ)(m.X2,{gutter:8},(0,i.tZ)(m.JX,{span:11},(0,i.tZ)(S.Rn,{placeholder:(0,s.t)("Relative quantity"),value:Math.abs(u),min:1,defaultValue:1,onChange:e=>y("sinceGrainValue",e||1),onStep:e=>y("sinceGrainValue",e||1)})),(0,i.tZ)(m.JX,{span:13},(0,i.tZ)(h.Z,{ariaLabel:(0,s.t)("Relative period"),options:b.kj,value:r,onChange:e=>f("sinceGrain",e)})))),(0,i.tZ)(m.JX,{span:12},(0,i.tZ)("div",{className:"control-label"},(0,s.t)("END (EXCLUSIVE)")," ",(0,i.tZ)(N.V,{tooltip:(0,s.t)("End date excluded from time range"),placement:"right"})),(0,i.tZ)(h.Z,{ariaLabel:(0,s.t)("END (EXCLUSIVE)"),options:b.hj,value:d,onChange:e=>f("untilMode",e)}),"specific"===d&&(0,i.tZ)(m.X2,null,(0,i.tZ)(k.M,{showTime:!0,defaultValue:(0,b.DL)(c),onChange:e=>f("untilDatetime",e.format(b.KZ)),allowClear:!1,locale:E})),"relative"===d&&(0,i.tZ)(m.X2,{gutter:8},(0,i.tZ)(m.JX,{span:11},(0,i.tZ)(S.Rn,{placeholder:(0,s.t)("Relative quantity"),value:v,min:1,defaultValue:1,onChange:e=>y("untilGrainValue",e||1),onStep:e=>y("untilGrainValue",e||1)})),(0,i.tZ)(m.JX,{span:13},(0,i.tZ)(h.Z,{ariaLabel:(0,s.t)("Relative period"),options:b.Ae,value:p,onChange:e=>f("untilGrain",e)}))))),"relative"===o&&"relative"===d&&(0,i.tZ)("div",{className:"control-anchor-to"},(0,i.tZ)("div",{className:"control-label"},(0,s.t)("Anchor to")),(0,i.tZ)(m.X2,{align:"middle"},(0,i.tZ)(m.JX,null,(0,i.tZ)(C.Y.Group,{onChange:function(t){const n=t.target.value;"now"===n?e.onChange((0,b.jK)({...a,anchorValue:"now",anchorMode:n})):e.onChange((0,b.jK)({...a,anchorValue:b.V7,anchorMode:n}))},defaultValue:"now",value:Z},(0,i.tZ)(C.Y,{key:"now",value:"now"},(0,s.t)("NOW")),(0,i.tZ)(C.Y,{key:"specific",value:"specific"},(0,s.t)("Date/Time")))),"now"!==Z&&(0,i.tZ)(m.JX,null,(0,i.tZ)(k.M,{showTime:!0,defaultValue:(0,b.DL)(g),onChange:e=>f("anchorValue",e.format(b.KZ)),allowClear:!1,className:"control-anchor-to-datetime",locale:E})))))}var V=a(573126);const L=(0,i.tZ)(n.Fragment,null,(0,i.tZ)("div",null,(0,i.tZ)("h3",null,"DATETIME"),(0,i.tZ)("p",null,(0,s.t)("Return to specific datetime.")),(0,i.tZ)("h4",null,(0,s.t)("Syntax")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,"datetime([string])")),(0,i.tZ)("h4",null,(0,s.t)("Example")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,'datetime("2020-03-01 12:00:00")\ndatetime("now")\ndatetime("last year")'))),(0,i.tZ)("div",null,(0,i.tZ)("h3",null,"DATEADD"),(0,i.tZ)("p",null,(0,s.t)("Moves the given set of dates by a specified interval.")),(0,i.tZ)("h4",null,(0,s.t)("Syntax")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,"dateadd([datetime], [integer], [dateunit])\ndateunit = (year | quarter | month | week | day | hour | minute | second)")),(0,i.tZ)("h4",null,(0,s.t)("Example")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,'dateadd(datetime("today"), -13, day)\ndateadd(datetime("2020-03-01"), 2, day)'))),(0,i.tZ)("div",null,(0,i.tZ)("h3",null,"DATETRUNC"),(0,i.tZ)("p",null,(0,s.t)("Truncates the specified date to the accuracy specified by the date unit.")),(0,i.tZ)("h4",null,(0,s.t)("Syntax")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,"datetrunc([datetime], [dateunit])\ndateunit = (year | quarter | month | week)")),(0,i.tZ)("h4",null,(0,s.t)("Example")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,'datetrunc(datetime("2020-03-01"), week)\ndatetrunc(datetime("2020-03-01"), month)'))),(0,i.tZ)("div",null,(0,i.tZ)("h3",null,"LASTDAY"),(0,i.tZ)("p",null,(0,s.t)("Get the last date by the date unit.")),(0,i.tZ)("h4",null,(0,s.t)("Syntax")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,"lastday([datetime], [dateunit])\ndateunit = (year | month | week)")),(0,i.tZ)("h4",null,(0,s.t)("Example")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,'lastday(datetime("today"), month)'))),(0,i.tZ)("div",null,(0,i.tZ)("h3",null,"HOLIDAY"),(0,i.tZ)("p",null,(0,s.t)("Get the specify date for the holiday")),(0,i.tZ)("h4",null,(0,s.t)("Syntax")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,"holiday([string])\nholiday([holiday string], [datetime])\nholiday([holiday string], [datetime], [country name])")),(0,i.tZ)("h4",null,(0,s.t)("Example")),(0,i.tZ)("pre",null,(0,i.tZ)("code",null,'holiday("new year")\nholiday("christmas", datetime("2019"))\nholiday("christmas", dateadd(datetime("2019"), 1, year))\nholiday("christmas", datetime("2 years ago"))\nholiday("Easter Monday", datetime("2019"), "UK")')))),R=e=>{const t=(0,l.Fg)();return(0,i.tZ)(i.ms,null,(({css:a})=>(0,i.tZ)(v.u,(0,V.Z)({overlayClassName:a`
            .ant-tooltip-content {
              min-width: ${125*t.gridUnit}px;
              max-height: 410px;
              overflow-y: scroll;

              .ant-tooltip-inner {
                max-width: ${125*t.gridUnit}px;
                h3 {
                  font-size: ${t.typography.sizes.m}px;
                  font-weight: ${t.typography.weights.bold};
                }
                h4 {
                  font-size: ${t.typography.sizes.m}px;
                  font-weight: ${t.typography.weights.bold};
                }
                pre {
                  border: none;
                  text-align: left;
                  word-break: break-word;
                  font-size: ${t.typography.sizes.s}px;
                }
              }
            }
          `},e))))};function I(e){return(0,i.tZ)(R,(0,V.Z)({title:L},e))}function U(e){return e.includes(b.UD)?e:e.startsWith("Last")?[e,""].join(b.UD):e.startsWith("Next")?["",e].join(b.UD):b.UD}function G(e){const t=U(e.value||""),[a,l]=t.split(b.UD);function o(t,n){"since"===t?e.onChange(`${n}${b.UD}${l}`):e.onChange(`${a}${b.UD}${n}`)}return t!==e.value&&e.onChange(U(e.value||"")),(0,i.tZ)(n.Fragment,null,(0,i.tZ)("div",{className:"section-title"},(0,s.t)("Configure Advanced Time Range "),(0,i.tZ)(I,{placement:"rightBottom"},(0,i.tZ)("i",{className:"fa fa-info-circle text-muted"}))),(0,i.tZ)("div",{className:"control-label"},(0,s.t)("START (INCLUSIVE)")," ",(0,i.tZ)(N.V,{tooltip:(0,s.t)("Start date included in time range"),placement:"right"})),(0,i.tZ)(S.II,{key:"since",value:a,onChange:e=>o("since",e.target.value)}),(0,i.tZ)("div",{className:"control-label"},(0,s.t)("END (EXCLUSIVE)")," ",(0,i.tZ)(N.V,{tooltip:(0,s.t)("End date excluded from time range"),placement:"right"})),(0,i.tZ)(S.II,{key:"until",value:l,onChange:e=>o("until",e.target.value)}))}const _="#45BED6",z=l.iK.div`
  ${({theme:e,isActive:t,isPlaceholder:a})=>i.iv`
    width: 100%;
    height: ${8*e.gridUnit}px;

    display: flex;
    align-items: center;
    flex-wrap: nowrap;

    padding: 0 ${3*e.gridUnit}px;

    background-color: ${e.colors.grayscale.light5};

    border: 1px solid
      ${t?_:e.colors.grayscale.light2};
    border-radius: ${e.borderRadius}px;

    cursor: pointer;

    transition: border-color 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
    :hover,
    :focus {
      border-color: ${_};
    }

    .date-label-content {
      color: ${a?e.colors.grayscale.light1:e.colors.grayscale.dark1};
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
      flex-shrink: 1;
      white-space: nowrap;
    }

    span[role='img'] {
      margin-left: auto;
      padding-left: ${e.gridUnit}px;

      & > span[role='img'] {
        line-height: 0;
      }
    }
  `}
`,P=(0,n.forwardRef)(((e,t)=>{const a=(0,l.Fg)();return(0,i.tZ)(z,(0,V.Z)({},e,{tabIndex:0}),(0,i.tZ)("span",{className:"date-label-content",ref:t},"string"==typeof e.label?(0,s.t)(e.label):e.label),(0,i.tZ)(p.Z.CalendarOutlined,{iconSize:"s",iconColor:a.colors.grayscale.base}))})),F=(0,l.iK)(h.Z)`
  width: 272px;
`,Y=l.iK.div`
  ${({theme:e})=>i.iv`
    .ant-row {
      margin-top: 8px;
    }

    .ant-input-number {
      width: 100%;
    }

    .ant-picker {
      padding: 4px 17px 4px;
      border-radius: 4px;
      width: 100%;
    }

    .ant-divider-horizontal {
      margin: 16px 0;
    }

    .control-label {
      font-size: 11px;
      font-weight: ${e.typography.weights.medium};
      color: ${e.colors.grayscale.light2};
      line-height: 16px;
      text-transform: uppercase;
      margin: 8px 0;
    }

    .vertical-radio {
      display: block;
      height: 40px;
      line-height: 40px;
    }

    .section-title {
      font-style: normal;
      font-weight: ${e.typography.weights.bold};
      font-size: 15px;
      line-height: 24px;
      margin-bottom: 8px;
    }

    .control-anchor-to {
      margin-top: 16px;
    }

    .control-anchor-to-datetime {
      width: 217px;
    }

    .footer {
      text-align: right;
    }
  `}
`,X=l.iK.span`
  span {
    margin-right: ${({theme:e})=>2*e.gridUnit}px;
    vertical-align: middle;
  }
  .text {
    vertical-align: middle;
  }
  .error {
    color: ${({theme:e})=>e.colors.error.base};
  }
`,O=(e,t,a)=>e?(0,i.tZ)("div",null,t&&(0,i.tZ)("strong",null,t),a&&(0,i.tZ)("div",{css:e=>i.iv`
            margin-top: ${e.gridUnit}px;
          `},a)):a||null;function K(e){var t;const{onChange:a,onOpenPopover:h=f.EI,onClosePopover:C=f.EI,overlayStyle:E="Popover",isOverflowingFilterBar:x=!1}=e,M=(0,b.Ct)(),T=null!=(t=e.value)?t:M,[$,S]=(0,n.useState)(T),[k,N]=(0,n.useState)(!1),V=(0,n.useMemo)((()=>(0,b.X0)(T)),[T]),[L,R]=(0,n.useState)(V),[I,U]=(0,n.useState)(T),[_,z]=(0,n.useState)(T),[K,j]=(0,n.useState)(!1),[B,H]=(0,n.useState)(T),[q,J]=(0,n.useState)(T),W=(0,l.Fg)(),[Q,ee]=(0,o.Z)();function te(){z(T),R(V),N(!1),C()}(0,n.useEffect)((()=>{if(T===r.vM)return S(r.vM),J(null),void j(!0);(0,b.z1)(T).then((({value:e,error:t})=>{t?(H(t||""),j(!1),J(T||null)):("Common"===V||"Calendar"===V||"No filter"===V?(S(T),J(O(ee,T,e))):(S(e||""),J(O(ee,e,T))),j(!0)),U(T),H(e||T)}))}),[V,ee,Q,T]),(0,g.bX)((()=>{if(_===r.vM)return H(r.vM),U(r.vM),void j(!0);I!==_&&(0,b.z1)(_).then((({value:e,error:t})=>{t?(H(t||""),j(!1)):(H(e||""),j(!0)),U(_)}))}),Z.M$,[_]);const ae=()=>{k?te():(z(T),R(V),N(!0),h())},ne=(0,i.tZ)(Y,null,(0,i.tZ)("div",{className:"control-label"},(0,s.t)("RANGE TYPE")),(0,i.tZ)(F,{ariaLabel:(0,s.t)("RANGE TYPE"),options:b.un,value:L,onChange:function(e){e===r.vM&&z(r.vM),R(e)}}),"No filter"!==L&&(0,i.tZ)(m.iz,null),"Common"===L&&(0,i.tZ)(w,{value:_,onChange:z}),"Calendar"===L&&(0,i.tZ)(D,{value:_,onChange:z}),"Advanced"===L&&(0,i.tZ)(G,{value:_,onChange:z}),"Custom"===L&&(0,i.tZ)(A,{value:_,onChange:z}),"No filter"===L&&(0,i.tZ)("div",null),(0,i.tZ)(m.iz,null),(0,i.tZ)("div",null,(0,i.tZ)("div",{className:"section-title"},(0,s.t)("Actual time range")),K&&(0,i.tZ)("div",null,"No filter"===B?(0,s.t)("No filter"):B),!K&&(0,i.tZ)(X,{className:"warning"},(0,i.tZ)(p.Z.ErrorSolidSmall,{iconColor:W.colors.error.base}),(0,i.tZ)("span",{className:"text error"},B))),(0,i.tZ)(m.iz,null),(0,i.tZ)("div",{className:"footer"},(0,i.tZ)(u.Z,{buttonStyle:"secondary",cta:!0,key:"cancel",onClick:te},(0,s.t)("CANCEL")),(0,i.tZ)(u.Z,{buttonStyle:"primary",cta:!0,disabled:!K,key:"apply",onClick:function(){a(_),N(!1),C()}},(0,s.t)("APPLY")))),le=(0,i.tZ)(X,null,(0,i.tZ)(p.Z.EditAlt,{iconColor:W.colors.grayscale.base}),(0,i.tZ)("span",{className:"text"},(0,s.t)("Edit time range"))),ie=(0,i.tZ)(y.Z,{placement:"right",trigger:"click",content:ne,title:le,defaultVisible:k,visible:k,onVisibleChange:ae,overlayStyle:{width:"600px"},getPopupContainer:e=>x?e.parentNode:document.body,destroyTooltipOnHide:!0},(0,i.tZ)(v.u,{placement:"top",title:q,getPopupContainer:e=>e.parentElement},(0,i.tZ)(P,{label:$,isActive:k,isPlaceholder:$===r.vM,ref:Q}))),oe=(0,i.tZ)(n.Fragment,null,(0,i.tZ)(v.u,{placement:"top",title:q,getPopupContainer:e=>e.parentElement},(0,i.tZ)(P,{onClick:ae,label:$,isActive:k,isPlaceholder:$===r.vM,ref:Q})),(0,i.tZ)(d.default,{title:le,show:k,onHide:ae,width:"600px",hideFooter:!0,zIndex:1030},ne));return(0,i.tZ)(n.Fragment,null,(0,i.tZ)(c.Z,e),"Modal"===E?oe:ie)}},101090:(e,t,a)=>{a.d(t,{ZP:()=>n.Z,z1:()=>l.z1});var n=a(374092),l=a(61230)},831209:(e,t,a)=>{a.d(t,{MZ:()=>l,gT:()=>n,po:()=>i});const n="previous calendar week",l="previous calendar month",i="previous calendar year"},269296:(e,t,a)=>{a.d(t,{Ct:()=>v,UD:()=>c,X0:()=>p,z1:()=>h});var n=a(115926),l=a.n(n),i=a(5364),o=a(431069),r=a(998286),s=a(828216),u=a(61230);const c=" : ",d=(e,t)=>e.replace("T00:00:00","")||(t?"-∞":"∞"),m=(e,t="col")=>{const a=e.split(c);return 1===a.length?e:`${d(a[0],!0)} ≤ ${t} < ${d(a[1])}`},p=e=>u.MI.has(e)?"Common":u.gn.has(e)?"Calendar":e===i.vM?"No filter":(0,u.c_)(e).matchedFlag?"Custom":"Advanced",h=async(e,t="col")=>{const a=`/api/v1/time_range/?q=${l().encode_uri(e)}`;try{var n,i,s,u;const e=await o.Z.get({endpoint:a}),l=(d=(null==e||null==(n=e.json)||null==(i=n.result)?void 0:i.since)||"",p=(null==e||null==(s=e.json)||null==(u=s.result)?void 0:u.until)||"",`${d}${c}${p}`);return{value:m(l,t)}}catch(e){const t=await(0,r.O$)(e);return{error:t.message||t.error||e.statusText}}var d,p};function v(){var e;return null!=(e=(0,s.v9)((e=>{var t,a;return null==e||null==(t=e.common)||null==(a=t.conf)?void 0:a.DEFAULT_TIME_FILTER})))?e:i.vM}},61230:(e,t,a)=>{a.d(t,{_S:()=>d,LY:()=>y,gn:()=>m,Sm:()=>u,bk:()=>f,MI:()=>c,un:()=>s,ZU:()=>E,V7:()=>w,KZ:()=>b,UD:()=>i.UD,kj:()=>h,_d:()=>g,Ae:()=>v,hj:()=>Z,c_:()=>I,jK:()=>U,DL:()=>L,z1:()=>i.z1,X0:()=>i.X0,Ct:()=>i.Ct});var n=a(730381),l=a.n(n),i=a(269296),o=a(61988),r=a(831209);const s=[{value:"Common",label:(0,o.t)("Last")},{value:"Calendar",label:(0,o.t)("Previous")},{value:"Custom",label:(0,o.t)("Custom")},{value:"Advanced",label:(0,o.t)("Advanced")},{value:"No filter",label:(0,o.t)("No filter")}],u=[{value:"Last day",label:(0,o.t)("Last day")},{value:"Last week",label:(0,o.t)("Last week")},{value:"Last month",label:(0,o.t)("Last month")},{value:"Last quarter",label:(0,o.t)("Last quarter")},{value:"Last year",label:(0,o.t)("Last year")}],c=new Set(u.map((({value:e})=>e))),d=[{value:r.gT,label:(0,o.t)("previous calendar week")},{value:r.MZ,label:(0,o.t)("previous calendar month")},{value:r.po,label:(0,o.t)("previous calendar year")}],m=new Set(d.map((({value:e})=>e))),p=[{value:"second",label:e=>(0,o.t)("Seconds %s",e)},{value:"minute",label:e=>(0,o.t)("Minutes %s",e)},{value:"hour",label:e=>(0,o.t)("Hours %s",e)},{value:"day",label:e=>(0,o.t)("Days %s",e)},{value:"week",label:e=>(0,o.t)("Weeks %s",e)},{value:"month",label:e=>(0,o.t)("Months %s",e)},{value:"quarter",label:e=>(0,o.t)("Quarters %s",e)},{value:"year",label:e=>(0,o.t)("Years %s",e)}],h=p.map((e=>({value:e.value,label:e.label((0,o.t)("Before"))}))),v=p.map((e=>({value:e.value,label:e.label((0,o.t)("After"))}))),g=[{value:"specific",label:(0,o.t)("Specific Date/Time")},{value:"relative",label:(0,o.t)("Relative Date/Time")},{value:"now",label:(0,o.t)("Now")},{value:"today",label:(0,o.t)("Midnight")}],Z=g.slice(),f=new Set(["Last day","Last week","Last month","Last quarter","Last year"]),y=new Set([r.gT,r.MZ,r.po]),b="YYYY-MM-DD[T]HH:mm:ss",C=l()().utc().startOf("day").subtract(7,"days").format(b),w=l()().utc().startOf("day").format(b),E={en:"en_US",fr:"fr_FR",es:"es_ES",it:"it_IT",zh:"zh_CN",ja:"ja_JP",de:"de_DE",pt:"pt_PT",pt_BR:"pt_BR",ru:"ru_RU",ko:"ko_KR",sk:"sk_SK",sl:"sl_SI",nl:"nl_NL"};var D;!function(e){e.CommonFrame="common-frame",e.ModalOverlay="modal-overlay",e.PopoverOverlay="time-range-trigger",e.NoFilter="no-filter",e.CancelButton="cancel-button",e.ApplyButton="date-filter-control__apply-button"}(D||(D={}));const x=String.raw`\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:(?:[+-]\d\d:\d\d)|Z)?`,M=String.raw`(?:TODAY|NOW)`,T=String.raw`[+-]?[1-9][0-9]*`,$=String.raw`YEAR|QUARTER|MONTH|WEEK|DAY|HOUR|MINUTE|SECOND`,S=RegExp(String.raw`^DATEADD\(DATETIME\("(${x}|${M})"\),\s(${T}),\s(${$})\)$`,"i"),k=RegExp(String.raw`^${x}$|^${M}$`,"i"),N=["now","today"],A={sinceDatetime:C,sinceMode:"relative",sinceGrain:"day",sinceGrainValue:-7,untilDatetime:w,untilMode:"specific",untilGrain:"day",untilGrainValue:7,anchorMode:"now",anchorValue:"now"},V=["specific","today","now"],L=e=>"now"===e?l()().utc().startOf("second"):"today"===e?l()().utc().startOf("day"):l()(e),R=e=>L(e).format(b),I=e=>{const t=e.split(i.UD);if(2===t.length){const[e,a]=t;if(k.test(e)&&k.test(a)){const t=N.includes(e)?e:"specific",n=N.includes(a)?a:"specific";return{customRange:{...A,sinceDatetime:e,untilDatetime:a,sinceMode:t,untilMode:n},matchedFlag:!0}}const n=e.match(S);if(n&&k.test(a)&&e.includes(a)){const[e,t,l]=n.slice(1),i=N.includes(a)?a:"specific";return{customRange:{...A,sinceGrain:l,sinceGrainValue:parseInt(t,10),sinceDatetime:e,untilDatetime:e,sinceMode:"relative",untilMode:i},matchedFlag:!0}}const l=a.match(S);if(k.test(e)&&l&&a.includes(e)){const[t,a,n]=[...l.slice(1)],i=N.includes(e)?e:"specific";return{customRange:{...A,untilGrain:n,untilGrainValue:parseInt(a,10),sinceDatetime:t,untilDatetime:t,untilMode:"relative",sinceMode:i},matchedFlag:!0}}if(n&&l){const[e,t,a]=[...n.slice(1)],[i,o,r]=[...l.slice(1)];if(e===i)return{customRange:{...A,sinceGrain:a,sinceGrainValue:parseInt(t,10),sinceDatetime:e,untilGrain:r,untilGrainValue:parseInt(o,10),untilDatetime:i,anchorValue:e,sinceMode:"relative",untilMode:"relative",anchorMode:"now"===e?"now":"specific"},matchedFlag:!0}}}return{customRange:A,matchedFlag:!1}},U=e=>{const{sinceDatetime:t,sinceMode:a,sinceGrain:n,sinceGrainValue:l,untilDatetime:i,untilMode:o,untilGrain:r,untilGrainValue:s,anchorValue:u}={...e};if(V.includes(a)&&V.includes(o))return`${"specific"===a?R(t):a} : ${"specific"===o?R(i):o}`;if(V.includes(a)&&"relative"===o){const e="specific"===a?R(t):a;return`${e} : DATEADD(DATETIME("${e}"), ${s}, ${r})`}if("relative"===a&&V.includes(o)){const e="specific"===o?R(i):o;return`DATEADD(DATETIME("${e}"), ${-Math.abs(l)}, ${n}) : ${e}`}return`DATEADD(DATETIME("${u}"), ${-Math.abs(l)}, ${n}) : DATEADD(DATETIME("${u}"), ${s}, ${r})`}}}]);
//# sourceMappingURL=1d67db10abd2bea3b74c.chunk.js.map