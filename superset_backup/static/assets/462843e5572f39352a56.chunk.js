"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[6205],{204144:(e,t,i)=>{i.d(t,{Z:()=>c});var l=i(573126),a=i(667294),r=i(751995),s=i(68492),n=i(211965);const o=r.iK.div`
  background-image: url(${({src:e})=>e});
  background-size: cover;
  background-position: center ${({position:e})=>e};
  display: inline-block;
  height: calc(100% - 1px);
  width: calc(100% - 2px);
  margin: 1px 1px 0 1px;
`;function c({src:e,fallback:t,isLoading:i,position:r,...c}){const[d,h]=(0,a.useState)(t);return(0,a.useEffect)((()=>(e&&fetch(e,{cache:"no-cache"}).then((e=>e.blob())).then((e=>{if(/image/.test(e.type)){const t=URL.createObjectURL(e);h(t)}})).catch((e=>{s.Z.error(e),h(t)})),()=>{h(t)})),[e,t]),(0,n.tZ)(o,(0,l.Z)({src:i?t:d},c,{position:r}))}},720818:(e,t,i)=>{i.d(t,{Z:()=>K});var l=i(957557),a=i.n(l),r=i(667294),s=i(9875),n=i(49238),o=i(151127),c=i.n(o),d=i(835932),h=i(104715),p=i(115926),u=i.n(p),m=i(751995),g=i(61988),b=i(281545),f=i(431069),x=i(355786),F=i(478161),v=i(328062),y=i(593185),Z=i(774069),C=i(810689),k=i(45697),S=i.n(k),$=i(676787),w=i(211965);const N={onChange:S().func,labelMargin:S().number,colorScheme:S().string,hasCustomLabelColors:S().bool};class I extends r.PureComponent{constructor(e){super(e),this.state={hovered:!1},this.categoricalSchemeRegistry=(0,b.Z)(),this.choices=this.categoricalSchemeRegistry.keys().map((e=>[e,e])),this.schemes=this.categoricalSchemeRegistry.getMap()}setHover(e){this.setState({hovered:e})}render(){const{colorScheme:e,labelMargin:t=0,hasCustomLabelColors:i}=this.props;return(0,w.tZ)($.Z,{description:(0,g.t)("Any color palette selected here will override the colors applied to this dashboard's individual charts"),labelMargin:t,name:"color_scheme",onChange:this.props.onChange,value:e,choices:this.choices,clearable:!0,schemes:this.schemes,hovered:this.state.hovered,hasCustomLabelColors:i})}}I.propTypes=N,I.defaultProps={hasCustomLabelColors:!1,colorScheme:void 0,onChange:()=>{}};const _=I;var T=i(968084),U=i(998286),O=i(414114),E=i(848273),M=i(860718),j=i(980662),R=i(313322),X=i(43434);const A=(0,m.iK)(n.xJ)`
  margin-bottom: 0;
`,q=(0,m.iK)(C.Ad)`
  border-radius: ${({theme:e})=>e.borderRadius}px;
  border: 1px solid ${({theme:e})=>e.colors.secondary.light2};
`,L=(0,m.iK)(j.Z)`
  width: 100%;
  .ant-upload,
  .ant-upload-select,
  .ant-upload-select-picture-card,
  .ant-upload-list,
  .ant-upload-list-item,
  .ant-upload-list-item-info,
  .ant-upload-list-picture,
  .ant-upload-list-text {
    width: 100%;
  }
  .ant-upload-list-item {
    border-radius: ${({theme:e})=>e.borderRadius}px;
    margin: 0;
    transition: all 0.3s;
  }
  .ant-upload-list-item:hover {
    border-color: ${({theme:e})=>e.colors.primary.base};
  }
  .ant-btn-text:hover {
    background-color: transparent;
  }
`,J=(0,m.iK)(d.Z)`
  width: 100%;
  height: 66px;
  background-color: transparent;
  border: 1px solid ${({theme:e})=>e.colors.secondary.light3};
  color: ${({theme:e})=>e.colors.secondary.light1};
  :hover {
    border-color: ${({theme:e})=>e.colors.primary.base};
    background-color: transparent;
  }
