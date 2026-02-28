"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7903],{482342:(t,e,i)=>{i.d(e,{Z:()=>p});var l=i(667294),o=i(211965),n=i(751995),r=i(61988),a=i(409882),s=i(358593),u=i(49238),c=i(313322);const d=o.iv`
  &.anticon {
    font-size: unset;
    .anticon {
      line-height: unset;
      vertical-align: unset;
    }
  }
`,p=({name:t,label:e,description:i,validationErrors:p=[],renderTrigger:v=!1,rightNode:h,leftNode:g,onClick:Z,hovered:m=!1,tooltipOnClick:f=(()=>{}),warning:b,danger:w})=>{const{gridUnit:C,colors:x}=(0,n.Fg)(),F=(0,l.useRef)(!1),k=(0,l.useMemo)((()=>(p.length||(F.current=!0),F.current?p.length?x.error.base:"unset":x.alert.base)),[x.error.base,x.alert.base,p.length]);return e?(0,o.tZ)("div",{className:"ControlHeader"},(0,o.tZ)("div",{className:"pull-left"},(0,o.tZ)(u.lX,{css:t=>o.iv`
            margin-bottom: ${.5*t.gridUnit}px;
            position: relative;
          `},g&&(0,o.tZ)("span",null,g),(0,o.tZ)("span",{role:"button",tabIndex:0,onClick:Z,style:{cursor:Z?"pointer":""}},e)," ",b&&(0,o.tZ)("span",null,(0,o.tZ)(s.u,{id:"error-tooltip",placement:"top",title:b},(0,o.tZ)(c.Z.AlertSolid,{iconColor:x.alert.base,iconSize:"s"}))," "),w&&(0,o.tZ)("span",null,(0,o.tZ)(s.u,{id:"error-tooltip",placement:"top",title:w},(0,o.tZ)(c.Z.ErrorSolid,{iconColor:x.error.base,iconSize:"s"}))," "),(null==p?void 0:p.length)>0&&(0,o.tZ)("span",null,(0,o.tZ)(s.u,{id:"error-tooltip",placement:"top",title:null==p?void 0:p.join(" ")},(0,o.tZ)(c.Z.ExclamationCircleOutlined,{css:o.iv`
                    ${d};
                    color: ${k};
                  `}))," "),m?(0,o.tZ)("span",{css:()=>o.iv`
          position: absolute;
          top: 50%;
          right: 0;
          padding-left: ${C}px;
          transform: translate(100%, -50%);
          white-space: nowrap;
        `},i&&(0,o.tZ)("span",null,(0,o.tZ)(s.u,{id:"description-tooltip",title:i,placement:"top"},(0,o.tZ)(c.Z.InfoCircleOutlined,{css:d,onClick:f}))," "),v&&(0,o.tZ)("span",null,(0,o.tZ)(a.V,{label:(0,r.t)("bolt"),tooltip:(0,r.t)("Changing this control takes effect instantly"),placement:"top",icon:"bolt"})," ")):null)),h&&(0,o.tZ)("div",{className:"pull-right"},h),(0,o.tZ)("div",{className:"clearfix"})):null}},89483:(t,e,i)=>{i.r(e),i.d(e,{default:()=>d});var l=i(751995),o=i(5364),n=i(667294),r=i(101090),a=i(174448),s=i(211965);const u=(0,l.iK)(a.un)`
  display: flex;
  align-items: center;
  overflow-x: auto;

  & .ant-tag {
    margin-right: 0;
  }
`,c=l.iK.div`
  display: flex;
  height: 100%;
  max-width: 100%;
  width: 100%;
  & > div,
  & > div:hover {
    ${({validateStatus:t,theme:e})=>{var i;return t&&`border-color: ${null==(i=e.colors[t])?void 0:i.base}`}}
  }
`;function d(t){var e;const{setDataMask:i,setHoveredFilter:l,unsetHoveredFilter:a,setFocusedFilter:d,unsetFocusedFilter:p,setFilterActive:v,width:h,height:g,filterState:Z,inputRef:m,isOverflowingFilterBar:f=!1}=t,b=(0,n.useCallback)((t=>{const e=t&&t!==o.vM;i({extraFormData:e?{time_range:t}:{},filterState:{value:e?t:void 0}})}),[i]);return(0,n.useEffect)((()=>{b(Z.value)}),[Z.value]),null!=(e=t.formData)&&e.inView?(0,s.tZ)(u,{width:h,height:g},(0,s.tZ)(c,{ref:m,validateStatus:Z.validateStatus,onFocus:d,onBlur:p,onMouseEnter:l,onMouseLeave:a},(0,s.tZ)(r.ZP,{value:Z.value||o.vM,name:"time_range",onChange:b,onOpenPopover:()=>v(!0),onClosePopover:()=>{v(!1),a(),p()},isOverflowingFilterBar:f}))):null}},174448:(t,e,i)=>{i.d(e,{Am:()=>s,h2:()=>n,jp:()=>a,un:()=>r});var l=i(751995),o=i(804591);const n=0,r=l.iK.div`
  min-height: ${({height:t})=>t}px;
  width: ${({width:t})=>t===n?"100%":`${t}px`};
`,a=(0,l.iK)(o.Z)`
  &.ant-row.ant-form-item {
    margin: 0;
  }
`,s=l.iK.div`
  color: ${({theme:t,status:e="error"})=>{var i;return null==(i=t.colors[e])?void 0:i.base}};
`}}]);
//# sourceMappingURL=4339a7a290d7c2780525.chunk.js.map