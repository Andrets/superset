"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[3648],{83648:(e,t,a)=>{a.d(t,{p:()=>ne,Z:()=>_e});var n=a(573126),r=a(751995),l=a(61988),o=a(667294),i=a(229487),s=a(294184),d=a.n(s),c=a(835932),u=a(313322),p=a(849576),g=a(64158),h=a(397754),m=a(431069),b=a(49238),f=a(774069),v=a(784101),y=a(860718),x=a(211965);const Z=r.iK.div`
  .bulk-tag-text {
    margin-bottom: ${({theme:e})=>2.5*e.gridUnit}px;
  }
`,w=({show:e,selected:t=[],onHide:a,refreshData:n,resourceName:r,addSuccessToast:i,addDangerToast:s})=>{(0,o.useEffect)((()=>{}),[]);const[d,u]=(0,o.useState)([]);return(0,x.tZ)(f.default,{title:(0,l.t)("Bulk tag"),show:e,onHide:()=>{u([]),a()},footer:(0,x.tZ)("div",null,(0,x.tZ)(c.Z,{buttonStyle:"secondary",onClick:a},(0,l.t)("Cancel")),(0,x.tZ)(c.Z,{buttonStyle:"primary",onClick:async()=>{await m.Z.post({endpoint:"/api/v1/tag/bulk_create",jsonPayload:{tags:d.map((e=>({name:e.value,objects_to_tag:t.map((e=>[r,+e.original.id]))})))}}).then((({json:e={}})=>{const t=e.result.objects_skipped,a=e.result.objects_tagged;t.length>0&&i((0,l.t)("%s items could not be tagged because you don’t have edit permissions to all selected objects.",t.length,r)),i((0,l.t)("Tagged %s %ss",a.length,r))})).catch((e=>{s((0,l.t)("Failed to tag items"))})),n(),a(),u([])}},(0,l.t)("Save")))},(0,x.tZ)(Z,null,(0,x.tZ)("div",{className:"bulk-tag-text"},(0,l.t)("You are adding tags to %s %ss",t.length,r)),(0,x.tZ)(b.lX,null,(0,l.t)("tags")),(0,x.tZ)(v.Z,{ariaLabel:"tags",value:d,options:y.m,onHide:a,onChange:e=>u(e),placeholder:(0,l.t)("Select Tags"),mode:"multiple"})))},k=r.iK.div`
  ${({theme:e,showThumbnails:t})=>`\n    display: grid;\n    grid-gap: ${12*e.gridUnit}px ${4*e.gridUnit}px;\n    grid-template-columns: repeat(auto-fit, 300px);\n    margin-top: ${-6*e.gridUnit}px;\n    padding: ${t?`${8*e.gridUnit+3}px ${9*e.gridUnit}px`:`${8*e.gridUnit+1}px ${9*e.gridUnit}px`};\n  `}
`,$=r.iK.div`
  border: 2px solid transparent;
  &.card-selected {
    border: 2px solid ${({theme:e})=>e.colors.primary.base};
  }
  &.bulk-select {
    cursor: pointer;
  }