`;var D={name:"1blj7km",styles:"margin-top:1em"};const K=(0,O.ZP)((({addSuccessToast:e,addDangerToast:t,colorScheme:i,dashboardId:l,dashboardInfo:o,dashboardTitle:p,onHide:m=(()=>{}),onlyApply:k=!1,onSubmit:S=(()=>{}),show:$=!1})=>{const[N]=h.qz.useForm(),[I,O]=(0,r.useState)(!1),[j,K]=(0,r.useState)(!1),[z,B]=(0,r.useState)(!0),[P,V]=(0,r.useState)(i),[H,W]=(0,r.useState)(""),[G,Y]=(0,r.useState)(),[Q,ee]=(0,r.useState)([]),[te,ie]=(0,r.useState)([]),[le,ae]=(0,r.useState)([]),re=k?(0,g.t)("Apply"):(0,g.t)("Save"),[se,ne]=(0,r.useState)([]),oe=(0,b.Z)(),ce=(0,r.useMemo)((()=>se.map((e=>({value:e.name,label:e.name,key:e.name})))),[se.length]),de=async e=>{const{error:t,statusText:i,message:l}=await(0,U.O$)(e);let a=t||i||(0,g.t)("An error has occurred");"object"==typeof l&&"json_metadata"in l?a=l.json_metadata:"string"==typeof l&&(a=l,"Forbidden"===l&&(a=(0,g.t)("You do not have permission to edit this dashboard"))),Z.default.error({title:(0,g.t)("Error"),content:a,okButtonProps:{danger:!0,className:"btn-danger"}})},he=(0,r.useCallback)(((e="owners",t="",i,l)=>{const a=u().encode({filter:t,page:i,page_size:l});return f.Z.get({endpoint:`/api/v1/dashboard/related/${e}?q=${a}`}).then((e=>({data:e.json.result.filter((e=>void 0===e.extra.active||e.extra.active)).map((e=>({value:e.value,label:e.text}))),totalCount:e.json.count})))}),[]),pe=(0,r.useCallback)((e=>{const{id:t,dashboard_title:i,slug:l,certified_by:r,certification_details:s,owners:n,roles:o,metadata:d,is_managed_externally:h,dashboard_description:p,dashboard_image_url:u}=e,m={id:t,title:i,slug:l||"",certifiedBy:r||"",certificationDetails:s||"",isManagedExternally:h||!1,description:p||"",previewImage:u||null};N.setFieldsValue(m),Y(m),ae(u?[{uid:"-1",name:"dashboard_image",status:"done",url:(0,X.G)(u)?u:`data:image/jpeg;base64,${u}`}]:[]),B(!u),ee(n),ie(o),V(d.color_scheme);const g=a()(d,["positions","shared_label_colors","color_scheme_domain"]);W(g?c()(g):"")}),[N]),ue=(0,r.useCallback)((()=>{O(!0),f.Z.get({endpoint:`/api/v1/dashboard/${l}`}).then((e=>{var t;const i=e.json.result,l=null!=(t=i.json_metadata)&&t.length?JSON.parse(i.json_metadata):{};pe({...i,metadata:l}),O(!1)}),de)}),[l,pe]),me=()=>{try{return null!=H&&H.length?JSON.parse(H):{}}catch(e){return{}}},ge=e=>{const t=(0,x.Z)(e).map((e=>({id:e.value,full_name:e.label})));ee(t)},be=e=>{const t=(0,x.Z)(e).map((e=>({id:e.value,name:e.label})));ie(t)},fe=()=>(Q||[]).map((e=>({value:e.id,label:e.full_name||`${e.first_name} ${e.last_name}`}))),xe=(e="",{updateMetadata:t=!0}={})=>{const i=oe.keys(),l=me();if(e&&!i.includes(e))throw Z.default.error({title:(0,g.t)("Error"),content:(0,g.t)("A valid color scheme is required"),okButtonProps:{danger:!0,className:"btn-danger"}}),new Error("A valid color scheme is required");t&&(l.color_scheme=e,l.label_colors=l.label_colors||{},W(c()(l))),V(e)};return(0,r.useEffect)((()=>{$&&(o?pe(o):ue()),C.Ad.preload()}),[o,ue,pe,$]),(0,r.useEffect)((()=>{p&&G&&G.title!==p&&N.setFieldsValue({...G,title:p})}),[G,p,N]),(0,r.useEffect)((()=>{if((0,y.cr)(y.TT.TaggingSystem))try{(0,E.$3)({objectType:E.g.DASHBOARD,objectId:l,includeTypes:!1},(e=>ne(e)),(e=>{t(`Error fetching tags: ${e.text}`)}))}catch(e){de(e)}}),[l]),(0,w.tZ)(Z.default,{show:$,onHide:m,title:(0,g.t)("Dashboard properties"),footer:(0,w.tZ)(r.Fragment,null,(0,w.tZ)(d.Z,{htmlType:"button",buttonSize:"small",onClick:m,cta:!0},(0,g.t)("Cancel")),(0,w.tZ)(d.Z,{onClick:N.submit,buttonSize:"small",buttonStyle:"primary",className:"m-r-5",cta:!0,disabled:null==G?void 0:G.isManagedExternally,tooltip:null!=G&&G.isManagedExternally?(0,g.t)("This dashboard is managed externally, and can't be edited in Superset"):""},re)),responsive:!0},(0,w.tZ)(h.qz,{form:N,onFinish:()=>{var i,a,r,s;const{title:n,slug:o,certifiedBy:d,certificationDetails:h,previewImage:p,description:u}=N.getFieldsValue();let b,x=P,Z="",C=H;try{if(!C.startsWith("{")||!C.endsWith("}"))throw new Error;b=JSON.parse(C)}catch(e){return void t((0,g.t)("JSON metadata is invalid!"))}x=(null==(i=b)?void 0:i.color_scheme)||P,Z=null==(a=b)?void 0:a.color_namespace,null!=(r=b)&&r.shared_label_colors&&delete b.shared_label_colors,null!=(s=b)&&s.color_scheme_domain&&delete b.color_scheme_domain;const $=(0,F.ZP)();var w;if(v.getNamespace(Z).resetColors(),x?($.updateColorMap(Z,x),b.shared_label_colors=Object.fromEntries($.getColorMap()),b.color_scheme_domain=(null==(w=oe.get(P))?void 0:w.colors)||[]):($.reset(),b.shared_label_colors={},b.color_scheme_domain=[]),C=c()(b),xe(x,{updateMetadata:!1}),(0,y.cr)(y.TT.TaggingSystem))try{(0,E.$3)({objectType:E.g.DASHBOARD,objectId:l,includeTypes:!1},(e=>{return t=e,(i=se).map((e=>{t.some((t=>t.name===e.name))||(0,E._U)({objectType:E.g.DASHBOARD,objectId:l,includeTypes:!1},e.name,(()=>{}),(()=>{}))})),void t.map((e=>{i.some((t=>t.name===e.name))||(0,E.OY)({objectType:E.g.DASHBOARD,objectId:l},e,(()=>{}),(()=>{}))}));var t,i}),(e=>{de(e)}))}catch(e){de(e)}const I={},_={};(0,y.cr)(y.TT.DashboardRbac)&&(I.roles=te,_.roles=(te||[]).map((e=>e.id)));const T={id:l,title:n,slug:o,jsonMetadata:C,owners:Q,colorScheme:x,colorNamespace:Z,certifiedBy:d,certificationDetails:h,previewImage:p,description:u,...I};k?(S(T),m(),e((0,g.t)("Dashboard properties updated"))):f.Z.put({endpoint:`/api/v1/dashboard/${l}`,headers:{"Content-Type":"application/json"},body:JSON.stringify({dashboard_title:n,slug:o||null,json_metadata:C||null,owners:(Q||[]).map((e=>e.id)),certified_by:d||null,certification_details:d&&h?h:null,dashboard_description:u||null,...(0,X.G)(p)?{}:{dashboard_image:p},..._})}).then((()=>{S(T),m(),e((0,g.t)("The dashboard has been saved"))}),de)},layout:"vertical",initialValues:G},(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:24},(0,w.tZ)("h3",null,(0,g.t)("Basic information")))),(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(n.xJ,{label:(0,g.t)("Name"),name:"title"},(0,w.tZ)(s.II,{type:"text",disabled:I}))),(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("URL slug"),name:"slug"},(0,w.tZ)(s.II,{type:"text",disabled:I})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("A readable URL for your dashboard")))),(0,y.cr)(y.TT.DashboardRbac)?(()=>{const e=me(),t=!!Object.keys((null==e?void 0:e.label_colors)||{}).length;return(0,w.tZ)(r.Fragment,null,(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:24},(0,w.tZ)("h3",{style:{marginTop:"1em"}},(0,g.t)("Access")))),(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Owners")},(0,w.tZ)(h.qb,{allowClear:!0,allowNewOptions:!0,ariaLabel:(0,g.t)("Owners"),disabled:I,mode:"multiple",onChange:ge,options:(e,t,i)=>he("owners",e,t,i),value:fe()})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Owners is a list of users who can alter the dashboard. Searchable by name or username."))),(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Roles")},(0,w.tZ)(h.qb,{allowClear:!0,ariaLabel:(0,g.t)("Roles"),disabled:I,mode:"multiple",onChange:be,options:(e,t,i)=>he("roles",e,t,i),value:(te||[]).map((e=>({value:e.id,label:`${e.name}`})))})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Roles is a list which defines access to the dashboard. Granting a role access to a dashboard will bypass dataset level checks. If no roles are defined, regular access permissions apply.")))),(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(_,{hasCustomLabelColors:t,onChange:xe,colorScheme:P,labelMargin:4}))))})():(()=>{const e=me(),t=!!Object.keys((null==e?void 0:e.label_colors)||{}).length;return(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)("h3",{style:{marginTop:"1em"}},(0,g.t)("Access")),(0,w.tZ)(A,{label:(0,g.t)("Owners")},(0,w.tZ)(h.qb,{allowClear:!0,ariaLabel:(0,g.t)("Owners"),disabled:I,mode:"multiple",onChange:ge,options:(e,t,i)=>he("owners",e,t,i),value:fe()})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Owners is a list of users who can alter the dashboard. Searchable by name or username."))),(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)("h3",{style:{marginTop:"1em"}},(0,g.t)("Colors")),(0,w.tZ)(_,{hasCustomLabelColors:t,onChange:xe,colorScheme:P,labelMargin:4})))})(),(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:24},(0,w.tZ)("h3",null,(0,g.t)("Certification")))),(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Certified by"),name:"certifiedBy"},(0,w.tZ)(s.II,{type:"text",disabled:I})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Person or group that has certified this dashboard."))),(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Certification details"),name:"certificationDetails"},(0,w.tZ)(s.II,{type:"text",disabled:I})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Any additional detail to show in the certification tooltip.")))),(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:24},(0,w.tZ)("h3",null,(0,g.t)("Preview")))),(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Description"),name:"description"},(0,w.tZ)(s.Kx,{disabled:I,style:{height:"66px"}})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Dashboard short description."))),(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,{label:(0,g.t)("Dashboard image"),name:"previewImage"},(0,w.tZ)(L,{listType:"picture",accept:"image/*",disabled:I,onChange:async e=>{var t;if(0===(null==e||null==(t=e.fileList)?void 0:t.length))B(!0),ae([]),N.setFieldsValue({previewImage:null});else{B(!1),ae(e.fileList);const t=await(0,X.y)(e.file);N.setFieldsValue({previewImage:t})}},beforeUpload:()=>!1,customRequest:()=>{},maxCount:1,fileList:le},z&&(0,w.tZ)(J,{icon:(0,w.tZ)(R.Z.UploadOutlined,{iconSize:"m"})},"Upload"))),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("Image to show at dashboard preview.")))),(0,y.cr)(y.TT.TaggingSystem)?(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)("h3",{css:D},(0,g.t)("Tags")))):null,(0,y.cr)(y.TT.TaggingSystem)?(0,w.tZ)(h.X2,{gutter:16},(0,w.tZ)(h.JX,{xs:24,md:12},(0,w.tZ)(A,null,(0,w.tZ)(h.qb,{ariaLabel:"Tags",mode:"multiple",value:ce,options:M.m,onChange:e=>{const t=[...new Set(e.map((e=>e.label)))];ne([...t.map((e=>({name:e})))])},allowClear:!0})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("A list of tags that have been applied to this chart.")))):null,(0,w.tZ)(h.X2,null,(0,w.tZ)(h.JX,{xs:24,md:24},(0,w.tZ)("h3",{style:{marginTop:"1em"}},(0,w.tZ)(d.Z,{buttonStyle:"link",onClick:()=>K(!j)},(0,w.tZ)("i",{className:"fa fa-angle-"+(j?"down":"right"),style:{minWidth:"1em"}}),(0,g.t)("Advanced"))),j&&(0,w.tZ)(r.Fragment,null,(0,w.tZ)(A,{label:(0,g.t)("JSON metadata")},(0,w.tZ)(q,{showLoadingForImport:!0,name:"json_metadata",value:H,onChange:W,tabSize:2,width:"100%",height:"200px",wrapEnabled:!0})),(0,w.tZ)("p",{className:"help-block"},(0,g.t)("This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter specific parameters."),k&&(0,w.tZ)(r.Fragment,null," ",(0,g.t)('Please DO NOT overwrite the "filter_scopes" key.')," ",(0,w.tZ)(T.Z,{triggerNode:(0,w.tZ)("span",{className:"alert-link"},(0,g.t)('Use "%(menuName)s" menu instead.',{menuName:(0,g.t)("Set filter mapping")}))}))))))))}))},968084:(e,t,i)=>{i.d(t,{Z:()=>ge});var l=i(667294),a=i(751995),r=i(601304),s=i(828216),n=i(14890),o=i(781395),c=i(909467),d=i(45697),h=i.n(d),p=i(294184),u=i.n(p),m=i(835932),g=i(211965),b=i(61988),f=i(441609),x=i.n(f),F=i(680621),v=i(81255);const y=[v.gn,v.U0];function Z({currentNode:e={},components:t={},filterFields:i=[],selectedChartId:l}){if(!e)return null;const{type:a}=e;if(v.dW===a&&e&&e.meta&&e.meta.chartId)return{value:e.meta.chartId,label:e.meta.sliceName||`${a} ${e.meta.chartId}`,type:a,showCheckbox:l!==e.meta.chartId,children:[]};let r=[];if(e.children&&e.children.length&&e.children.forEach((e=>{const a=Z({currentNode:t[e],components:t,filterFields:i,selectedChartId:l}),s=t[e].type;y.includes(s)?r.push(a):r=r.concat(a)})),y.includes(a)){let t=null;return t=a===v.U0?(0,b.t)("All charts"):e.meta&&e.meta.text?e.meta.text:`${a} ${e.id}`,{value:e.id,label:t,type:a,children:r}}return r}function C({components:e={},filterFields:t=[],selectedChartId:i}){return x()(e)?[]:[{...Z({currentNode:e[F._4],components:e,filterFields:t,selectedChartId:i})}]}function k(e=[],t=-1){const i=[],l=(e,a)=>{e&&e.children&&(-1===t||a<t)&&(i.push(e.value),e.children.forEach((e=>l(e,a+1))))};return e.length>0&&e.forEach((e=>{l(e,0)})),i}var S=i(309679);function $({activeFilterField:e,checkedFilterFields:t}){return(0,S.o)(e?[e]:t)}var w=i(820194);function N({activeFilterField:e,checkedFilterFields:t}){if(e)return(0,w._)(e).chartId;if(t.length){const{chartId:e}=(0,w._)(t[0]);return t.some((t=>(0,w._)(t).chartId!==e))?null:e}return null}function I({checkedFilterFields:e=[],activeFilterField:t,filterScopeMap:i={},layout:l={}}){const a=$({checkedFilterFields:e,activeFilterField:t}),r=t?[t]:e,s=C({components:l,filterFields:r,selectedChartId:N({checkedFilterFields:e,activeFilterField:t})}),n=new Set;r.forEach((e=>{(i[e].checked||[]).forEach((t=>{n.add(`${t}:${e}`)}))}));const o=[...n],c=i[a]?i[a].expanded:k(s,1);return{[a]:{nodes:s,nodesFiltered:[...s],checked:o,expanded:c}}}var _=i(594654),T=i.n(_),U=i(283927),O=i.n(U),E=i(958809),M=i.n(E),j=i(108816),R=i.n(j);function X({tabScopes:e,parentNodeValue:t,forceAggregate:i=!1,hasChartSiblings:l=!1,tabChildren:a=[],immuneChartSiblings:r=[]}){if(i||!l&&Object.entries(e).every((([e,{scope:t}])=>t&&t.length&&e===t[0]))){const i=function({tabs:e=[],tabsInScope:t=[]}){const i=[];return e.forEach((({value:e,children:l})=>{l&&!t.includes(e)&&l.forEach((({value:e,children:l})=>{l&&!t.includes(e)&&i.push(...l.filter((({type:e})=>e===v.dW)))}))})),i.map((({value:e})=>e))}({tabs:a,tabsInScope:T()(e,(({scope:e})=>e))}),l=T()(Object.values(e),(({immune:e})=>e));return{scope:[t],immune:[...new Set([...i,...l])]}}const s=Object.values(e).filter((({scope:e})=>e&&e.length));return{scope:T()(s,(({scope:e})=>e)),immune:s.length?T()(s,(({immune:e})=>e)):T()(Object.values(e),(({immune:e})=>e)).concat(r)}}function A({currentNode:e={},filterId:t,checkedChartIds:i=[]}){if(!e)return{};const{value:l,children:a}=e,r=a.filter((({type:e})=>e===v.dW)),s=a.filter((({type:e})=>e===v.gn)),n=r.filter((({value:e})=>t!==e&&!i.includes(e))).map((({value:e})=>e)),o=R()(M()((e=>e.value)),O()((e=>A({currentNode:e,filterId:t,checkedChartIds:i}))))(s);if(!x()(r)&&r.some((({value:e})=>i.includes(e)))){if(x()(s))return{scope:[l],immune:n};const{scope:e,immune:t}=X({tabScopes:o,parentNodeValue:l,forceAggregate:!0,tabChildren:s});return{scope:e,immune:n.concat(t)}}return s.length?X({tabScopes:o,parentNodeValue:l,hasChartSiblings:!x()(r),tabChildren:s,immuneChartSiblings:n}):{scope:[],immune:n}}function q({filterKey:e,nodes:t=[],checkedChartIds:i=[]}){if(t.length){const{chartId:l}=(0,w._)(e);return A({currentNode:t[0],filterId:l,checkedChartIds:i})}return{}}var L=i(643399),J=i(602275),D=i(228388),K=i.n(D),z=i(313322);const B=(0,a.iK)(z.Z.BarChartOutlined)`
  ${({theme:e})=>`\n    position: relative;\n    top: ${e.gridUnit-1}px;\n    color: ${e.colors.primary.base};\n    margin-right: ${2*e.gridUnit}px;\n  `}
