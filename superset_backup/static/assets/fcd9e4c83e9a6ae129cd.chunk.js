"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[6322],{542878:(e,t,a)=>{a.d(t,{Z:()=>b});var n=a(573126),l=a(667294),o=a(45697),r=a.n(o),i=a(9875),s=a(61988),d=a(468135),c=a(835932),u=a(810689),p=a(601304),h=a(482342),m=a(211965);const v={name:r().string,onChange:r().func,initialValue:r().string,height:r().number,minLines:r().number,maxLines:r().number,offerEditInModal:r().bool,language:r().oneOf([null,"json","html","sql","markdown","javascript"]),aboveEditorSection:r().node,readOnly:r().bool,resize:r().oneOf([null,"block","both","horizontal","inline","none","vertical"]),textAreaStyles:r().object};class g extends l.Component{onControlChange(e){const{value:t}=e.target;this.props.onChange(t)}onAreaEditorChange(e){this.props.onChange(e)}renderEditor(e=!1){const t=e?40:this.props.minLines||12;if(this.props.language){const a={border:`1px solid ${this.props.theme.colors.grayscale.light1}`,minHeight:`${t}em`,width:"auto",...this.props.textAreaStyles};return this.props.resize&&(a.resize=this.props.resize),this.props.readOnly&&(a.backgroundColor="#f2f2f2"),(0,m.tZ)(u.YH,(0,n.Z)({mode:this.props.language,style:a,minLines:t,maxLines:e?1e3:this.props.maxLines,editorProps:{$blockScrolling:!0},defaultValue:this.props.initialValue,readOnly:this.props.readOnly,key:this.props.name},this.props,{onChange:this.onAreaEditorChange.bind(this)}))}return(0,m.tZ)(i.Kx,{placeholder:(0,s.t)("textarea"),onChange:this.onControlChange.bind(this),defaultValue:this.props.initialValue,disabled:this.props.readOnly,style:{height:this.props.height}})}renderModalBody(){return(0,m.tZ)(l.Fragment,null,(0,m.tZ)("div",null,this.props.aboveEditorSection),this.renderEditor(!0))}render(){const e=(0,m.tZ)(h.Z,this.props);return(0,m.tZ)("div",null,e,this.renderEditor(),this.props.offerEditInModal&&(0,m.tZ)(p.Z,{modalTitle:e,triggerNode:(0,m.tZ)(c.Z,{buttonSize:"small",className:"m-t-5"},(0,s.t)("Edit")," ",(0,m.tZ)("strong",null,this.props.language)," ",(0,s.t)("in modal")),modalBody:this.renderModalBody(!0),responsive:!0}))}}g.propTypes=v,g.defaultProps={onChange:()=>{},initialValue:"",height:250,minLines:3,maxLines:10,offerEditInModal:!1,readOnly:!1,resize:null,textAreaStyles:{}};const b=(0,d.b)(g)},109433:(e,t,a)=>{a.d(t,{Bj:()=>c});var n=a(573126),l=(a(667294),a(120271)),o=a(61988),r=a(751995),i=a(361247),s=a(211965);const d={everyText:(0,o.t)("every"),emptyMonths:(0,o.t)("every month"),emptyMonthDays:(0,o.t)("every day of the month"),emptyMonthDaysShort:(0,o.t)("day of the month"),emptyWeekDays:(0,o.t)("every day of the week"),emptyWeekDaysShort:(0,o.t)("day of the week"),emptyHours:(0,o.t)("every hour"),emptyMinutes:(0,o.t)("every minute"),emptyMinutesForHourPeriod:(0,o.t)("every"),yearOption:(0,o.t)("year"),monthOption:(0,o.t)("month"),weekOption:(0,o.t)("week"),dayOption:(0,o.t)("day"),hourOption:(0,o.t)("hour"),minuteOption:(0,o.t)("minute"),rebootOption:(0,o.t)("reboot"),prefixPeriod:(0,o.t)("Every"),prefixMonths:(0,o.t)("in"),prefixMonthDays:(0,o.t)("on"),prefixWeekDays:(0,o.t)("on"),prefixWeekDaysForMonthAndYearPeriod:(0,o.t)("or"),prefixHours:(0,o.t)("at"),prefixMinutes:(0,o.t)(":"),prefixMinutesForHourPeriod:(0,o.t)("at"),suffixMinutesForHourPeriod:(0,o.t)("minute(s)"),errorInvalidCron:(0,o.t)("Invalid cron expression"),clearButtonText:(0,o.t)("Clear"),weekDays:[(0,o.t)("Sunday"),(0,o.t)("Monday"),(0,o.t)("Tuesday"),(0,o.t)("Wednesday"),(0,o.t)("Thursday"),(0,o.t)("Friday"),(0,o.t)("Saturday")],months:[(0,o.t)("January"),(0,o.t)("February"),(0,o.t)("March"),(0,o.t)("April"),(0,o.t)("May"),(0,o.t)("June"),(0,o.t)("July"),(0,o.t)("August"),(0,o.t)("September"),(0,o.t)("October"),(0,o.t)("November"),(0,o.t)("December")],altWeekDays:[(0,o.t)("SUN"),(0,o.t)("MON"),(0,o.t)("TUE"),(0,o.t)("WED"),(0,o.t)("THU"),(0,o.t)("FRI"),(0,o.t)("SAT")],altMonths:[(0,o.t)("JAN"),(0,o.t)("FEB"),(0,o.t)("MAR"),(0,o.t)("APR"),(0,o.t)("MAY"),(0,o.t)("JUN"),(0,o.t)("JUL"),(0,o.t)("AUG"),(0,o.t)("SEP"),(0,o.t)("OCT"),(0,o.t)("NOV"),(0,o.t)("DEC")]},c=(0,r.iK)((e=>(0,s.tZ)(l.ZP,{getPopupContainer:e=>e.parentElement},(0,s.tZ)(i.Z,(0,n.Z)({locale:d},e)))))`
  ${({theme:e})=>`\n\n    /* Boilerplate styling for ReactCronPicker imported explicitly in GlobalStyles.tsx */\n\n    /* When year period is selected */\n\n    :has(.react-js-cron-months) {\n      display: grid !important;\n      grid-template-columns: repeat(2, 50%);\n      column-gap: ${e.gridUnit}px;\n      row-gap: ${2*e.gridUnit}px;\n      div:has(.react-js-cron-hours) {\n        grid-column: span 2;\n        display: flex;\n        justify-content: space-between;\n        .react-js-cron-field {\n          width: 50%;\n        }\n      }\n    }\n\n    /* When month period is selected */\n\n    :not(:has(.react-js-cron-months)) {\n      display: grid;\n      grid-template-columns: repeat(2, 50%);\n      column-gap: ${e.gridUnit}px;\n      row-gap: ${2*e.gridUnit}px;\n      .react-js-cron-period {\n        grid-column: span 2;\n      }\n      div:has(.react-js-cron-hours) {\n        grid-column: span 2;\n        display: flex;\n        justify-content: space-between;\n        .react-js-cron-field {\n          width: 50%;\n        }\n      }\n    }\n\n    /* When week period is selected */\n\n    :not(:has(.react-js-cron-month-days)) {\n      .react-js-cron-week-days {\n        grid-column: span 2;\n      }\n    }\n\n    /* For proper alignment of inputs and span elements */\n\n    :not(div:has(.react-js-cron-hours)) {\n      display: flex;\n      flex-wrap: nowrap;\n    }\n\n    div:has(.react-js-cron-hours) {\n      width: 100%;\n    }\n\n    .react-js-cron-minutes > span {\n      padding-left: ${e.gridUnit}px;\n    }\n\n    /* Sizing of select container */\n\n    .react-js-cron-select.ant-select {\n      width: 100%;\n      .ant-select-selector {\n        flex-wrap: nowrap;\n      }\n    }\n\n    .react-js-cron-field {\n      width: 100%;\n      margin-bottom: 0px;\n      > span {\n        margin-left: 0px;\n      }\n    }\n\n    .react-js-cron-custom-select .ant-select-selection-placeholder {\n      flex: auto;\n      border-radius: ${e.gridUnit}px;\n    }\n\n    .react-js-cron-custom-select .ant-select-selection-overflow-item {\n      align-self: center;\n    }\n\n    .react-js-cron-select > div:first-of-type,\n    .react-js-cron-custom-select {\n      border-radius: ${e.gridUnit}px;\n    }\n  `}