`;function S({bulkSelectEnabled:e,loading:t,prepareRow:a,renderCard:n,rows:r,showThumbnails:l}){return n?(0,x.tZ)(k,{showThumbnails:l},t&&0===r.length&&[...new Array(25)].map(((e,a)=>(0,x.tZ)("div",{key:a},n({loading:t})))),r.length>0&&r.map((r=>n?(a(r),(0,x.tZ)($,{className:d()({"card-selected":e&&r.isSelected,"bulk-select":e}),key:r.id,onClick:t=>{return a=t,n=r.toggleRowSelected,void(e&&(a.preventDefault(),a.stopPropagation(),n()));var a,n},role:"none"},n({...r.original,loading:t}))):null))):null}var C=a(468135),_=a(104715),T=a(618446),N=a.n(T),E=a(379521),I=a(535755),F=a(115926),D=a.n(F);const U={encode:e=>void 0===e?void 0:D().encode(e).replace(/%/g,"%25").replace(/&/g,"%26").replace(/\+/g,"%2B").replace(/#/g,"%23"),decode:e=>void 0===e||Array.isArray(e)?void 0:D().decode(e)};class R extends Error{constructor(...e){super(...e),this.name="ListViewError"}}function B(e,t){return e.map((({id:e,urlDisplay:a,operator:n})=>({id:e,urlDisplay:a,operator:n,value:t[a||e]})))}function M(e,t){const a=[],n={};return Object.keys(e).forEach((t=>{const r={id:t,value:e[t]};n[t]=r,a.push(r)})),t.forEach((e=>{const t=e.urlDisplay||e.id,a=n[t];a&&(a.operator=e.operator,a.id=e.id)})),a}var K=a(608272);const z=r.iK.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  width: ${200}px;
`,P=(0,r.iK)(u.Z.Search)`
  color: ${({theme:e})=>e.colors.grayscale.light1};
`,A=(0,r.iK)(_.oc)`
  border-radius: ${({theme:e})=>e.gridUnit}px;
`;function V({Header:e,name:t,initialValue:a,toolTipDescription:n,onSubmit:r},i){const[s,d]=(0,o.useState)(a||""),c=()=>{s&&r(s.trim())};return(0,o.useImperativeHandle)(i,(()=>({clearFilter:()=>{d(""),r("")}}))),(0,x.tZ)(z,null,(0,x.tZ)(b.lX,null,e),n&&(0,x.tZ)(K.Z,{tooltip:n,viewBox:"0 -7 28 28"}),(0,x.tZ)(A,{allowClear:!0,placeholder:(0,l.t)("Type a value"),name:t,value:s,onChange:e=>{d(e.currentTarget.value),""===e.currentTarget.value&&r("")},onPressEnter:c,onBlur:c,prefix:(0,x.tZ)(P,{iconSize:"l"})}))}const O=(0,o.forwardRef)(V),H=r.iK.div`
  display: inline-flex;
  font-size: ${({theme:e})=>e.typography.sizes.s}px;
  align-items: center;
  width: ${200}px;
`;function j({Header:e,name:t,fetchSelects:a,initialValue:n,onSelect:r,selects:i=[]},s){const[d,c]=(0,o.useState)(n),u=e=>{r(e?{label:e.label,value:e.value}:void 0),c(e)},p=()=>{r(void 0,!0),c(void 0)};(0,o.useImperativeHandle)(s,(()=>({clearFilter:()=>{p()}})));const g=(0,o.useMemo)((()=>async(e,t,n)=>{if(a){const r=await a(e,t,n);return{data:r.data,totalCount:r.totalCount}}return{data:[],totalCount:0}}),[a]);return(0,x.tZ)(H,null,a?(0,x.tZ)(v.Z,{allowClear:!0,ariaLabel:"string"==typeof e?e:t||(0,l.t)("Filter"),header:(0,x.tZ)(b.lX,null,e),onChange:u,onClear:p,options:g,placeholder:(0,l.t)("Select or type a value"),showSearch:!0,value:d}):(0,x.tZ)(_.Ph,{allowClear:!0,ariaLabel:"string"==typeof e?e:t||(0,l.t)("Filter"),header:(0,x.tZ)(b.lX,null,e),labelInValue:!0,onChange:u,onClear:p,options:i,placeholder:(0,l.t)("Select or type a value"),showSearch:!0,value:d}))}const L=(0,o.forwardRef)(j);var q=a(730381),X=a.n(q),W=a(662276);const G=r.iK.div`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 360px;
`;function J({Header:e,initialValue:t,onSubmit:a},n){const[r,i]=(0,o.useState)(null!=t?t:null),s=(0,o.useMemo)((()=>!r||Array.isArray(r)&&!r.length?null:[X()(r[0]),X()(r[1])]),[r]);return(0,o.useImperativeHandle)(n,(()=>({clearFilter:()=>{i(null),a([])}}))),(0,x.tZ)(G,null,(0,x.tZ)(b.lX,null,e),(0,x.tZ)(W.S,{placeholder:[(0,l.t)("Start date"),(0,l.t)("End date")],showTime:!0,value:s,onChange:e=>{var t,n,r,l;if(!e)return i(null),void a([]);const o=[null!=(t=null==(n=e[0])?void 0:n.valueOf())?t:0,null!=(r=null==(l=e[1])?void 0:l.valueOf())?r:0];i(o),a(o)}}))}const Y=(0,o.forwardRef)(J);function Q({filters:e,internalFilters:t=[],updateFilterValue:a},n){const r=(0,o.useMemo)((()=>Array.from({length:e.length},(()=>(0,o.createRef)()))),[e.length]);return(0,o.useImperativeHandle)(n,(()=>({clearFilters:()=>{r.forEach((e=>{var t;null==(t=e.current)||null==t.clearFilter||t.clearFilter()}))}}))),(0,x.tZ)(o.Fragment,null,e.map((({Header:e,fetchSelects:n,key:l,id:o,input:i,paginate:s,selects:d,toolTipDescription:c,onFilterUpdate:u},p)=>{var g;const h=null==t||null==(g=t[p])?void 0:g.value;return"select"===i?(0,x.tZ)(L,{ref:r[p],Header:e,fetchSelects:n,initialValue:h,key:l,name:o,onSelect:(e,t)=>{u&&(t||u(e)),a(p,e)},paginate:s,selects:d}):"search"===i&&"string"==typeof e?(0,x.tZ)(O,{ref:r[p],Header:e,initialValue:h,key:l,name:o,toolTipDescription:c,onSubmit:e=>{u&&u(e),a(p,e)}}):"datetime_range"===i?(0,x.tZ)(Y,{ref:r[p],Header:e,initialValue:h,key:l,name:o,onSubmit:e=>a(p,e)}):null})))}const ee=(0,C.b)((0,o.forwardRef)(Q)),te=r.iK.div`
  display: inline-flex;
  font-size: ${({theme:e})=>e.typography.sizes.s}px;
  align-items: center;
  text-align: left;
  width: ${200}px;
`,ae=({initialSort:e,onChange:t,options:a})=>{const n=e&&a.find((({id:t,desc:a})=>t===e[0].id&&a===e[0].desc))||a[0],[r,i]=(0,o.useState)({label:n.label,value:n.value}),s=(0,o.useMemo)((()=>a.map((e=>({label:e.label,value:e.value})))),[a]);return(0,x.tZ)(te,null,(0,x.tZ)(_.Ph,{ariaLabel:(0,l.t)("Sort"),header:(0,x.tZ)(b.lX,null,(0,l.t)("Sort")),labelInValue:!0,onChange:e=>{i(e);const n=a.find((({value:t})=>t===e.value));if(n){const e=[{id:n.id,desc:n.desc}];t(e)}},options:s,showSearch:!0,value:r}))};var ne;!function(e){e.StartsWith="sw",e.EndsWith="ew",e.Contains="ct",e.Equals="eq",e.NotStartsWith="nsw",e.NotEndsWith="new",e.NotContains="nct",e.NotEquals="neq",e.GreaterThan="gt",e.LessThan="lt",e.RelationManyMany="rel_m_m",e.RelationOneMany="rel_o_m",e.TitleOrSlug="title_or_slug",e.NameOrDescription="name_or_description",e.AllText="all_text",e.ChartAllText="chart_all_text",e.DatasetIsNullOrEmpty="dataset_is_null_or_empty",e.Between="between",e.DashboardIsFav="dashboard_is_favorite",e.ChartIsFav="chart_is_favorite",e.ChartIsCertified="chart_is_certified",e.DashboardIsCertified="dashboard_is_certified",e.DatasetIsCertified="dataset_is_certified",e.DashboardHasCreatedBy="dashboard_has_created_by",e.ChartHasCreatedBy="chart_has_created_by",e.DashboardTags="dashboard_tags",e.ChartTags="chart_tags",e.SavedQueryTags="saved_query_tags"}(ne||(ne={}));var re=a(94301),le=a(869386);const oe=r.iK.div`
  ${({theme:e})=>"\n    display: inline-flex;\n    flex-direction: column;\n    align-items: flex-start;\n    width: 300px;\n    position: relative;\n  "}
`,ie=(0,r.iK)(_.oc)`
  ${({theme:e})=>`\n    width: 100%;\n    border-radius: ${e.gridUnit}px;\n  `}
`,se=r.iK.div`
  ${({theme:e})=>`\n    position: absolute;\n    top: calc(100% + ${e.gridUnit}px);\n    left: 0;\n    width: min(800px, 50vw);\n    min-width: 500px;\n    max-width: 90vw;\n    background: ${e.colors.grayscale.light5};\n    border: 1px solid ${e.colors.grayscale.light2};\n    border-radius: ${e.borderRadius}px;\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n    max-height: min(600px, 50vh);\n    overflow-y: auto;\n    z-index: 1000;\n  `}
`,de=r.iK.div`
  ${({theme:e})=>`\n    &:not(:last-child) {\n      border-bottom: 1px solid ${e.colors.grayscale.light3};\n    }\n  `}
`,ce=r.iK.div`
  ${({theme:e,isExpanded:t})=>`\n    padding: ${2*e.gridUnit}px ${3*e.gridUnit}px;\n    font-weight: ${e.typography.weights.bold};\n    font-size: ${e.typography.sizes.s}px;\n    color: ${e.colors.grayscale.base};\n    background: ${e.colors.grayscale.light4};\n    text-transform: uppercase;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    user-select: none;\n    transition: background 0.2s;\n    \n    &:hover {\n      background: ${e.colors.grayscale.light3};\n    }\n    \n    .group-icon {\n      margin-right: ${e.gridUnit}px;\n      font-size: ${e.typography.sizes.m}px;\n    }\n    \n    .group-title-text {\n      flex: 1;\n      display: flex;\n      align-items: center;\n      gap: ${e.gridUnit}px;\n    }\n    \n    .group-count {\n      color: ${e.colors.grayscale.light1};\n      font-weight: ${e.typography.weights.normal};\n    }\n    \n    .expand-icon {\n      transition: transform 0.2s;\n      transform: rotate(${t?"90deg":"0deg"});\n      color: ${e.colors.grayscale.light1};\n    }\n  `}
`,ue=r.iK.div`
  ${({isExpanded:e})=>`\n    max-height: ${e?"1000px":"0"};\n    overflow: hidden;\n    transition: max-height 0.3s ease-out;\n  `}
`,pe=r.iK.div`
  ${({theme:e,hasThumbnail:t})=>`\n    padding: ${2*e.gridUnit}px ${3*e.gridUnit}px;\n    cursor: pointer;\n    transition: background 0.2s;\n    display: flex;\n    align-items: flex-start;\n    gap: ${3*e.gridUnit}px;\n    \n    &:hover {\n      background: ${e.colors.primary.light5};\n    }\n    \n    .result-thumbnail {\n      flex-shrink: 0;\n      width: 120px;\n      height: 68px;\n      border-radius: ${e.borderRadius}px;\n      overflow: hidden;\n      background: ${e.colors.grayscale.light3};\n      border: 1px solid ${e.colors.grayscale.light2};\n      \n      img {\n        width: 100%;\n        height: 100%;\n        object-fit: cover;\n      }\n    }\n    \n    .result-content {\n      flex: 1;\n      min-width: 0;\n      ${t?"":"\n        display: flex;\n        flex-direction: column;\n      "}\n    }\n    \n    .result-title {\n      font-size: ${e.typography.sizes.m}px;\n      font-weight: ${e.typography.weights.medium};\n      color: ${e.colors.grayscale.dark2};\n      margin-bottom: ${1.5*e.gridUnit}px;\n    }\n    \n    .result-path {\n      font-size: ${e.typography.sizes.s}px;\n      color: ${e.colors.grayscale.base};\n      font-weight: ${e.typography.weights.normal};\n      line-height: 1.5;\n    }\n  `}
`,ge=r.iK.div`
  ${({theme:e})=>`\n    padding: ${4*e.gridUnit}px;\n    text-align: center;\n    color: ${e.colors.grayscale.light1};\n  `}
`,he=r.iK.div`
  ${({theme:e})=>`\n    padding: ${2*e.gridUnit}px ${3*e.gridUnit}px;\n    background: ${e.colors.grayscale.light4};\n    border-top: 1px solid ${e.colors.grayscale.light3};\n    color: ${e.colors.grayscale.dark1};\n    font-size: ${e.typography.sizes.s}px;\n    text-align: center;\n  `}
`,me=30;function be({books:e,onSelect:t,filters:a,treeFilters:n,showAllDashboards:r}){const[i,s]=(0,o.useState)(""),[d,c]=(0,o.useState)(!1),[p,g]=(0,o.useState)(new Set),h=(0,o.useRef)(null),m=(0,o.useMemo)((()=>{var e;if(r)return!0;const t=null==a?void 0:a.find((e=>"dashboard_title"===e.id));if(null!=t&&t.value)return!0;const l=null==a?void 0:a.find((e=>"id"===e.id&&"favorite"===e.urlDisplay));if(void 0!==(null==l?void 0:l.value))return!0;const o=null==n?void 0:n.find((e=>"book_filter"===e.id)),i=void 0!==(null==o||null==(e=o.value)?void 0:e.value)?o.value.value:null==o?void 0:o.value;return!(!i||"all_books"===i||"all_dashboards"===i)}),[a,n,r]);(0,o.useEffect)((()=>{m&&(s(""),c(!1))}),[m]);const f=(0,o.useMemo)((()=>{const t=[];return e.forEach((e=>{t.push({type:"book",item:e,path:e.name,bookId:e.id}),e.chapters.forEach((a=>{var n;t.push({type:"chapter",item:a,path:`${e.name} → ${a.name}`,bookId:e.id,chapterId:a.id}),null==(n=a.dashboards)||n.forEach((n=>{t.push({type:"dashboard",item:n,path:`${e.name} → ${a.name} → ${n.dashboard_title}`,bookId:e.id,chapterId:a.id})}))}))})),t}),[e]),v=(0,o.useMemo)((()=>new le.Z(f,{keys:[{name:"item.name",weight:2},{name:"item.dashboard_title",weight:2}],threshold:.5,minMatchCharLength:2,includeMatches:!0})),[f]),y=(0,o.useMemo)((()=>!i||i.length<2?[]:v.search(i).filter((e=>{const t=e.item,a=e.matches||[];for(const e of a){const a=Array.isArray(e.key)?e.key.join("."):String(e.key);if(("book"===t.type||"chapter"===t.type)&&"item.name"===a)return!0;if("dashboard"===t.type&&"item.dashboard_title"===a)return!0}return!1})).map((e=>e.item))),[i,v]),Z=(0,o.useMemo)((()=>{const e=y.filter((e=>"dashboard"===e.type)),t=y.filter((e=>"book"===e.type)),a=y.filter((e=>"chapter"===e.type));return{dashboards:e.slice(0,me),books:t.slice(0,me),chapters:a.slice(0,me),totalDashboards:e.length,totalBooks:t.length,totalChapters:a.length}}),[y]);(0,o.useEffect)((()=>{const e=[Z.totalDashboards>0,Z.totalBooks>0,Z.totalChapters>0].filter(Boolean).length;if(1===e){const e=new Set;Z.totalDashboards>0?e.add("dashboards"):Z.totalBooks>0?e.add("books"):Z.totalChapters>0&&e.add("chapters"),g(e)}else 0===e&&g(new Set)}),[Z]),(0,o.useEffect)((()=>{const e=e=>{h.current&&!h.current.contains(e.target)&&c(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)}),[]);const w=e=>{t(e),s(""),c(!1)},k=e=>{g((t=>{const a=new Set(t);return a.has(e)?a.delete(e):a.add(e),a}))},$=e=>{switch(e){case"dashboard":return"📊";case"book":return"📚";case"chapter":return"📖";default:return""}},S=e=>{switch(e){case"dashboard":return(0,l.t)("Dashboards");case"book":return(0,l.t)("Книги");case"chapter":return(0,l.t)("Главы");default:return""}};return(0,x.tZ)(oe,{ref:h},(0,x.tZ)(b.lX,null,(0,l.t)("Поиск")),(0,x.tZ)(ie,{allowClear:!0,placeholder:m?(0,l.t)("Очистите фильтры для поиска"):(0,l.t)("Введите значение"),value:i,disabled:m,prefix:(0,x.tZ)(u.Z.Search,{iconSize:"l"}),onChange:e=>{if(!m){const t=e.target.value;s(t),c(!!t)}},onFocus:()=>{!m&&i&&c(!0)}}),d&&i.length>=2&&!m&&(0,x.tZ)(se,null,0===y.length?(0,x.tZ)(ge,null,(0,l.t)("No results found")):(0,x.tZ)(o.Fragment,null,Z.dashboards.length>0&&(0,x.tZ)(de,null,(0,x.tZ)(ce,{isExpanded:p.has("dashboards"),onClick:()=>k("dashboards"),role:"button",tabIndex:0,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),k("dashboards"))}},(0,x.tZ)("div",{className:"group-title-text"},(0,x.tZ)("span",{className:"group-icon"},$("dashboard")),(0,x.tZ)("span",null,S("dashboard")),(0,x.tZ)("span",{className:"group-count"},"(",Z.totalDashboards,")")),(0,x.tZ)(u.Z.RightOutlined,{className:"expand-icon",iconSize:"s"})),(0,x.tZ)(ue,{isExpanded:p.has("dashboards")},Z.dashboards.map(((e,t)=>{const a=e.item,n=!(!a.dashboard_image_url&&!a.thumbnail_url);return(0,x.tZ)(pe,{key:`dashboard-${t}`,hasThumbnail:n,onClick:()=>w(e)},n&&(0,x.tZ)("div",{className:"result-thumbnail"},(0,x.tZ)("img",{src:a.dashboard_image_url||a.thumbnail_url,alt:a.dashboard_title,onError:e=>{e.target.src="/static/assets/images/dashboard-card-fallback.svg"}})),(0,x.tZ)("div",{className:"result-content"},(0,x.tZ)("div",{className:"result-title"},a.dashboard_title),(0,x.tZ)("div",{className:"result-path"},e.path)))})),Z.totalDashboards>me&&(0,x.tZ)(he,null,(0,l.t)("Показано %s из %s. Уточните поиск для просмотра всех результатов.",me,Z.totalDashboards)))),Z.books.length>0&&(0,x.tZ)(de,null,(0,x.tZ)(ce,{isExpanded:p.has("books"),onClick:()=>k("books"),role:"button",tabIndex:0,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),k("books"))}},(0,x.tZ)("div",{className:"group-title-text"},(0,x.tZ)("span",{className:"group-icon"},$("book")),(0,x.tZ)("span",null,S("book")),(0,x.tZ)("span",{className:"group-count"},"(",Z.totalBooks,")")),(0,x.tZ)(u.Z.RightOutlined,{className:"expand-icon",iconSize:"s"})),(0,x.tZ)(ue,{isExpanded:p.has("books")},Z.books.map(((e,t)=>(0,x.tZ)(pe,{key:`book-${t}`,hasThumbnail:!1,onClick:()=>w(e)},(0,x.tZ)("div",{className:"result-content"},(0,x.tZ)("div",{className:"result-title"},e.item.name))))),Z.totalBooks>me&&(0,x.tZ)(he,null,(0,l.t)("Показано %s из %s. Уточните поиск для просмотра всех результатов.",me,Z.totalBooks)))),Z.chapters.length>0&&(0,x.tZ)(de,null,(0,x.tZ)(ce,{isExpanded:p.has("chapters"),onClick:()=>k("chapters"),role:"button",tabIndex:0,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),k("chapters"))}},(0,x.tZ)("div",{className:"group-title-text"},(0,x.tZ)("span",{className:"group-icon"},$("chapter")),(0,x.tZ)("span",null,S("chapter")),(0,x.tZ)("span",{className:"group-count"},"(",Z.totalChapters,")")),(0,x.tZ)(u.Z.RightOutlined,{className:"expand-icon",iconSize:"s"})),(0,x.tZ)(ue,{isExpanded:p.has("chapters")},Z.chapters.map(((e,t)=>(0,x.tZ)(pe,{key:`chapter-${t}`,hasThumbnail:!1,onClick:()=>w(e)},(0,x.tZ)("div",{className:"result-content"},(0,x.tZ)("div",{className:"result-title"},e.item.name),(0,x.tZ)("div",{className:"result-path"},e.path))))),Z.totalChapters>me&&(0,x.tZ)(he,null,(0,l.t)("Показано %s из %s. Уточните поиск для просмотра всех результатов.",me,Z.totalChapters)))))))}const fe=r.iK.div`
  text-align: center;

  .superset-list-view {
    text-align: left;
    border-radius: 4px 0;
    margin: 0 ${({theme:e})=>4*e.gridUnit}px;

    .header {
      display: flex;
      padding-bottom: ${({theme:e})=>4*e.gridUnit}px;

      & .controls {
        display: flex;
        flex-wrap: wrap;
        column-gap: ${({theme:e})=>6*e.gridUnit}px;
        row-gap: ${({theme:e})=>4*e.gridUnit}px;
      }
    }

    .body.empty table {
      margin-bottom: 0;
    }

    .body {
      overflow-x: auto;
    }

    .ant-empty {
      .ant-empty-image {
        height: auto;
      }
    }
  }

  .pagination-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: ${({theme:e})=>4*e.gridUnit}px;
  }

  .row-count-container {
    margin-top: ${({theme:e})=>2*e.gridUnit}px;
    color: ${({theme:e})=>e.colors.grayscale.base};
  }
`,ve=(0,r.iK)(i.Z)`
  ${({theme:e})=>`\n    border-radius: 0;\n    margin-bottom: 0;\n    color: ${e.colors.grayscale.dark1};\n    background-color: ${e.colors.primary.light4};\n\n    .selectedCopy {\n      display: inline-block;\n      padding: ${2*e.gridUnit}px 0;\n    }\n\n    .deselect-all, .tag-btn {\n      color: ${e.colors.primary.base};\n      margin-left: ${4*e.gridUnit}px;\n    }\n\n    .divider {\n      margin: ${2*-e.gridUnit}px 0 ${2*-e.gridUnit}px ${4*e.gridUnit}px;\n      width: 1px;\n      height: ${8*e.gridUnit}px;\n      box-shadow: inset -1px 0px 0px ${e.colors.grayscale.light2};\n      display: inline-flex;\n      vertical-align: middle;\n      position: relative;\n    }\n\n    .ant-alert-close-icon {\n      margin-top: ${1.5*e.gridUnit}px;\n    }\n  `}
`,ye=(0,r.iK)(c.Z)`
  align-self: flex-end;
`,xe=(0,r.iK)(u.Z.ExpandAll)`
  color: ${({theme:e})=>e.colors.grayscale.light1};
  cursor: pointer;
  &:hover {
    color: ${({theme:e})=>e.colors.primary.base};
  }
`,Ze=(0,r.iK)(u.Z.CollapseAll)`
  color: ${({theme:e})=>e.colors.grayscale.light1};
  cursor: pointer;
  &:hover {
    color: ${({theme:e})=>e.colors.primary.base};
  }
`,we=r.iK.div`
  display: flex;
  align-items: center;
  align-self: flex-end;
  gap: ${({theme:e})=>2*e.gridUnit}px;
  margin-bottom: ${({theme:e})=>1.1*e.gridUnit}px;
`,ke={Cell:({row:e})=>(0,x.tZ)(p.Z,(0,n.Z)({},e.getToggleRowSelectedProps(),{id:e.id})),Header:({getToggleAllRowsSelectedProps:e})=>(0,x.tZ)(p.Z,(0,n.Z)({},e(),{id:"header-toggle-all"})),id:"selection",size:"sm"},$e=r.iK.div`
  padding-right: ${({theme:e})=>4*e.gridUnit}px;
  margin-top: ${({theme:e})=>5*e.gridUnit+1}px;
  white-space: nowrap;
  display: inline-block;

  .toggle-button {
    display: inline-block;
    border-radius: ${({theme:e})=>e.gridUnit/2}px;
    padding: ${({theme:e})=>e.gridUnit}px;
    padding-bottom: ${({theme:e})=>.5*e.gridUnit}px;

    &:not(:last-child) {
      margin-right: ${({theme:e})=>2*e.gridUnit}px;
    }
  }

  .active {
    background-color: ${({theme:e})=>e.colors.grayscale.base};
    svg {
      color: ${({theme:e})=>e.colors.grayscale.light5};
    }
  }
`,Se=r.iK.div`
  padding: ${({theme:e})=>40*e.gridUnit}px 0;

  &.table {
    background: ${({theme:e})=>e.colors.grayscale.light5};
  }
`,Ce=({mode:e,setMode:t,showTreeView:a=!1})=>(0,x.tZ)($e,null,a&&(0,x.tZ)("div",{role:"button",tabIndex:0,onClick:e=>{e.currentTarget.blur(),t("tree")},className:d()("toggle-button",{active:"tree"===e})},(0,x.tZ)(u.Z.Layers,null)),(0,x.tZ)("div",{role:"button",tabIndex:0,onClick:e=>{e.currentTarget.blur(),t("card")},className:d()("toggle-button",{active:"card"===e})},(0,x.tZ)(u.Z.CardView,null)),(0,x.tZ)("div",{role:"button",tabIndex:0,onClick:e=>{e.currentTarget.blur(),t("table")},className:d()("toggle-button",{active:"table"===e})},(0,x.tZ)(u.Z.ListView,null))),_e=function({columns:e,data:t,count:a,pageSize:r,fetchData:i,refreshData:s,loading:d,initialSort:u=[],className:p="",filters:m=[],treeFilters:b=[],bulkActions:f=[],bulkSelectEnabled:v=!1,disableBulkSelect:y=(()=>{}),renderBulkSelectCopy:Z=(e=>(0,l.t)("%s Selected",e.length)),renderCard:k,renderTree:$,showThumbnails:C,cardSortSelectOptions:_,defaultViewMode:T="card",highlightRowId:F,emptyState:D,columnsForWrapText:K,enableBulkTag:z=!1,bulkTagResourceName:P,addSuccessToast:A,addDangerToast:V,ordersInfo:O,treeSelectedDashboards:H=[],onViewModeChange:j,treeData:L,treeSearchSelectRef:q}){const{getTableProps:X,getTableBodyProps:W,headerGroups:G,rows:J,prepareRow:Y,pageCount:Q=1,gotoPage:te,applyFilterValue:le,setSortBy:oe,selectedFlatRows:ie,toggleAllRowsSelected:se,setViewMode:de,state:{pageIndex:ce,pageSize:ue,internalFilters:pe,sortBy:ge,viewMode:he},query:me}=function({fetchData:e,columns:t,data:a,count:n,initialPageSize:r,initialFilters:l=[],initialSort:i=[],bulkSelectMode:s=!1,bulkSelectColumnConfig:d,renderCard:c=!1,defaultViewMode:u="card",ordersInfo:p}){const[g,h]=(0,I.Kx)({filters:U,pageIndex:I.yz,sortColumn:I.Zp,sortOrder:I.Zp,viewMode:I.Zp}),m=(0,o.useMemo)((()=>g.sortColumn&&g.sortOrder?[{id:g.sortColumn,desc:"desc"===g.sortOrder}]:i),[i,g.sortColumn,g.sortOrder]),b={filters:g.filters?M(g.filters,l):[],pageIndex:g.pageIndex||0,pageSize:r,sortBy:m},[f,v]=(0,o.useState)(g.viewMode||(c?u:"table")),y=(0,o.useMemo)((()=>{const e=t.map((e=>({...e,filter:"exact"})));return s?[d,...e]:e}),[s,t]),{getTableProps:x,getTableBodyProps:Z,headerGroups:w,rows:k,prepareRow:$,canPreviousPage:S,canNextPage:C,pageCount:_,gotoPage:T,setAllFilters:F,setSortBy:D,selectedFlatRows:R,toggleAllRowsSelected:K,state:{pageIndex:z,pageSize:P,sortBy:A,filters:V}}=(0,E.useTable)({columns:y,count:n,data:a,disableFilters:!0,disableSortRemove:!0,initialState:b,manualFilters:!0,manualPagination:!0,manualSortBy:!0,autoResetFilters:!1,pageCount:Math.ceil(n/r)},E.useFilters,E.useSortBy,E.usePagination,E.useRowState,E.useRowSelect),[O,H]=(0,o.useState)(g.filters&&l.length?B(l,g.filters):[]);return(0,o.useEffect)((()=>{l.length&&H(B(l,g.filters?g.filters:{}))}),[l]),(0,o.useEffect)((()=>{if(!p||null!=p&&p.isOrdersLoaded){const t={};O.forEach((e=>{if(void 0!==e.value&&("string"!=typeof e.value||e.value.length>0)){const a=e.urlDisplay||e.id;t[a]=e.value}}));const a={filters:Object.keys(t).length?t:void 0,pageIndex:z};A[0]&&(a.sortColumn=A[0].id,a.sortOrder=A[0].desc?"desc":"asc"),c&&(a.viewMode=f);const n=void 0!==g.pageIndex&&a.pageIndex!==g.pageIndex?"push":"replace";h(a,n),e({pageIndex:z,pageSize:P,sortBy:A,filters:V,orderId:null==p?void 0:p.selectedOrderId})}}),[e,z,P,A,V,p]),(0,o.useEffect)((()=>{N()(b.pageIndex,z)||T(b.pageIndex)}),[g]),{canNextPage:C,canPreviousPage:S,getTableBodyProps:Z,getTableProps:x,gotoPage:T,headerGroups:w,pageCount:_,prepareRow:$,rows:k,selectedFlatRows:R,setAllFilters:F,setSortBy:D,state:{pageIndex:z,pageSize:P,sortBy:A,filters:V,internalFilters:O,viewMode:f},toggleAllRowsSelected:K,applyFilterValue:(e,t)=>{H((a=>{if(a[e].value===t)return a;const n={...a[e],value:t},r=function(e,t,a){const n=e.find(((e,a)=>t===a));return[...e.slice(0,t),{...n,...a},...e.slice(t+1)]}(a,e,n);return F(r.filter((e=>!(void 0===e.value||Array.isArray(e.value)&&!e.value.length))).map((({value:e,operator:t,id:a})=>"between"===t&&Array.isArray(e)?[{value:e[0],operator:"gt",id:a},{value:e[1],operator:"lt",id:a}]:{value:e,operator:t,id:a})).flat()),T(0),r}))},setViewMode:v,query:g}}({bulkSelectColumnConfig:ke,bulkSelectMode:v&&Boolean(f.length),columns:e,count:a,data:t,fetchData:i,initialPageSize:r,initialSort:u,initialFilters:m,renderCard:Boolean(k),defaultViewMode:T,ordersInfo:O}),$e=P&&z,_e=Boolean(m.length);(0,o.useEffect)((()=>{j&&j(he),"tree"===he&&se(!1)}),[he,j,se]);const Te="tree"===he&&H.length>0?H.map((e=>({original:e}))):ie;if(_e){const t=e.reduce(((e,t)=>({...e,[t.id||t.accessor]:!0})),{});m.forEach((e=>{if(!t[e.id])throw new R(`Invalid filter config, ${e.id} is not present in columns`)}))}const Ne=(0,o.useRef)(null),Ee=(0,o.useRef)(null),Ie=(0,o.useRef)(null),Fe=(0,o.useRef)(null),De=(0,o.useRef)(null),Ue=(0,o.useCallback)((()=>{var e,t;me.filters&&(null==(e=Ne.current)||e.clearFilters(),null==(t=Ee.current)||t.clearFilters())}),[me.filters]),Re=(0,o.useCallback)((()=>{null==Ie.current||Ie.current()}),[]),Be=(0,o.useCallback)((()=>{null==Fe.current||Fe.current()}),[]),Me=(0,o.useCallback)((()=>{const e=b.findIndex((e=>"book_filter"===e.id));var t;e>=0&&(Pe((t=>{const a=[...t];return a[e]={...a[e],value:void 0},a})),null==(t=Ee.current)||t.clearFilters())}),[b]),Ke=Boolean(k),[ze,Pe]=(0,o.useState)(b.map((e=>({id:e.id,operator:e.operator||ne.Equals,value:void 0})))),Ae=(0,o.useCallback)(((e,t)=>{Pe((a=>{const n=[...a];return n[e]={...n[e],value:t},n}))}),[]),[Ve,Oe]=(0,o.useState)(!1),[He,je]=(0,o.useState)(!1);return(0,o.useEffect)((()=>{v||se(!1)}),[v,se]),(0,o.useEffect)((()=>{!d&&ce>Q-1&&Q>0&&te(0)}),[te,d,Q,ce]),(0,x.tZ)(fe,null,$e&&(0,x.tZ)(w,{show:Ve,selected:Te,refreshData:s,resourceName:P,addSuccessToast:A,addDangerToast:V,onHide:()=>Oe(!1)}),(0,x.tZ)("div",{className:`superset-list-view ${p}`},(0,x.tZ)("div",{className:"header"},Ke&&(0,x.tZ)(Ce,{mode:he,setMode:de,showTreeView:!!$}),(0,x.tZ)("div",{className:"controls"},"tree"===he&&(null==L?void 0:L.books)&&(null==q?void 0:q.current)&&(0,x.tZ)(be,{books:L.books,onSelect:q.current,filters:pe,treeFilters:ze,showAllDashboards:He}),_e&&(0,x.tZ)(ee,{ref:Ne,filters:m,internalFilters:pe,updateFilterValue:le}),"tree"===he&&b.length>0&&(0,x.tZ)(o.Fragment,null,(0,x.tZ)("div",{style:{opacity:He?.5:1,pointerEvents:He?"none":"auto"}},(0,x.tZ)(ee,{ref:Ee,filters:b,internalFilters:ze,updateFilterValue:Ae})),(0,x.tZ)(ye,{buttonStyle:He?"primary":"default",onClick:()=>je(!He)},(0,l.t)("Все дашборды")),(0,x.tZ)(we,null,(0,x.tZ)(xe,{role:"button",tabIndex:0,onClick:Re,title:(0,l.t)("Развернуть все"),onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),Re())}}),(0,x.tZ)(Ze,{role:"button",tabIndex:0,onClick:Be,title:(0,l.t)("Свернуть все"),onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),Be())}}))),"card"===he&&_&&(0,x.tZ)(ae,{initialSort:ge,onChange:e=>oe(e),options:_}))),(0,x.tZ)("div",{className:"body "+(0===J.length?"empty":"")},v&&(0,x.tZ)(ve,{type:"info",closable:!0,showIcon:!1,onClose:y,message:(0,x.tZ)(o.Fragment,null,(0,x.tZ)("div",{className:"selectedCopy"},Z(Te)),Boolean(Te.length)&&(0,x.tZ)(o.Fragment,null,(0,x.tZ)("span",{role:"button",tabIndex:0,className:"deselect-all",onClick:()=>{"tree"===he?null==De.current||De.current():se(!1)}},(0,l.t)("Deselect all")),(0,x.tZ)("div",{className:"divider"}),f.map((e=>(0,x.tZ)(c.Z,{key:e.key,buttonStyle:e.type,cta:!0,onClick:()=>e.onSelect(Te.map((e=>e.original)))},e.name))),z&&(0,x.tZ)("span",{role:"button",tabIndex:0,className:"tag-btn",onClick:()=>Oe(!0)},(0,l.t)("Add Tag"))))}),"card"===he&&(0,x.tZ)(S,{bulkSelectEnabled:v,prepareRow:Y,renderCard:k,rows:J,loading:d,showThumbnails:C}),"table"===he&&(0,x.tZ)(h.Z,{getTableProps:X,getTableBodyProps:W,prepareRow:Y,headerGroups:G,rows:J,columns:e,loading:d,highlightRowId:F,columnsForWrapText:K}),"tree"===he&&$&&$(pe,ze,He,Ie,Fe,De,Me),!d&&0===J.length&&(0,x.tZ)(Se,{className:he},me.filters?(0,x.tZ)(re.XJ,{title:(0,l.t)("No results match your filter criteria"),description:(0,l.t)("Try different criteria to display results."),image:"filter-results.svg",buttonAction:()=>Ue(),buttonText:(0,l.t)("clear all filters")}):(0,x.tZ)(re.XJ,(0,n.Z)({},D,{title:(null==D?void 0:D.title)||(0,l.t)("No Data"),image:(null==D?void 0:D.image)||"filter-results.svg"}))))),J.length>0&&"tree"!==he&&(0,x.tZ)("div",{className:"pagination-container"},(0,x.tZ)(g.Z,{totalPages:Q||0,currentPage:Q&&ce<Q?ce+1:0,onChange:e=>te(e-1),hideFirstAndLastPageLinks:!0}),(0,x.tZ)("div",{className:"row-count-container"},!d&&(0,l.t)("%s-%s of %s",ue*ce+(J.length&&1),ue*ce+J.length,a))))}},860718:(e,t,a)=>{a.d(t,{m:()=>p});var n=a(431069),r=a(61988),l=a(115926),o=a.n(l),i=a(165108),s=a(998286);const d=new Map,c=(0,i.g)(n.Z.get,d,(({endpoint:e})=>e||"")),u=e=>({value:e.name,label:e.name,key:e.id}),p=async(e,t,a)=>{const n="name",l=o().encode({filters:[{col:n,opr:"ct",value:e},{col:"type",opr:"custom_tag",value:!0}],page:t,page_size:a,order_column:n,order_direction:"asc"});return c({endpoint:`/api/v1/tag/?q=${l}`}).then((e=>({data:e.json.result.map(u),totalCount:e.json.count}))).catch((async e=>{const t=(({error:e,message:t})=>{let a=t||e||(0,r.t)("An error has occurred");return"Forbidden"===t&&(a=(0,r.t)("You do not have permission to read tags")),a})(await(0,s.O$)(e));throw new Error(t)}))}},165108:(e,t,a)=>{a.d(t,{g:()=>n});const n=(e,t,a=((...e)=>JSON.stringify([...e])))=>(...n)=>{const r=a(...n);if(t.has(r))return t.get(r);const l=e(...n);return t.set(r,l),l}}}]);
//# sourceMappingURL=f7ba9523fa6890084992.chunk.js.map