`;function P({currentNode:e={},selectedChartId:t}){if(!e)return null;const{label:i,value:l,type:a,children:r}=e;if(r&&r.length){const s=r.map((e=>P({currentNode:e,selectedChartId:t})));return{...e,label:(0,g.tZ)("span",{className:u()(`filter-scope-type ${a.toLowerCase()}`,{"selected-filter":t===l})},a===v.dW&&(0,g.tZ)(B,null),i),children:s}}return{...e,label:(0,g.tZ)("span",{className:u()(`filter-scope-type ${a.toLowerCase()}`,{"selected-filter":t===l})},i)}}function V({nodes:e,selectedChartId:t}){return e?e.map((e=>P({currentNode:e,selectedChartId:t}))):[]}var H=i(513842);const W={check:(0,g.tZ)(H.lU,null),uncheck:(0,g.tZ)(H.zq,null),halfCheck:(0,g.tZ)(H.dc,null),expandClose:(0,g.tZ)("span",{className:"rct-icon rct-icon-expand-close"}),expandOpen:(0,g.tZ)("span",{className:"rct-icon rct-icon-expand-open"}),expandAll:(0,g.tZ)("span",{className:"rct-icon rct-icon-expand-all"},(0,b.t)("Expand all")),collapseAll:(0,g.tZ)("span",{className:"rct-icon rct-icon-collapse-all"},(0,b.t)("Collapse all")),parentClose:(0,g.tZ)("span",{className:"rct-icon rct-icon-parent-close"}),parentOpen:(0,g.tZ)("span",{className:"rct-icon rct-icon-parent-open"}),leaf:(0,g.tZ)("span",{className:"rct-icon rct-icon-leaf"})},G={nodes:h().arrayOf(J.ck).isRequired,checked:h().arrayOf(h().oneOfType([h().number,h().string])).isRequired,expanded:h().arrayOf(h().oneOfType([h().number,h().string])).isRequired,onCheck:h().func.isRequired,onExpand:h().func.isRequired,selectedChartId:h().number},Y=()=>{};function Q({nodes:e=[],checked:t=[],expanded:i=[],onCheck:l,onExpand:a,selectedChartId:r}){return(0,g.tZ)(K(),{showExpandAll:!0,expandOnClick:!0,showNodeIcon:!1,nodes:V({nodes:e,selectedChartId:r}),checked:t,expanded:i,onCheck:l,onExpand:a,onClick:Y,icons:W})}Q.propTypes=G,Q.defaultProps={selectedChartId:null};var ee=i(49238);const te={label:h().string.isRequired,isSelected:h().bool.isRequired};function ie({label:e,isSelected:t}){return(0,g.tZ)("span",{className:u()("filter-field-item filter-container",{"is-selected":t})},(0,g.tZ)(ee.lX,{htmlFor:e},e))}function le({nodes:e,activeKey:t}){if(!e)return[];const i=e[0],l=i.children.map((e=>({...e,children:e.children.map((e=>{const{label:i,value:l}=e;return{...e,label:(0,g.tZ)(ie,{isSelected:l===t,label:i})}}))})));return[{...i,label:(0,g.tZ)("span",{className:"root"},i.label),children:l}]}ie.propTypes=te;const ae={activeKey:h().string,nodes:h().arrayOf(J.ck).isRequired,checked:h().arrayOf(h().oneOfType([h().number,h().string])).isRequired,expanded:h().arrayOf(h().oneOfType([h().number,h().string])).isRequired,onCheck:h().func.isRequired,onExpand:h().func.isRequired,onClick:h().func.isRequired};function re({activeKey:e,nodes:t=[],checked:i=[],expanded:l=[],onClick:a,onCheck:r,onExpand:s}){return(0,g.tZ)(K(),{showExpandAll:!0,showNodeIcon:!1,expandOnClick:!0,nodes:le({nodes:t,activeKey:e}),checked:i,expanded:l,onClick:a,onCheck:r,onExpand:s,icons:W})}re.propTypes=ae,re.defaultProps={activeKey:null};const se={dashboardFilters:h().objectOf(J.Er).isRequired,layout:h().object.isRequired,updateDashboardFiltersScope:h().func.isRequired,setUnsavedChanges:h().func.isRequired,onCloseModal:h().func.isRequired},ne=a.iK.div`
  ${({theme:e})=>g.iv`
    display: flex;
    flex-direction: column;
    height: 80%;
    margin-right: ${-6*e.gridUnit}px;
    font-size: ${e.typography.sizes.m}px;

    & .nav.nav-tabs {
      border: none;
    }

    & .filter-scope-body {
      flex: 1;
      max-height: calc(100% - ${32*e.gridUnit}px);

      .filter-field-pane,
      .filter-scope-pane {
        overflow-y: auto;
      }
    }

    & .warning-message {
      padding: ${6*e.gridUnit}px;
    }
  `}