`},217198:(e,t,a)=>{a.d(t,{Z:()=>p});var n=a(751995),l=a(61988),o=a(667294),r=a(9875),i=a(774069),s=a(49238),d=a(211965);const c=n.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,u=n.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function p({description:e,onConfirm:t,onHide:a,open:n,title:p}){const[h,m]=(0,o.useState)(!0),[v,g]=(0,o.useState)(""),b=()=>{g(""),t()};return(0,d.tZ)(i.default,{disablePrimaryButton:h,onHide:()=>{g(""),a()},onHandledPrimaryAction:b,primaryButtonName:(0,l.t)("delete"),primaryButtonType:"danger",show:n,title:p},(0,d.tZ)(u,null,e),(0,d.tZ)(c,null,(0,d.tZ)(s.lX,{htmlFor:"delete"},(0,l.t)('Type "%s" to confirm',(0,l.t)("DELETE"))),(0,d.tZ)(r.II,{type:"text",id:"delete",autoComplete:"off",value:v,onChange:e=>{var t;const a=null!=(t=e.target.value)?t:"";m(a.toUpperCase()!==(0,l.t)("DELETE")),g(a)},onPressEnter:()=>{h||b()}})))}},601304:(e,t,a)=>{a.d(t,{Z:()=>i});var n=a(667294),l=a(774069),o=a(835932),r=a(211965);const i=n.forwardRef(((e,t)=>{const[a,i]=(0,n.useState)(!1),{beforeOpen:s=(()=>{}),onExit:d=(()=>{}),isButton:c=!1,resizable:u=!1,draggable:p=!1,className:h="",tooltip:m,modalFooter:v,triggerNode:g,destroyOnClose:b=!0,modalBody:f,draggableConfig:T={},resizableConfig:E={},modalTitle:Z,responsive:_,width:y,maxWidth:N}=e,x=()=>{i(!1),null==d||d()},C=e=>{e.preventDefault(),null==s||s(),i(!0)};return t&&(t.current={close:x,open:C}),(0,r.tZ)(n.Fragment,null,c&&(0,r.tZ)(o.Z,{className:"modal-trigger",tooltip:m,onClick:C},g),!c&&(0,r.tZ)("span",{onClick:C,role:"button"},g),(0,r.tZ)(l.default,{className:h,show:a,onHide:x,title:Z,footer:v,hideFooter:!v,width:y,maxWidth:N,responsive:_,resizable:u,resizableConfig:E,draggable:p,draggableConfig:T,destroyOnClose:b},f))}))},112441:(e,t,a)=>{a.d(t,{r:()=>i}),a(667294);var n=a(751995),l=a(840987),o=a(211965);const r=(0,n.iK)(l.Z)`
  .ant-switch-checked {
    background-color: ${({theme:e})=>e.colors.primary.base};
  }
`,i=e=>(0,o.tZ)(r,e)},898978:(e,t,a)=>{a.d(t,{Z:()=>_});var n=a(211965),l=a(667294),o=a(480008),r=a.n(o),i=a(61988),s=a(104715);const d="GMT Standard Time",c="400px",u={"-300-240":["Eastern Standard Time","Eastern Daylight Time"],"-360-300":["Central Standard Time","Central Daylight Time"],"-420-360":["Mountain Standard Time","Mountain Daylight Time"],"-420-420":["Mountain Standard Time - Phoenix","Mountain Standard Time - Phoenix"],"-480-420":["Pacific Standard Time","Pacific Daylight Time"],"-540-480":["Alaska Standard Time","Alaska Daylight Time"],"-600-600":["Hawaii Standard Time","Hawaii Daylight Time"],60120:["Central European Time","Central European Daylight Time"],"00":[d,d],"060":["GMT Standard Time - London","British Summer Time"]},p=r()(),h=r()([2021,1]),m=r()([2021,7]),v=e=>h.tz(e).utcOffset().toString()+m.tz(e).utcOffset().toString(),g=e=>{var t,a;const n=v(e);return(p.tz(e).isDST()?null==(t=u[n])?void 0:t[1]:null==(a=u[n])?void 0:a[0])||e},b=r().tz.countries().map((e=>r().tz.zonesForCountry(e,!0))).flat(),f=[];b.forEach((e=>{f.find((t=>v(t.name)===v(e.name)))||f.push(e)}));const T=f.map((e=>({label:`GMT ${r().tz(p,e.name).format("Z")} (${g(e.name)})`,value:e.name,offsets:v(e.name),timezoneName:e.name}))),E=(e,t)=>r().tz(p,e.timezoneName).utcOffset()-r().tz(p,t.timezoneName).utcOffset();T.sort(E);const Z=e=>{var t;return(null==(t=T.find((t=>t.offsets===v(e))))?void 0:t.value)||"Africa/Abidjan"};function _({onTimezoneChange:e,timezone:t,minWidth:a=c}){const o=(0,l.useMemo)((()=>Z(t||r().tz.guess())),[t]);return(0,l.useEffect)((()=>{t!==o&&e(o)}),[o,e,t]),(0,n.tZ)(s.Ph,{ariaLabel:(0,i.t)("Timezone selector"),css:(0,n.iv)({minWidth:a},"",""),onChange:t=>e(t),value:o,options:T,sortComparator:E})}},482342:(e,t,a)=>{a.d(t,{Z:()=>p});var n=a(667294),l=a(211965),o=a(751995),r=a(61988),i=a(409882),s=a(358593),d=a(49238),c=a(313322);const u=l.iv`
  &.anticon {
    font-size: unset;
    .anticon {
      line-height: unset;
      vertical-align: unset;
    }
  }
