"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[2475],{2475:(e,t,i)=>{i.r(t),i.d(t,{default:()=>Z});var a=i(667294),l=i(804065),r=i(751995),n=i(61988),s=i(263475),u=i(211965);const o=(0,r.iK)("div")`
  display: flex;
  align-items: center;
  text-align: center;
  flex-wrap: wrap;
  gap: 20px;
  //margin-left: 10%;
  justify-content: center;
`,c=(0,r.iK)("div")`
  display: flex;
  align-items: center;
  text-align: center;
  max-width: fit-content;
  width: 100%;
`,d=(0,r.iK)("div")`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #4db9d6;
  margin-right: 10px;
`,h=(0,r.iK)("div")``,f=({isVertical:e=!1,title:t})=>(0,u.tZ)(c,null,(0,u.tZ)("div",{className:e?"line":"",style:e?{transform:"rotate(90deg) translateX(15px)"}:{}},(0,u.tZ)("svg",{width:e?"45":"30",height:e?"19":"15",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},(0,u.tZ)("line",{x1:"0",y1:"10",x2:"20",y2:"10",stroke:"gray",strokeWidth:"2",strokeDasharray:"2,2"}))),(0,u.tZ)(h,null,t)),p=(0,a.forwardRef)((({data:{size:e,xAxisValue:t,yAxisValue:i}},a)=>(0,u.tZ)(o,{ref:a},e&&(0,u.tZ)(c,null,(0,u.tZ)(d,null),(0,u.tZ)(h,null," ",e," ")),i&&(0,u.tZ)(f,{title:`${i}`}),t&&(0,u.tZ)(f,{isVertical:!0,title:`${t}`}))));var v=i(196435),x=i(281315);const g=(0,r.iK)("div")`
  display: flex;
  align-items: center;

  & > div:nth-child(2) {
    max-width: 100px;
    min-width: 70px;
    width: 100%;
  }

  &:first-child {
    margin-right: 20px;
  }
`,b=(0,r.iK)("div")`
  flex-shrink: 0;
  font-weight: 700;
  margin-right: 10px;
`,w=({title:e,options:t,value:i,onSelect:a})=>(0,u.tZ)(g,null,(0,u.tZ)(b,null,(0,n.t)(`${e}`),":"),(0,u.tZ)(x.Z,{options:t,onSelect:e=>a(Number(e)),value:i,allowNewOptions:!0})),m=(0,r.iK)("div")`
  display: flex;
  justify-content: center;
`;function Z(e){const{height:t,width:i,echartOptions:r,refs:o,legendData:c,headersData:d,formData:h}=e,f=(0,a.useRef)(null),[x,g]=(0,a.useState)(0),[b,Z]=(0,a.useState)(+h.maxBubbleSize),[y,k]=(0,a.useState)(+h.rowLimit);(0,a.useEffect)((()=>{f.current&&g(2*f.current.clientHeight)}),[f.current]);const{showSwotHeaders:S,textTooltipForHeader1:E,textTooltipForHeader3:H,textTooltipForHeader2:M,textTooltipForHeader4:A,showDataZoomX:K,showDataZoomY:O}=d,R=(0,a.useMemo)((()=>{const e=function(e,t){const[i,a]=(0,l.extent)(e,(e=>e.data[0][2])),r=a-i;return e.slice(0,y).map((e=>({...e,symbolSize:((e.data[0][2]-i)/r*(2*t)||0)+v.l})))}(r.series,b),t=e.map((e=>null==e?void 0:e.data[0][0])),i=e.map((e=>null==e?void 0:e.data[0][1])),a=Math.min(...t),n=Math.max(...t),s=Math.min(...i),u=Math.max(...i),{axisPadding:o}=h,c=Math.abs(u-s),d=Math.abs(n-a),f=c*(Number(o)/100),p=d*(2*Number(o)/100);return{...r,series:e,xAxis:{...r.xAxis,min:a-p,max:n+p},yAxis:{...r.yAxis,min:s-f,max:u+f}}}),[b,y,r]),T={...r,series:r.series.slice(0,h.rowLimit)},z=window.location.pathname.includes("dashboard"),D=z?t-x-42:t-x,j=O?i-30:i;return(0,u.tZ)("div",null,z&&(0,u.tZ)(m,null,(0,u.tZ)(w,{title:(0,n.t)("Max bubble size"),options:[{value:5,label:"5"},{value:10,label:"10"},{value:15,label:"15"},{value:25,label:"25"},{value:50,label:"50"},{value:75,label:"75"},{value:100,label:"100"}],onSelect:e=>{Z(e)},value:b}),(0,u.tZ)(w,{title:(0,n.t)("Total bubble limit"),options:[{value:5,label:"5"},{value:10,label:"10"},{value:25,label:"25"},{value:50,label:"50"},{value:100,label:"100"},{value:250,label:"250"},{value:500,label:"500"}],onSelect:e=>{k(e)},value:y})),(0,u.tZ)("div",{style:{position:"relative"}},(0,u.tZ)(s.Z,{height:D,width:j,echartOptions:z?R:T,refs:o})),c.showLegend&&(0,u.tZ)(p,{ref:f,data:c}))}},263475:(e,t,i)=>{i.d(t,{Z:()=>o});var a=i(667294),l=i(751995),r=i(731431),n=i(211965);const s=l.iK.div`
  height: ${({height:e})=>e};
  width: ${({width:e})=>e};
`;function u({width:e,height:t,echartOptions:i,eventHandlers:l,zrEventHandlers:u,selectedValues:o={},refs:c},d){const h=(0,a.useRef)(null);c&&(c.divRef=h);const f=(0,a.useRef)(),p=(0,a.useMemo)((()=>Object.keys(o)||[]),[o]),v=(0,a.useRef)([]);(0,a.useImperativeHandle)(d,(()=>({getEchartInstance:()=>f.current}))),(0,a.useEffect)((()=>{h.current&&(f.current||(f.current=(0,r.S1)(h.current)),Object.entries(l||{}).forEach((([e,t])=>{var i,a;null==(i=f.current)||i.off(e),null==(a=f.current)||a.on(e,t)})),Object.entries(u||{}).forEach((([e,t])=>{var i,a;null==(i=f.current)||i.getZr().off(e),null==(a=f.current)||a.getZr().on(e,t)})),f.current.setOption(i,!0))}),[i,l,u]),(0,a.useEffect)((()=>{f.current&&(f.current.dispatchAction({type:"downplay",dataIndex:v.current.filter((e=>!p.includes(e)))}),p.length&&f.current.dispatchAction({type:"highlight",dataIndex:p}),v.current=p)}),[p]);const x=(0,a.useCallback)((({width:e,height:t})=>{f.current&&f.current.resize({width:e,height:t})}),[]);return(0,a.useEffect)((()=>(x({width:e,height:t}),()=>{var e;return null==(e=f.current)?void 0:e.dispose()})),[]),(0,a.useLayoutEffect)((()=>{x({width:e,height:t})}),[e,t,x]),(0,n.tZ)(s,{ref:h,height:t,width:e})}const o=(0,a.forwardRef)(u)}}]);
//# sourceMappingURL=8c9cc023a0897ecb1fd4.chunk.js.map