`,oe=a.iK.div`
  ${({theme:e})=>g.iv`
    &.filter-scope-body {
      flex: 1;
      max-height: calc(100% - ${32*e.gridUnit}px);

      .filter-field-pane,
      .filter-scope-pane {
        overflow-y: auto;
      }
    }
  `}
`,ce=a.iK.div`
  ${({theme:e})=>g.iv`
    height: ${16*e.gridUnit}px;
    border-bottom: 1px solid ${e.colors.grayscale.light2};
    padding-left: ${6*e.gridUnit}px;
    margin-left: ${-6*e.gridUnit}px;

    h4 {
      margin-top: 0;
    }

    .selected-fields {
      margin: ${3*e.gridUnit}px 0 ${4*e.gridUnit}px;
      visibility: hidden;

      &.multi-edit-mode {
        visibility: visible;
      }

      .selected-scopes {
        padding-left: ${e.gridUnit}px;
      }
    }
  `}
`,de=a.iK.div`
  ${({theme:e})=>g.iv`
    &.filters-scope-selector {
      display: flex;
      flex-direction: row;
      position: relative;
      height: 100%;

      a,
      a:active,
      a:hover {
        color: inherit;
        text-decoration: none;
      }

      .react-checkbox-tree .rct-icon.rct-icon-expand-all,
      .react-checkbox-tree .rct-icon.rct-icon-collapse-all {
        font-family: ${e.typography.families.sansSerif};
        font-size: ${e.typography.sizes.m}px;
        color: ${e.colors.primary.base};

        &::before {
          content: '';
        }

        &:hover {
          text-decoration: underline;
        }

        &:focus {
          outline: none;
        }
      }

      .filter-field-pane {
        position: relative;
        width: 40%;
        padding: ${4*e.gridUnit}px;
        padding-left: 0;
        border-right: 1px solid ${e.colors.grayscale.light2};

        .filter-container label {
          font-weight: ${e.typography.weights.normal};
          margin: 0 0 0 ${4*e.gridUnit}px;
          word-break: break-all;
        }

        .filter-field-item {
          height: ${9*e.gridUnit}px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 ${6*e.gridUnit}px;
          margin-left: ${-6*e.gridUnit}px;

          &.is-selected {
            border: 1px solid ${e.colors.text.label};
            border-radius: ${e.borderRadius}px;
            background-color: ${e.colors.grayscale.light4};
            margin-left: ${-6*e.gridUnit}px;
          }
        }

        .react-checkbox-tree {
          .rct-title .root {
            font-weight: ${e.typography.weights.bold};
          }

          .rct-text {
            height: ${10*e.gridUnit}px;
          }
        }
      }

      .filter-scope-pane {
        position: relative;
        flex: 1;
        padding: ${4*e.gridUnit}px;
        padding-right: ${6*e.gridUnit}px;
      }

      .react-checkbox-tree {
        flex-direction: column;
        color: ${e.colors.grayscale.dark1};
        font-size: ${e.typography.sizes.m}px;

        .filter-scope-type {
          padding: ${2*e.gridUnit}px 0;
          display: flex;
          align-items: center;

          &.chart {
            font-weight: ${e.typography.weights.normal};
          }

          &.selected-filter {
            padding-left: ${7*e.gridUnit}px;
            position: relative;
            color: ${e.colors.text.label};

            &::before {
              content: ' ';
              position: absolute;
              left: 0;
              top: 50%;
              width: ${4*e.gridUnit}px;
              height: ${4*e.gridUnit}px;
              border-radius: ${e.borderRadius}px;
              margin-top: ${-2*e.gridUnit}px;
              box-shadow: inset 0 0 0 2px ${e.colors.grayscale.light2};
              background: ${e.colors.grayscale.light3};
            }
          }

          &.root {
            font-weight: ${e.typography.weights.bold};
          }
        }

        .rct-checkbox {
          svg {
            position: relative;
            top: 3px;
            width: ${4.5*e.gridUnit}px;
          }
        }

        .rct-node-leaf {
          .rct-bare-label {
            &::before {
              padding-left: ${e.gridUnit}px;
            }
          }
        }

        .rct-options {
          text-align: left;
          margin-left: 0;
          margin-bottom: ${2*e.gridUnit}px;
        }

        .rct-text {
          margin: 0;
          display: flex;
        }

        .rct-title {
          display: block;
        }

        // disable style from react-checkbox-trees.css
        .rct-node-clickable:hover,
        .rct-node-clickable:focus,
        label:hover,
        label:active {
          background: none !important;
        }
      }

      .multi-edit-mode {
        .filter-field-item {
          padding: 0 ${4*e.gridUnit}px 0 ${12*e.gridUnit}px;
          margin-left: ${-12*e.gridUnit}px;

          &.is-selected {
            margin-left: ${-13*e.gridUnit}px;
          }
        }
      }

      .scope-search {
        position: absolute;
        right: ${4*e.gridUnit}px;
        top: ${4*e.gridUnit}px;
        border-radius: ${e.borderRadius}px;
        border: 1px solid ${e.colors.grayscale.light2};
        padding: ${e.gridUnit}px ${2*e.gridUnit}px;
        font-size: ${e.typography.sizes.m}px;
        outline: none;

        &:focus {
          border: 1px solid ${e.colors.primary.base};
        }
      }
    }
  `}