`,p=({name:e,label:t,description:a,validationErrors:p=[],renderTrigger:h=!1,rightNode:m,leftNode:v,onClick:g,hovered:b=!1,tooltipOnClick:f=(()=>{}),warning:T,danger:E})=>{const{gridUnit:Z,colors:_}=(0,o.Fg)(),y=(0,n.useRef)(!1),N=(0,n.useMemo)((()=>(p.length||(y.current=!0),y.current?p.length?_.error.base:"unset":_.alert.base)),[_.error.base,_.alert.base,p.length]);return t?(0,l.tZ)("div",{className:"ControlHeader"},(0,l.tZ)("div",{className:"pull-left"},(0,l.tZ)(d.lX,{css:e=>l.iv`
            margin-bottom: ${.5*e.gridUnit}px;
            position: relative;
          `},v&&(0,l.tZ)("span",null,v),(0,l.tZ)("span",{role:"button",tabIndex:0,onClick:g,style:{cursor:g?"pointer":""}},t)," ",T&&(0,l.tZ)("span",null,(0,l.tZ)(s.u,{id:"error-tooltip",placement:"top",title:T},(0,l.tZ)(c.Z.AlertSolid,{iconColor:_.alert.base,iconSize:"s"}))," "),E&&(0,l.tZ)("span",null,(0,l.tZ)(s.u,{id:"error-tooltip",placement:"top",title:E},(0,l.tZ)(c.Z.ErrorSolid,{iconColor:_.error.base,iconSize:"s"}))," "),(null==p?void 0:p.length)>0&&(0,l.tZ)("span",null,(0,l.tZ)(s.u,{id:"error-tooltip",placement:"top",title:null==p?void 0:p.join(" ")},(0,l.tZ)(c.Z.ExclamationCircleOutlined,{css:l.iv`
                    ${u};
                    color: ${N};
                  `}))," "),b?(0,l.tZ)("span",{css:()=>l.iv`
          position: absolute;
          top: 50%;
          right: 0;
          padding-left: ${Z}px;
          transform: translate(100%, -50%);
          white-space: nowrap;
        `},a&&(0,l.tZ)("span",null,(0,l.tZ)(s.u,{id:"description-tooltip",title:a,placement:"top"},(0,l.tZ)(c.Z.InfoCircleOutlined,{css:u,onClick:f}))," "),h&&(0,l.tZ)("span",null,(0,l.tZ)(i.V,{label:(0,r.t)("bolt"),tooltip:(0,r.t)("Changing this control takes effect instantly"),placement:"top",icon:"bolt"})," ")):null)),m&&(0,l.tZ)("div",{className:"pull-right"},m),(0,l.tZ)("div",{className:"clearfix"})):null}},567317:(e,t,a)=>{a.d(t,{j5:()=>K,KL:()=>te,ZP:()=>ne});var n=a(667294),l=a(61988),o=a(211965),r=a(751995),i=a(593185),s=a(431069),d=a(115926),c=a.n(d),u=a(34858),p=a(9875),h=a(112441),m=a(774069),v=a(843700),g=a(898978),b=a(985633),f=a(414114),T=a(104715),E=a(542878),Z=a(418451),_=a(409882),y=a(690335),N=a(828216);function x({timeUnit:e,min:t,name:a,value:l,placeholder:r,onChange:i}){const[s,d]=(0,n.useState)(!1);return(0,o.tZ)("input",{type:"text",min:t,name:a,value:l?`${l}${s?"":` ${e}`}`:"",placeholder:r,onFocus:()=>d(!0),onBlur:()=>d(!1),onChange:i})}var C,R=a(109433);!function(e){e.Picker="picker",e.Input="input"}(C||(C={}));const S=[{label:(0,l.t)("Recurring (every)"),value:C.Picker},{label:(0,l.t)("CRON Schedule"),value:C.Input}],O=({value:e,onChange:t})=>{const a=(0,r.Fg)(),i=(0,n.useRef)(null),[s,d]=(0,n.useState)(C.Picker),c=(0,n.useCallback)((e=>{var a;t(e),null==(a=i.current)||a.setValue(e)}),[i,t]),u=(0,n.useCallback)((e=>{t(e.target.value)}),[t]),h=(0,n.useCallback)((()=>{var e;t((null==(e=i.current)?void 0:e.input.value)||"")}),[t]),[m,v]=(0,n.useState)();return(0,o.tZ)(n.Fragment,null,(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Schedule type"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Schedule type"),placeholder:(0,l.t)("Schedule type"),onChange:e=>{d(e)},value:s,options:S}))),(0,o.tZ)(K,{className:"styled-input"},(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Schedule"),(0,o.tZ)("span",{className:"required"},"*")),s===C.Input&&(0,o.tZ)(p.II,{type:"text",name:"crontab",ref:i,style:m?{borderColor:a.colors.error.base}:{},placeholder:(0,l.t)("CRON expression"),value:e,onBlur:u,onChange:e=>c(e.target.value),onPressEnter:h}),s===C.Picker&&(0,o.tZ)(R.Bj,{clearButton:!1,value:e,setValue:c,displayError:s===C.Picker,onError:v})))};var w=a(313322);const k=r.iK.div`
  margin-bottom: 10px;

  .input-container {
    textarea {
      height: auto;
    }
  }

  .inline-container {
    margin-bottom: 10px;

    > div {
      margin: 0;
    }

    .delete-button {
      margin-left: 10px;
      padding-top: 3px;
    }
  }