`,he=a.iK.div`
  ${({theme:e})=>`\n    height: ${16*e.gridUnit}px;\n\n    border-top: ${e.gridUnit/4}px solid ${e.colors.primary.light3};\n    padding: ${6*e.gridUnit}px;\n    margin: 0 0 0 ${6*-e.gridUnit}px;\n    text-align: right;\n\n    .btn {\n      margin-right: ${4*e.gridUnit}px;\n\n      &:last-child {\n        margin-right: 0;\n      }\n    }\n  `}
`;class pe extends l.PureComponent{constructor(e){super(e);const{dashboardFilters:t,layout:i}=e;if(Object.keys(t).length>0){const e=function({dashboardFilters:e={}}){const t=Object.values(e).map((e=>{const{chartId:t,filterName:i,columns:l,labels:a}=e,r=Object.keys(l).map((e=>({value:(0,w.w)({chartId:t,column:e}),label:a[e]||e})));return{value:t,label:i,children:r,showCheckbox:!0}}));return[{value:F.dU,type:v.U0,label:(0,b.t)("All filters"),children:t}]}({dashboardFilters:t}),l=e[0].children;this.allfilterFields=[],l.forEach((({children:e})=>{e.forEach((e=>{this.allfilterFields.push(e.value)}))})),this.defaultFilterKey=l[0].children[0].value;const a=Object.values(t).reduce(((e,{chartId:l,columns:a})=>({...e,...Object.keys(a).reduce(((e,a)=>{const r=(0,w.w)({chartId:l,column:a}),s=C({components:i,filterFields:[r],selectedChartId:l}),n=k(s,1),o=((0,L.Q1)({filterScope:t[l].scopes[a]})||[]).filter((e=>e!==l));return{...e,[r]:{nodes:s,nodesFiltered:[...s],checked:o,expanded:n}}}),{})})),{}),{chartId:r}=(0,w._)(this.defaultFilterKey),s=[],n=this.defaultFilterKey,o=[F.dU].concat(r),c=I({checkedFilterFields:s,activeFilterField:n,filterScopeMap:a,layout:i});this.state={showSelector:!0,activeFilterField:n,searchText:"",filterScopeMap:{...a,...c},filterFieldNodes:e,checkedFilterFields:s,expandedFilterIds:o}}else this.state={showSelector:!1};this.filterNodes=this.filterNodes.bind(this),this.onChangeFilterField=this.onChangeFilterField.bind(this),this.onCheckFilterScope=this.onCheckFilterScope.bind(this),this.onExpandFilterScope=this.onExpandFilterScope.bind(this),this.onSearchInputChange=this.onSearchInputChange.bind(this),this.onCheckFilterField=this.onCheckFilterField.bind(this),this.onExpandFilterField=this.onExpandFilterField.bind(this),this.onClose=this.onClose.bind(this),this.onSave=this.onSave.bind(this)}onCheckFilterScope(e=[]){const{activeFilterField:t,filterScopeMap:i,checkedFilterFields:l}=this.state,a=$({activeFilterField:t,checkedFilterFields:l}),r=t?[t]:l,s={...i[a],checked:e},n=function({checked:e=[],filterFields:t=[],filterScopeMap:i={}}){const l=e.reduce(((e,t)=>{const[i,l]=t.split(":");return{...e,[l]:(e[l]||[]).concat(parseInt(i,10))}}),{});return t.reduce(((e,t)=>({...e,[t]:{...i[t],checked:l[t]||[]}})),{})}({checked:e,filterFields:r,filterScopeMap:i});this.setState((()=>({filterScopeMap:{...i,...n,[a]:s}})))}onExpandFilterScope(e=[]){const{activeFilterField:t,checkedFilterFields:i,filterScopeMap:l}=this.state,a=$({activeFilterField:t,checkedFilterFields:i}),r={...l[a],expanded:e};this.setState((()=>({filterScopeMap:{...l,[a]:r}})))}onCheckFilterField(e=[]){const{layout:t}=this.props,{filterScopeMap:i}=this.state,l=I({checkedFilterFields:e,activeFilterField:null,filterScopeMap:i,layout:t});this.setState((()=>({activeFilterField:null,checkedFilterFields:e,filterScopeMap:{...i,...l}})))}onExpandFilterField(e=[]){this.setState((()=>({expandedFilterIds:e})))}onChangeFilterField(e={}){const{layout:t}=this.props,i=e.value,{activeFilterField:l,checkedFilterFields:a,filterScopeMap:r}=this.state;if(i===l){const e=I({checkedFilterFields:a,activeFilterField:null,filterScopeMap:r,layout:t});this.setState({activeFilterField:null,filterScopeMap:{...r,...e}})}else if(this.allfilterFields.includes(i)){const e=I({checkedFilterFields:a,activeFilterField:i,filterScopeMap:r,layout:t});this.setState({activeFilterField:i,filterScopeMap:{...r,...e}})}}onSearchInputChange(e){this.setState({searchText:e.target.value},this.filterTree)}onClose(){this.props.onCloseModal()}onSave(){const{filterScopeMap:e}=this.state,t=this.allfilterFields.reduce(((t,i)=>{const{nodes:l}=e[i];return{...t,[i]:q({filterKey:i,nodes:l,checkedChartIds:e[i].checked})}}),{});this.props.updateDashboardFiltersScope(t),this.props.setUnsavedChanges(!0),this.props.onCloseModal()}filterTree(){if(this.state.searchText){const e=e=>{const{activeFilterField:t,checkedFilterFields:i,filterScopeMap:l}=e,a=$({activeFilterField:t,checkedFilterFields:i}),r=l[a].nodes.reduce(this.filterNodes,[]),s=k([...r]),n={...l[a],nodesFiltered:r,expanded:s};return{filterScopeMap:{...l,[a]:n}}};this.setState(e)}else this.setState((e=>{const{activeFilterField:t,checkedFilterFields:i,filterScopeMap:l}=e,a=$({activeFilterField:t,checkedFilterFields:i}),r={...l[a],nodesFiltered:l[a].nodes};return{filterScopeMap:{...l,[a]:r}}}))}filterNodes(e=[],t={}){const{searchText:i}=this.state,l=(t.children||[]).reduce(this.filterNodes,[]);return(t.label.toLocaleLowerCase().indexOf(i.toLocaleLowerCase())>-1||l.length)&&e.push({...t,children:l}),e}renderFilterFieldList(){const{activeFilterField:e,filterFieldNodes:t,checkedFilterFields:i,expandedFilterIds:l}=this.state;return(0,g.tZ)(re,{activeKey:e,nodes:t,checked:i,expanded:l,onClick:this.onChangeFilterField,onCheck:this.onCheckFilterField,onExpand:this.onExpandFilterField})}renderFilterScopeTree(){const{filterScopeMap:e,activeFilterField:t,checkedFilterFields:i,searchText:a}=this.state,r=$({activeFilterField:t,checkedFilterFields:i}),s=N({activeFilterField:t,checkedFilterFields:i});return(0,g.tZ)(l.Fragment,null,(0,g.tZ)("input",{className:"filter-text scope-search multi-edit-mode",placeholder:(0,b.t)("Search..."),type:"text",value:a,onChange:this.onSearchInputChange}),(0,g.tZ)(Q,{nodes:e[r].nodesFiltered,checked:e[r].checked,expanded:e[r].expanded,onCheck:this.onCheckFilterScope,onExpand:this.onExpandFilterScope,selectedChartId:s}))}renderEditingFiltersName(){const{dashboardFilters:e}=this.props,{activeFilterField:t,checkedFilterFields:i}=this.state,l=[].concat(t||i).map((t=>{const{chartId:i,column:l}=(0,w._)(t);return e[i].labels[l]||l}));return(0,g.tZ)("div",{className:"selected-fields multi-edit-mode"},0===l.length&&(0,b.t)("No filter is selected."),1===l.length&&(0,b.t)("Editing 1 filter:"),l.length>1&&(0,b.t)("Batch editing %d filters:",l.length),(0,g.tZ)("span",{className:"selected-scopes"},l.join(", ")))}render(){const{showSelector:e}=this.state;return(0,g.tZ)(ne,null,(0,g.tZ)(ce,null,(0,g.tZ)("h4",null,(0,b.t)("Configure filter scopes")),e&&this.renderEditingFiltersName()),(0,g.tZ)(oe,{className:"filter-scope-body"},e?(0,g.tZ)(de,{className:"filters-scope-selector"},(0,g.tZ)("div",{className:u()("filter-field-pane multi-edit-mode")},this.renderFilterFieldList()),(0,g.tZ)("div",{className:"filter-scope-pane multi-edit-mode"},this.renderFilterScopeTree())):(0,g.tZ)("div",{className:"warning-message"},(0,b.t)("There are no filters in this dashboard."))),(0,g.tZ)(he,null,(0,g.tZ)(m.Z,{buttonSize:"small",onClick:this.onClose},(0,b.t)("Close")),e&&(0,g.tZ)(m.Z,{buttonSize:"small",buttonStyle:"primary",onClick:this.onSave},(0,b.t)("Save"))))}}pe.propTypes=se;const ue=(0,s.$j)((function({dashboardLayout:e,dashboardFilters:t}){return{dashboardFilters:t,layout:e.present}}),(function(e){return(0,n.DE)({updateDashboardFiltersScope:o.l6,setUnsavedChanges:c.if},e)}))(pe),me=a.iK.div((({theme:{gridUnit:e}})=>({padding:2*e,paddingBottom:3*e})));class ge extends l.PureComponent{constructor(e){super(e),this.modal=void 0,this.modal=l.createRef(),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){var e,t;null==this||null==(e=this.modal)||null==(t=e.current)||null==t.close||t.close()}render(){const e={onCloseModal:this.handleCloseModal};return(0,g.tZ)(r.Z,{ref:this.modal,triggerNode:this.props.triggerNode,modalBody:(0,g.tZ)(me,null,(0,g.tZ)(ue,e)),width:"80%"})}}}}]);
//# sourceMappingURL=462843e5572f39352a56.chunk.js.map