`,L=({setting:e=null,index:t,onUpdate:a,onRemove:i})=>{const{method:s,recipients:d,options:c}=e||{},[u,p]=(0,n.useState)(d||""),h=(0,r.Fg)();return e?(d&&u!==d&&p(d),(0,o.tZ)(k,null,(0,o.tZ)("div",{className:"inline-container"},(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Notification Method")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Delivery method"),onChange:n=>{if(p(""),a){const l={...e,method:n,recipients:""};a(t,l)}},placeholder:(0,l.t)("Select Delivery Method"),options:(c||[]).map((e=>({label:e,value:e}))),value:s}),0!==t&&i?(0,o.tZ)("span",{role:"button",tabIndex:0,className:"delete-button",onClick:()=>i(t)},(0,o.tZ)(w.Z.Trash,{iconColor:h.colors.grayscale.base})):null))),void 0!==s?(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("%s recipients",s),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)("textarea",{name:"recipients",value:u,onChange:n=>{const{target:l}=n;if(p(l.value),a){const n={...e,recipients:l.value};a(t,n)}}})),(0,o.tZ)("div",{className:"helper"},(0,l.t)('Recipients are separated by "," or ";"'))):null)):null};var A=a(840695);const I=({title:e,subtitle:t,validateCheckStatus:a,testId:n})=>{const r=(0,o.tZ)(A.Z,null);return(0,o.tZ)("div",{className:"collapse-panel-header"},(0,o.tZ)("div",{className:"collapse-panel-title"},(0,o.tZ)("span",null,(0,l.t)(e)),a?(0,o.tZ)("span",{className:"validation-checkmark"},r):(0,o.tZ)("span",{className:"collapse-panel-asterisk"}," *")),(0,o.tZ)("p",{className:"collapse-panel-subtitle"},t?(0,l.t)(t):void 0))};var $=a(573126),j=a(46445);const U=e=>(0,o.tZ)(j.Z.Panel,(0,$.Z)({css:e=>(e=>o.iv`
  .ant-collapse-header {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 0px ${4*e.gridUnit}px;

    .anticon.anticon-right.ant-collapse-arrow {
      padding: 0;
      top: calc(50% - ${6}px);
    }

    .collapse-panel-title {
      font-size: ${4*e.gridUnit}px;
      font-weight: ${e.typography.weights.bold};
      line-height: 130%;
    }

    .collapse-panel-subtitle {
      color: ${e.colors.grayscale.base};
      font-size: ${e.typography.sizes.s}px;
      font-weight: ${e.typography.weights.normal};
      line-height: 150%;
      margin-bottom: 0;
      padding-top: ${e.gridUnit}px;
    }

    .collapse-panel-asterisk {
      color: var(--semantic-error-base, ${e.colors.warning.dark1});
    }
    .validation-checkmark {
      width: ${4*e.gridUnit}px;
      height: ${4*e.gridUnit}px;
      margin-left: ${e.gridUnit}px;
      color: ${e.colors.success.base};
    }
  }
`)(e)},e)),P=r.iK.ul`
  margin-left: ${({theme:e})=>2*e.gridUnit}px;
  padding-inline-start: ${({theme:e})=>3*e.gridUnit}px;
`,D=["pivot_table_v2","table","paired_ttest"],M=["Email"],z="PNG",q=[{label:(0,l.t)("< (Smaller than)"),value:"<"},{label:(0,l.t)("> (Larger than)"),value:">"},{label:(0,l.t)("<= (Smaller or equal)"),value:"<="},{label:(0,l.t)(">= (Larger or equal)"),value:">="},{label:(0,l.t)("== (Is equal)"),value:"=="},{label:(0,l.t)("!= (Is not equal)"),value:"!="},{label:(0,l.t)("Not null"),value:"not null"}],F=[{label:(0,l.t)("None"),value:0},{label:(0,l.t)("30 days"),value:30},{label:(0,l.t)("60 days"),value:60},{label:(0,l.t)("90 days"),value:90}],G=[{label:(0,l.t)("Dashboard"),value:"dashboard"},{label:(0,l.t)("Chart"),value:"chart"}],W={png:{label:(0,l.t)("Send as PNG"),value:"PNG"},csv:{label:(0,l.t)("Send as CSV"),value:"CSV"},txt:{label:(0,l.t)("Send as text"),value:"TEXT"}},B=o.iv`
  margin-bottom: 0;
`,H=(0,r.iK)(m.default)`
  .ant-modal-body {
    height: 720px;
  }

  .control-label {
    margin-top: ${({theme:e})=>e.gridUnit}px;
  }

  .ant-collapse > .ant-collapse-item {
    border-bottom: none;
  }

  .inline-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    &.wrap {
      flex-wrap: wrap;
    }

    > div {
      flex: 1 1 auto;
    }
  }
`,X=r.iK.div`
  display: flex;
  align-items: center;
  margin-top: 10px;

  .switch-label {
    margin-left: 10px;
  }
`,K=r.iK.div`
  ${({theme:e})=>o.iv`
    flex: 1;
    margin-top: 0px;
    margin-bottom: ${4*e.gridUnit}px;

    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    input[type='number'] {
      -moz-appearance: textfield;
    }

    .helper {
      display: block;
      color: ${e.colors.grayscale.base};
      font-size: ${e.typography.sizes.s}px;
      padding: ${e.gridUnit}px 0;
      text-align: left;
    }

    .required {
      margin-left: ${e.gridUnit/2}px;
      color: ${e.colors.error.base};
    }

    .input-container {
      display: flex;
      align-items: center;

      > div {
        width: 100%;
      }

      label {
        display: flex;
        margin-right: ${2*e.gridUnit}px;
      }

      i {
        margin: 0 ${e.gridUnit}px;
      }
    }

    input,
    textarea {
      flex: 1 1 auto;
    }

    input[disabled] {
      color: ${e.colors.grayscale.base};
    }

    textarea {
      height: 300px;
      resize: none;
    }

    input::placeholder,
    textarea::placeholder {
      color: ${e.colors.grayscale.light1};
    }

    textarea,
    input[type='text'],
    input[type='number'] {
      padding: ${e.gridUnit}px ${2*e.gridUnit}px;
      border-style: none;
      border: 1px solid ${e.colors.grayscale.light2};
      border-radius: ${e.gridUnit}px;

      &[name='description'] {
        flex: 1 1 auto;
      }
    }

    .input-label {
      margin-left: 10px;
    }
  `}
`,V=(0,r.iK)(T.r4)`
  margin-top: ${({theme:e})=>0*e.gridUnit}px;
`,J=(0,r.iK)(_.V)`
  margin-left: ${({theme:e})=>e.gridUnit}px;
`,Q=r.iK.div`
  ${({theme:e})=>o.iv`
    color: ${e.colors.primary.dark1};
    cursor: pointer;

    i {
      margin-right: ${2*e.gridUnit}px;
    }

    &.disabled {
      color: ${e.colors.grayscale.light1};
      cursor: default;
    }
  `}
`,Y=r.iK.div`
  .inline-container .input-container {
    margin-left: 0;
  }
`,ee=e=>o.iv`
  margin-right: ${3*e.gridUnit}px;
`,te={GENERAL_TITLE:(0,l.t)("General information"),ALERT_CONDITION_TITLE:(0,l.t)("Alert condition"),ALERT_CONTENTS_TITLE:(0,l.t)("Alert contents"),REPORT_CONTENTS_TITLE:(0,l.t)("Report contents"),SCHEDULE_TITLE:(0,l.t)("Schedule"),NOTIFICATION_TITLE:(0,l.t)("Notification method"),NAME_ERROR_TEXT:(0,l.t)("name"),OWNERS_ERROR_TEXT:(0,l.t)("owners"),CONTENT_ERROR_TEXT:(0,l.t)("content type"),DATABASE_ERROR_TEXT:(0,l.t)("database"),SQL_ERROR_TEXT:(0,l.t)("sql"),ALERT_CONDITION_ERROR_TEXT:(0,l.t)("alert condition"),CRONTAB_ERROR_TEXT:(0,l.t)("crontab"),WORKING_TIMEOUT_ERROR_TEXT:(0,l.t)("working timeout"),RECIPIENTS_ERROR_TEXT:(0,l.t)("recipients"),ERROR_TOOLTIP_MESSAGE:(0,l.t)("Not all required fields are complete. Please provide the following:")},ae=({status:e="active",onClick:t})=>"hidden"===e?null:(0,o.tZ)(Q,{className:e,onClick:()=>{"disabled"!==e&&t()}},(0,o.tZ)("i",{className:"fa fa-plus"})," ","active"===e?(0,l.t)("Add another notification method"):(0,l.t)("Add delivery method")),ne=(0,f.ZP)((({addDangerToast:e,onAdd:t,onHide:a,show:r,alert:d=null,isReport:m=!1,addSuccessToast:f})=>{var _,C,R,S,w,k,A,$;const j=(0,N.v9)((e=>e.user)),Q=(0,Z.c)(),ne=(null==Q?void 0:Q.ALERT_REPORTS_NOTIFICATION_METHODS)||M,[le,oe]=(0,n.useState)(!0),[re,ie]=(0,n.useState)(),[se,de]=(0,n.useState)(!0),[ce,ue]=(0,n.useState)("dashboard"),[pe,he]=(0,n.useState)(z),[me,ve]=(0,n.useState)(!1),[ge,be]=(0,n.useState)(!1);(0,n.useEffect)((()=>{be("dashboard"===ce||"chart"===ce&&"PNG"===pe)}),[ce,pe]);const[fe,Te]=(0,n.useState)(!1),[Ee,Ze]=(0,n.useState)([]),[_e,ye]=(0,n.useState)([]),[Ne,xe]=(0,n.useState)([]),[Ce,Re]=(0,n.useState)({[y.bx.General]:{hasErrors:!1,name:te.GENERAL_TITLE,errors:[]},[y.bx.Content]:{hasErrors:!1,name:m?te.REPORT_CONTENTS_TITLE:te.ALERT_CONTENTS_TITLE,errors:[]},[y.bx.Alert]:{hasErrors:!1,name:te.ALERT_CONDITION_TITLE,errors:[]},[y.bx.Schedule]:{hasErrors:!1,name:te.SCHEDULE_TITLE,errors:[]},[y.bx.Notification]:{hasErrors:!1,name:te.NOTIFICATION_TITLE,errors:[]}}),[Se,Oe]=(0,n.useState)(""),we=(e,t)=>{Re((a=>({...a,[e]:{hasErrors:t.length>0,name:a[e].name,errors:t}})))},[ke,Le]=(0,n.useState)(""),Ae=m?"report":"alert",Ie=null!==d,$e="chart"===ce&&((0,i.cr)(i.TT.AlertsAttachReports)||m),[je,Ue]=(0,n.useState)("active"),[Pe,De]=(0,n.useState)([]),{ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT:Me,ALERT_REPORTS_DEFAULT_CRON_VALUE:ze,ALERT_REPORTS_DEFAULT_RETENTION:qe}=(0,N.v9)((e=>{var t,a,n,l;const o=null==(t=e.common)?void 0:t.conf;return{ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT:null!=(a=null==o?void 0:o.ALERT_REPORTS_DEFAULT_WORKING_TIMEOUT)?a:3600,ALERT_REPORTS_DEFAULT_CRON_VALUE:null!=(n=null==o?void 0:o.ALERT_REPORTS_DEFAULT_CRON_VALUE)?n:"0 0 * * *",ALERT_REPORTS_DEFAULT_RETENTION:null!=(l=null==o?void 0:o.ALERT_REPORTS_DEFAULT_RETENTION)?l:90}})),Fe={active:!0,creation_method:"alerts_reports",crontab:ze,log_retention:qe,working_timeout:Me,name:"",owners:[],recipients:[],sql:"",validator_config_json:{},validator_type:"",force_screenshot:!1,grace_period:void 0},Ge=(e,t)=>{const a=[...Pe];a[e]=t,Pe[e].method!==t.method?(Pe[e]=t,De(Pe.filter(((t,a)=>a<=e))),Pe.length-1>e&&Ue("active"),void 0!==t.method&&"hidden"!==je&&Ue("active")):De(a)},We=e=>{const t=Pe.slice();t.splice(e,1),De(t),Ue("active")},{state:{loading:Be,resource:He,error:Xe},fetchResource:Ke,createResource:Ve,updateResource:Je,clearError:Qe}=(0,u.LE)("report",(0,l.t)("report"),e),Ye=()=>{Qe(),de(!0),a(),De([]),ie({...Fe}),Ue("active")},et=(0,n.useMemo)((()=>(e="",t,a)=>{const n=c().encode({filter:e,page:t,page_size:a});return s.Z.get({endpoint:`/api/v1/report/related/created_by?q=${n}`}).then((e=>({data:e.json.result.map((e=>({value:e.value,label:e.text}))),totalCount:e.json.count})))}),[]),tt=(0,n.useCallback)((e=>{const t=e||(null==re?void 0:re.database);if(!t||t.label)return null;let a;return Ee.forEach((e=>{e.value!==t.value&&e.value!==t.id||(a=e)})),a}),[null==re?void 0:re.database,Ee]),at=(e,t)=>{ie((a=>({...a,[e]:t})))},nt=(0,n.useMemo)((()=>(e="",t,a)=>{const n=c().encode({filter:e,page:t,page_size:a});return s.Z.get({endpoint:`/api/v1/report/related/database?q=${n}`}).then((e=>{const t=e.json.result.map((e=>({value:e.value,label:e.text})));return Ze(t),{data:t,totalCount:e.json.count}}))}),[]),lt=(null==re?void 0:re.database)&&!re.database.label;(0,n.useEffect)((()=>{lt&&at("database",tt())}),[lt,tt]);const ot=(0,n.useMemo)((()=>(e="",t,a)=>{const n=c().encode_uri({filter:e,page:t,page_size:a});return s.Z.get({endpoint:`/api/v1/report/related/dashboard?q=${n}`}).then((e=>{const t=e.json.result.map((e=>({value:e.value,label:e.text})));return ye(t),{data:t,totalCount:e.json.count}}))}),[]),rt=e=>{const t=e||(null==re?void 0:re.dashboard);if(!t||t.label)return null;let a;return _e.forEach((e=>{e.value!==t.value&&e.value!==t.id||(a=e)})),a},it=(0,n.useCallback)((e=>{const t=e||(null==re?void 0:re.chart);if(!t||t.label)return null;let a;return Ne.forEach((e=>{e.value!==t.value&&e.value!==t.id||(a=e)})),a}),[Ne,null==re?void 0:re.chart]),st=(null==re?void 0:re.chart)&&!(null!=re&&re.chart.label);(0,n.useEffect)((()=>{st&&at("chart",it())}),[it,st]);const dt=(0,n.useMemo)((()=>(e="",t,a)=>{const n=c().encode_uri({filter:e,page:t,page_size:a});return s.Z.get({endpoint:`/api/v1/report/related/chart?q=${n}`}).then((e=>{const t=e.json.result.map((e=>({value:e.value,label:e.text})));return xe(t),{data:t,totalCount:e.json.count}}))}),[]),ct=e=>{const{target:{type:t,value:a,name:n}}=e,l="number"===t?parseInt(a,10)||null:a;at(n,l)},ut=e=>{const{target:t}=e,a=+t.value;at(t.name,0===a?void 0:a?Math.max(a,1):a)},pt=()=>{(()=>{var e,t;const a=[];null!=re&&null!=(e=re.name)&&e.length||a.push(te.NAME_ERROR_TEXT),null!=re&&null!=(t=re.owners)&&t.length||a.push(te.OWNERS_ERROR_TEXT),we(y.bx.General,a)})(),(()=>{const e=[];"dashboard"===ce&&null!=re&&re.dashboard||"chart"===ce&&null!=re&&re.chart||e.push(te.CONTENT_ERROR_TEXT),we(y.bx.Content,e)})(),m||(()=>{var e,t,a;const n=[];null!=re&&re.database||n.push(te.DATABASE_ERROR_TEXT),null!=re&&null!=(e=re.sql)&&e.length||n.push(te.SQL_ERROR_TEXT),(fe||null!=re&&null!=(t=re.validator_config_json)&&t.op)&&(fe||void 0!==(null==re||null==(a=re.validator_config_json)?void 0:a.threshold))||n.push(te.ALERT_CONDITION_ERROR_TEXT),we(y.bx.Alert,n)})(),(()=>{var e;const t=[];null!=re&&null!=(e=re.crontab)&&e.length||t.push(te.CRONTAB_ERROR_TEXT),null!=re&&re.working_timeout||t.push(te.WORKING_TIMEOUT_ERROR_TEXT),we(y.bx.Schedule,t)})(),(()=>{const e=(()=>{if(!Pe.length)return!1;let e=!1;return Pe.forEach((t=>{var a;t.method&&null!=(a=t.recipients)&&a.length&&(e=!0)})),e})()?[]:[te.RECIPIENTS_ERROR_TEXT];we(y.bx.Notification,e)})()};(0,n.useEffect)((()=>{if(Ie&&(null==re||!re.id||(null==d?void 0:d.id)!==re.id||se&&r)){if(null!==(null==d?void 0:d.id)&&!Be&&!Xe){const e=d.id||0;Ke(e)}}else!Ie&&(!re||re.id||se&&r)&&(ie({...Fe,owners:j?[{value:j.userId,label:`${j.firstName} ${j.lastName}`}]:[]}),De([{recipients:"",options:ne,method:"Email"}]),Ue("active"))}),[d]),(0,n.useEffect)((()=>{if(He){const e=(He.recipients||[]).map((e=>{const t="string"==typeof e.recipient_config_json?JSON.parse(e.recipient_config_json):{};return{method:e.type,recipients:t.target||e.recipient_config_json,options:ne}}));De(e),Ue(e.length===ne.length?"hidden":"active"),ue(He.chart?"chart":"dashboard"),he(He.chart&&He.report_format||z);const t="string"==typeof He.validator_config_json?JSON.parse(He.validator_config_json):He.validator_config_json;Te("not null"===He.validator_type),He.chart&&Le(He.chart.viz_type),ve(He.force_screenshot),ie({...He,chart:He.chart?it(He.chart)||{value:He.chart.id,label:He.chart.slice_name}:void 0,dashboard:He.dashboard?rt(He.dashboard)||{value:He.dashboard.id,label:He.dashboard.dashboard_title}:void 0,database:He.database?tt(He.database)||{value:He.database.id,label:He.database.database_name}:void 0,owners:((null==d?void 0:d.owners)||[]).map((e=>({value:e.value||e.id,label:e.label||`${e.first_name} ${e.last_name}`}))),validator_config_json:"not null"===He.validator_type?{op:"not null"}:t})}}),[He]);const ht=re||{};return(0,n.useEffect)((()=>{pt()}),[ht.name,ht.owners,ht.database,ht.sql,ht.validator_config_json,ht.crontab,ht.working_timeout,ht.dashboard,ht.chart,ce,Pe,fe]),(0,n.useEffect)((()=>{(()=>{const e=[y.bx.General,y.bx.Content,m?void 0:y.bx.Alert,y.bx.Schedule,y.bx.Notification].some((e=>e&&Ce[e].hasErrors)),t=e?(e=>{const t=[];return Object.values(e).forEach((e=>{if(e.hasErrors){const a=`${e.name}: `;t.push(a+e.errors.join(", "))}})),(0,o.tZ)("div",null,te.ERROR_TOOLTIP_MESSAGE,(0,o.tZ)(P,null,t.map((e=>(0,o.tZ)("li",{key:e},e)))))})(Ce):"";Oe(t),oe(e)})()}),[Ce]),se&&r&&de(!1),(0,o.tZ)(H,{className:"no-content-padding",responsive:!0,disablePrimaryButton:le,primaryTooltipMessage:Se,onHandledPrimaryAction:()=>{var e,a,n;const o=[];Pe.forEach((e=>{e.method&&e.recipients.length&&o.push({recipient_config_json:{target:e.recipients},type:e.method})}));const r="chart"===ce&&!m,i={...re,type:m?"Report":"Alert",force_screenshot:r||me,validator_type:fe?"not null":"operator",validator_config_json:fe?{}:null==re?void 0:re.validator_config_json,chart:"chart"===ce?null==re||null==(e=re.chart)?void 0:e.value:null,dashboard:"dashboard"===ce?null==re||null==(a=re.dashboard)?void 0:a.value:null,custom_width:ge?null==re?void 0:re.custom_width:void 0,database:null==re||null==(n=re.database)?void 0:n.value,owners:((null==re?void 0:re.owners)||[]).map((e=>e.value||e.id)),recipients:o,report_format:"dashboard"===ce?z:pe||z};if(i.recipients&&!i.recipients.length&&delete i.recipients,i.context_markdown="string",Ie){if(null!=re&&re.id){const e=re.id;delete i.id,delete i.created_by,delete i.last_eval_dttm,delete i.last_state,delete i.last_value,delete i.last_value_row_json,Je(e,i).then((e=>{e&&(f((0,l.t)("%s updated",i.type)),t&&t(),Ye())}))}}else re&&Ve(i).then((e=>{e&&(f((0,l.t)("%s updated",i.type)),t&&t(e),Ye())}))},onHide:Ye,primaryButtonName:Ie?(0,l.t)("Save"):(0,l.t)("Add"),show:r,width:"500px",centered:!0,title:(0,o.tZ)("h4",null,(()=>{let e;switch(!0){case Ie&&m:e=(0,l.t)("Edit Report");break;case Ie:e=(0,l.t)("Edit Alert");break;case m:e=(0,l.t)("Add Report");break;default:e=(0,l.t)("Add Alert")}return e})())},(0,o.tZ)(v.default,{expandIconPosition:"right",defaultActiveKey:"general",accordion:!0,css:o.iv`
          border: 'none';
        `},(0,o.tZ)(U,{header:(0,o.tZ)(I,{title:te.GENERAL_TITLE,subtitle:(0,l.t)("Set up basic details, such as name and description."),validateCheckStatus:!Ce[y.bx.General].hasErrors,testId:"general-information-panel"}),key:"general"},(0,o.tZ)("div",{className:"header-section"},(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},m?(0,l.t)("Report name"):(0,l.t)("Alert name"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)("input",{type:"text",name:"name",value:re?re.name:"",placeholder:m?(0,l.t)("Enter report name"):(0,l.t)("Enter alert name"),onChange:ct}))),(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Owners"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.qb,{ariaLabel:(0,l.t)("Owners"),allowClear:!0,name:"owners",mode:"multiple",placeholder:(0,l.t)("Select owners"),value:(null==re?void 0:re.owners)||[],options:et,onChange:e=>{at("owners",e||[])}}))),(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Description")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)("input",{type:"text",name:"description",value:re&&re.description||"",placeholder:(0,l.t)("Include description to be sent with %s",Ae),onChange:ct}))),(0,o.tZ)(X,null,(0,o.tZ)(h.r,{checked:!!re&&re.active,defaultChecked:!0,onChange:e=>{at("active",e)}}),(0,o.tZ)("div",{className:"switch-label"},m?(0,l.t)("Report is active"):(0,l.t)("Alert is active"))))),!m&&(0,o.tZ)(U,{header:(0,o.tZ)(I,{title:te.ALERT_CONDITION_TITLE,subtitle:(0,l.t)("Define the database, SQL query, and triggering conditions for alert."),validateCheckStatus:!Ce[y.bx.Alert].hasErrors,testId:"alert-condition-panel"}),key:"condition"},(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Database"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.qb,{ariaLabel:(0,l.t)("Database"),name:"source",placeholder:(0,l.t)("Select database"),value:null!=re&&null!=(_=re.database)&&_.label&&null!=re&&null!=(C=re.database)&&C.value?{value:re.database.value,label:re.database.label}:void 0,options:nt,onChange:e=>{at("database",e||[])}}))),(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("SQL Query"),(0,o.tZ)(J,{tooltip:(0,l.t)('The result of this query must be a value capable of numeric interpretation e.g. 1, 1.0, or "1" (compatible with Python\'s float() function).')}),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(E.Z,{name:"sql",language:"sql",offerEditInModal:!1,minLines:15,maxLines:15,onChange:e=>{at("sql",e||"")},readOnly:!1,initialValue:null==He?void 0:He.sql,key:null==re?void 0:re.id})),(0,o.tZ)("div",{className:"inline-container wrap"},(0,o.tZ)(K,{css:B},(0,o.tZ)("div",{className:"control-label",css:ee},(0,l.t)("Trigger Alert If..."),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Condition"),onChange:e=>{var t;Te("not null"===e);const a={op:e,threshold:re?null==(t=re.validator_config_json)?void 0:t.threshold:void 0};at("validator_config_json",a)},placeholder:(0,l.t)("Condition"),value:(null==re||null==(R=re.validator_config_json)?void 0:R.op)||void 0,options:q,css:ee}))),(0,o.tZ)(K,{css:B},(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Value")," ",!fe&&(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)("input",{type:"number",name:"threshold",disabled:fe,value:void 0===(null==re||null==(S=re.validator_config_json)?void 0:S.threshold)||fe?"":re.validator_config_json.threshold,placeholder:(0,l.t)("Value"),onChange:e=>{var t;const{target:a}=e,n={op:re?null==(t=re.validator_config_json)?void 0:t.op:void 0,threshold:a.value};at("validator_config_json",n)}}))))),(0,o.tZ)(U,{header:(0,o.tZ)(I,{title:m?te.REPORT_CONTENTS_TITLE:te.ALERT_CONTENTS_TITLE,subtitle:(0,l.t)("Customize data source, filters, and layout."),validateCheckStatus:!Ce[y.bx.Content].hasErrors,testId:"contents-panel"}),key:"contents"},(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Content type"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Select content type"),onChange:e=>{ve(!1),ue(e)},value:ce,options:G,placeholder:(0,l.t)("Select content type")})),(0,o.tZ)(K,null,"chart"===ce?(0,o.tZ)(n.Fragment,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Select chart"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(T.qb,{ariaLabel:(0,l.t)("Chart"),name:"chart",value:null!=re&&null!=(w=re.chart)&&w.label&&null!=re&&null!=(k=re.chart)&&k.value?{value:re.chart.value,label:re.chart.label}:void 0,options:dt,onChange:e=>{(e=>{s.Z.get({endpoint:`/api/v1/chart/${e.value}`}).then((e=>Le(e.json.result.viz_type)))})(e),at("chart",e||void 0),at("dashboard",null)},placeholder:(0,l.t)("Select chart to use")})):(0,o.tZ)(n.Fragment,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Select dashboard"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(T.qb,{ariaLabel:(0,l.t)("Dashboard"),name:"dashboard",value:null!=re&&null!=(A=re.dashboard)&&A.label&&null!=re&&null!=($=re.dashboard)&&$.value?{value:re.dashboard.value,label:re.dashboard.label}:void 0,options:ot,onChange:e=>{at("dashboard",e||void 0),at("chart",null)},placeholder:(0,l.t)("Select dashboard to use")}))),(0,o.tZ)(K,{css:["TEXT","CSV"].includes(pe)&&B},$e&&(0,o.tZ)(n.Fragment,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Content format"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Select format"),onChange:e=>{he(e)},value:pe,options:D.includes(ke)?Object.values(W):["png","csv"].map((e=>W[e])),placeholder:(0,l.t)("Select format")}))),ge&&(0,o.tZ)(K,{css:!m&&"chart"===ce&&B},(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Screenshot width")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(p.Rn,{type:"number",name:"custom_width",value:(null==re?void 0:re.custom_width)||void 0,min:600,max:2400,placeholder:(0,l.t)("Input custom width in pixels"),onChange:e=>{at("custom_width",e)}}))),(m||"dashboard"===ce)&&(0,o.tZ)("div",{className:"inline-container"},(0,o.tZ)(V,{className:"checkbox",checked:me,onChange:e=>{ve(e.target.checked)}},(0,l.t)("Ignore cache when generating report")))),(0,o.tZ)(U,{header:(0,o.tZ)(I,{title:te.SCHEDULE_TITLE,subtitle:(0,l.t)("Define delivery schedule, timezone, and frequency settings."),validateCheckStatus:!Ce[y.bx.Schedule].hasErrors,testId:"schedule-panel"}),key:"schedule"},(0,o.tZ)(O,{value:(null==re?void 0:re.crontab)||"",onChange:e=>at("crontab",e)}),(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Timezone")," ",(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)(g.Z,{onTimezoneChange:e=>{at("timezone",e)},timezone:null==re?void 0:re.timezone,minWidth:"100%"})),(0,o.tZ)(K,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Log retention"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(T.Ph,{ariaLabel:(0,l.t)("Log retention"),placeholder:(0,l.t)("Log retention"),onChange:e=>{at("log_retention",e)},value:null==re?void 0:re.log_retention,options:F,sortComparator:(0,b.mj)("value")}))),(0,o.tZ)(K,{css:B},m?(0,o.tZ)(n.Fragment,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Working timeout"),(0,o.tZ)("span",{className:"required"},"*")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(x,{min:1,name:"working_timeout",value:(null==re?void 0:re.working_timeout)||"",placeholder:(0,l.t)("Time in seconds"),onChange:ut,timeUnit:(0,l.t)("seconds")}))):(0,o.tZ)(n.Fragment,null,(0,o.tZ)("div",{className:"control-label"},(0,l.t)("Grace period")),(0,o.tZ)("div",{className:"input-container"},(0,o.tZ)(x,{min:1,name:"grace_period",value:(null==re?void 0:re.grace_period)||"",placeholder:(0,l.t)("Time in seconds"),onChange:ut,timeUnit:(0,l.t)("seconds")}))))),(0,o.tZ)(U,{header:(0,o.tZ)(I,{title:te.NOTIFICATION_TITLE,subtitle:(0,l.t)("Choose notification method and recipients."),validateCheckStatus:!Ce[y.bx.Notification].hasErrors,testId:"notification-method-panel"}),key:"notification"},Pe.map(((e,t)=>(0,o.tZ)(Y,null,(0,o.tZ)(L,{setting:e,index:t,key:`NotificationMethod-${t}`,onUpdate:Ge,onRemove:We})))),ne.length>Pe.length&&(0,o.tZ)(ae,{status:je,onClick:()=>{De([...Pe,{recipients:"",options:ne.filter((e=>!Pe.reduce(((t,a)=>t||e===a.method),!1)))}]),Ue(Pe.length===ne.length?"hidden":"disabled")}}))))}))},690335:(e,t,a)=>{var n,l,o;a.d(t,{Z9:()=>n,bx:()=>o,ud:()=>l}),function(e){e.Success="Success",e.Working="Working",e.Error="Error",e.Noop="Not triggered",e.Grace="On Grace"}(n||(n={})),function(e){e.Email="Email",e.Slack="Slack"}(l||(l={})),function(e){e.General="generalSection",e.Content="contentSection",e.Alert="alertConditionSection",e.Schedule="scheduleSection",e.Notification="notificationSection"}(o||(o={}))},491927:(e,t,a)=>{a.d(t,{L:()=>l});var n=a(61988);function l(e=""){if("now"===e)return(0,n.t)("now");let[t,a,l]=e.split(" ");"a"!==t.toLowerCase()&&"an"!==t.toLowerCase()||(t="1");const o={year:["%s year","%s years"],years:["%s year","%s years"],month:["%s month","%s months"],months:["%s month","%s months"],week:["%s week","%s weeks"],weeks:["%s week","%s weeks"],day:["%s day","%s days"],days:["%s day","%s days"],hour:["%s hour","%s hours"],hours:["%s hour","%s hours"],minute:["%s minute","%s minutes"],minutes:["%s minute","%s minutes"],second:["%s second","%s seconds"],seconds:["%s second","%s seconds"]}[a];return o&&"1"===t?`${(0,n.tn)(o[0],o[1],t,t)} ${(0,n.t)(l)}`.slice(2):o?`${(0,n.tn)(o[0],o[1],t,t)} ${(0,n.t)(l)}`:e}}}]);
//# sourceMappingURL=fcd9e4c83e9a6ae129cd.chunk.js.map