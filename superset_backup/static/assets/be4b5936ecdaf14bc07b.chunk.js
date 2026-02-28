"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[6284],{737921:(e,t,a)=>{a.d(t,{Z:()=>l});var r=a(573126),n=a(211965),i=(a(667294),a(104715)),o=a(751995);function l(e){const t=(0,o.Fg)(),{colors:a,transitionTiming:l}=t,{type:s="default",onClick:d,children:c,...u}=e,{alert:m,primary:h,secondary:g,grayscale:p,success:b,warning:y,error:v,info:Z}=a;let x=p.light3,f=d?h.light2:p.light3,k=d?p.light2:"transparent",$=d?h.light1:"transparent",w=p.dark1;if("default"!==s){let e;w=p.light4,"alert"===s?(w=p.dark1,e=m):e="success"===s?b:"warning"===s?y:"danger"===s?v:"info"===s?Z:"secondary"===s?g:h,x=e.base,f=d?e.dark1:e.base,k=d?e.dark1:"transparent",$=d?e.dark2:"transparent"}return(0,n.tZ)(i.Vp,(0,r.Z)({onClick:d},u,{css:(0,n.iv)({transition:`background-color ${l}s`,whiteSpace:"nowrap",cursor:d?"pointer":"default",overflow:"hidden",textOverflow:"ellipsis",backgroundColor:x,borderColor:k,borderRadius:21,padding:"0.35em 0.8em",lineHeight:1,color:w,maxWidth:"100%","&:hover":{backgroundColor:f,borderColor:$,opacity:1}},"","")}),c)}},586074:(e,t,a)=>{a.d(t,{Z:()=>f});var r=a(23279),n=a.n(r),i=a(667294),o=a(616550),l=a(473727),s=a(751995),d=a(211965),c=a(61988),u=a(294184),m=a.n(u),h=a(358593),g=a(104715),p=a(683862),b=a(835932),y=a(313322);const v=s.iK.div`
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
`,Z=e=>d.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:x}=p.MainNav,f=e=>{var t,a,r;const[s,u]=(0,i.useState)("horizontal"),[f,k]=(0,i.useState)("nav-right");let $=!0;try{(0,o.k6)()}catch(e){$=!1}return(0,i.useEffect)((()=>{function t(){window.innerWidth<=767?u("inline"):u("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?k("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&k("nav-right-collapse")}t();const a=n()(t,10);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)}),[e.buttons]),(0,d.tZ)(v,null,(0,d.tZ)(g.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(p.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||$)&&t.usesRouter?(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(p.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:m()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:f},(0,d.tZ)(p.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(a=e.dropDownLinks)?void 0:a.map(((e,t)=>{var a;return(0,d.tZ)(x,{key:t,title:e.label,icon:(0,d.tZ)(y.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(a=e.childs)?void 0:a.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(p.MainNav.Item,{key:e.label,css:Z},(0,d.tZ)(h.u,{placement:"top",title:(0,c.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(p.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(r=e.buttons)?void 0:r.map(((e,t)=>(0,d.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},436444:(e,t,a)=>{a.r(t),a.d(t,{default:()=>P});var r=a(667294),n=a(616550),i=a(473727),o=a(751995),l=a(61988),s=a(431069),d=a(343716),c=a(730381),u=a.n(c),m=a(440768),h=a(414114),g=a(34858),p=a(737921),b=a(586074),y=a(799299),v=a(933726),Z=a(83648),x=a(358593),f=a(242110),k=a(833743),$=a(600120),w=a(427600),S=a(400012),C=a(313322),q=a(774069),T=a(294184),U=a.n(T),z=a(835932),H=a(106189),D=a(286185),N=a(211965);const L=o.iK.div`
  color: ${({theme:e})=>e.colors.secondary.light2};
  font-size: ${({theme:e})=>e.typography.sizes.s}px;
  margin-bottom: 0;
  text-transform: uppercase;
`,R=o.iK.div`
  color: ${({theme:e})=>e.colors.grayscale.dark2};
  font-size: ${({theme:e})=>e.typography.sizes.m}px;
  padding: 4px 0 24px 0;
`,K=o.iK.div`
  margin: 0 0 ${({theme:e})=>6*e.gridUnit}px 0;
`,M=o.iK.div`
  display: inline;
  font-size: ${({theme:e})=>e.typography.sizes.s}px;
  padding: ${({theme:e})=>2*e.gridUnit}px
    ${({theme:e})=>4*e.gridUnit}px;
  margin-right: ${({theme:e})=>4*e.gridUnit}px;
  color: ${({theme:e})=>e.colors.secondary.dark1};

  &.active,
  &:focus,
  &:hover {
    background: ${({theme:e})=>e.colors.secondary.light4};
    border-bottom: none;
    border-radius: ${({theme:e})=>e.borderRadius}px;
    margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
  }

  &:hover:not(.active) {
    background: ${({theme:e})=>e.colors.secondary.light5};
  }
`,F=(0,o.iK)(q.default)`
  .ant-modal-body {
    padding: ${({theme:e})=>6*e.gridUnit}px;
  }

  pre {
    font-size: ${({theme:e})=>e.typography.sizes.xs}px;
    font-weight: ${({theme:e})=>e.typography.weights.normal};
    line-height: ${({theme:e})=>e.typography.sizes.l}px;
    height: 375px;
    border: none;
  }
`,I=(0,h.ZP)((function({onHide:e,openInSqlLab:t,queries:a,query:n,fetchData:i,show:o,addDangerToast:s,addSuccessToast:d}){const{handleKeyPress:c,handleDataChange:u,disablePrevious:m,disableNext:h}=(0,D.Z)({queries:a,currentQueryId:n.id,fetchData:i}),[g,p]=(0,r.useState)("user"),{id:b,sql:y,executed_sql:v}=n;return(0,N.tZ)("div",{role:"none",onKeyUp:c},(0,N.tZ)(F,{onHide:e,show:o,title:(0,l.t)("Query preview"),footer:(0,N.tZ)(r.Fragment,null,(0,N.tZ)(z.Z,{key:"previous-query",disabled:m,onClick:()=>u(!0)},(0,l.t)("Previous")),(0,N.tZ)(z.Z,{key:"next-query",disabled:h,onClick:()=>u(!1)},(0,l.t)("Next")),(0,N.tZ)(z.Z,{key:"open-in-sql-lab",buttonStyle:"primary",onClick:()=>t(b)},(0,l.t)("Open in SQL Lab")))},(0,N.tZ)(L,null,(0,l.t)("Tab name")),(0,N.tZ)(R,null,n.tab_name),(0,N.tZ)(K,null,(0,N.tZ)(M,{role:"button",className:U()({active:"user"===g}),onClick:()=>p("user")},(0,l.t)("User query")),(0,N.tZ)(M,{role:"button",className:U()({active:"executed"===g}),onClick:()=>p("executed")},(0,l.t)("Executed query"))),(0,N.tZ)(H.Z,{addDangerToast:s,addSuccessToast:d,language:"sql"},("user"===g?y:v)||"")))}));var J=a(672570),A=a(83379);const O=(0,o.iK)(Z.Z)`
  table .table-cell {
    vertical-align: top;
  }
`;f.Z.registerLanguage("sql",k.Z);const _=(0,o.iK)(f.Z)`
  height: ${({theme:e})=>26*e.gridUnit}px;
  overflow: hidden !important; /* needed to override inline styles */
  text-overflow: ellipsis;
  white-space: nowrap;
`,Q=o.iK.div`
  .count {
    margin-left: 5px;
    color: ${({theme:e})=>e.colors.primary.base};
    text-decoration: underline;
    cursor: pointer;
  }
`,E=o.iK.div`
  color: ${({theme:e})=>e.colors.grayscale.dark2};
`,B=(0,o.iK)(p.Z)`
  text-align: left;
  font-family: ${({theme:e})=>e.typography.families.monospace};
`,P=(0,h.ZP)((function({addDangerToast:e}){const{state:{loading:t,resourceCount:a,resourceCollection:c},fetchData:h}=(0,g.Yi)("query",(0,l.t)("Query history"),e,!1),[p,f]=(0,r.useState)(),k=(0,o.Fg)(),q=(0,n.k6)(),T=(0,r.useCallback)((t=>{s.Z.get({endpoint:`/api/v1/query/${t}`}).then((({json:e={}})=>{f({...e.result})}),(0,m.v$)((t=>e((0,l.t)("There was an issue previewing the selected query. %s",t)))))}),[e]),U={activeChild:"Query history",...v.Y},z=[{id:S.J.StartTime,desc:!0}],H=(0,r.useMemo)((()=>[{Cell:({row:{original:{status:e}}})=>{const t={name:null,label:""};return e===d.Tb.Success?(t.name=(0,N.tZ)(C.Z.Check,{iconColor:k.colors.success.base}),t.label=(0,l.t)("Success")):e===d.Tb.Failed||e===d.Tb.Stopped?(t.name=(0,N.tZ)(C.Z.XSmall,{iconColor:e===d.Tb.Failed?k.colors.error.base:k.colors.grayscale.base}),t.label=(0,l.t)("Failed")):e===d.Tb.Running?(t.name=(0,N.tZ)(C.Z.Running,{iconColor:k.colors.primary.base}),t.label=(0,l.t)("Running")):e===d.Tb.TimedOut?(t.name=(0,N.tZ)(C.Z.Offline,{iconColor:k.colors.grayscale.light1}),t.label=(0,l.t)("Offline")):e!==d.Tb.Scheduled&&e!==d.Tb.Pending||(t.name=(0,N.tZ)(C.Z.Queued,{iconColor:k.colors.grayscale.base}),t.label=(0,l.t)("Scheduled")),(0,N.tZ)(x.u,{title:t.label,placement:"bottom"},(0,N.tZ)("span",null,t.name))},accessor:S.J.Status,size:"xs",disableSortBy:!0},{accessor:S.J.StartTime,Header:(0,l.t)("Time"),size:"xl",Cell:({row:{original:{start_time:e}}})=>{const t=u().utc(e).local().format(w.v2).split(" ");return(0,N.tZ)(r.Fragment,null,t[0]," ",(0,N.tZ)("br",null),t[1])}},{Header:(0,l.t)("Duration"),size:"xl",Cell:({row:{original:{status:e,start_time:t,end_time:a}}})=>{const r=e===d.Tb.Failed?"danger":e,n=a?u()(u().utc(a-t)).format(w.n2):"00:00:00.000";return(0,N.tZ)(B,{type:r,role:"timer"},n)}},{accessor:S.J.TabName,Header:(0,l.t)("Tab name"),size:"xl"},{accessor:S.J.DatabaseName,Header:(0,l.t)("Database"),size:"xl"},{accessor:S.J.Database,hidden:!0},{accessor:S.J.Schema,Header:(0,l.t)("Schema"),size:"xl"},{Cell:({row:{original:{sql_tables:e=[]}}})=>{const t=e.map((e=>e.table)),a=t.length>0?t.shift():"";return t.length?(0,N.tZ)(Q,null,(0,N.tZ)("span",null,a),(0,N.tZ)(y.Z,{placement:"right",title:(0,l.t)("TABLES"),trigger:"click",content:(0,N.tZ)(r.Fragment,null,t.map((e=>(0,N.tZ)(E,{key:e},e))))},(0,N.tZ)("span",{className:"count"},"(+",t.length,")"))):a},accessor:S.J.SqlTables,Header:(0,l.t)("Tables"),size:"xl",disableSortBy:!0},{accessor:S.J.UserFirstName,Header:(0,l.t)("User"),size:"xl",Cell:({row:{original:{user:e}}})=>(0,A.Z)(e)},{accessor:S.J.User,hidden:!0},{accessor:S.J.Rows,Header:(0,l.t)("Rows"),size:"md"},{accessor:S.J.Sql,Header:(0,l.t)("SQL"),Cell:({row:{original:e,id:t}})=>(0,N.tZ)("div",{tabIndex:0,role:"button",onClick:()=>f(e)},(0,N.tZ)(_,{language:"sql",style:$.Z},(0,m.IB)(e.sql,4)))},{Header:(0,l.t)("Actions"),id:"actions",disableSortBy:!0,Cell:({row:{original:{id:e}}})=>(0,N.tZ)(x.u,{title:(0,l.t)("Open query in SQL Lab"),placement:"bottom"},(0,N.tZ)(i.rU,{to:`/sqllab?queryId=${e}`},(0,N.tZ)(C.Z.Full,{iconColor:k.colors.grayscale.base})))}]),[]),D=(0,r.useMemo)((()=>[{Header:(0,l.t)("Database"),key:"database",id:"database",input:"select",operator:Z.p.RelationOneMany,unfilteredLabel:(0,l.t)("All"),fetchSelects:(0,m.tm)("query","database",(0,m.v$)((t=>e((0,l.t)("An error occurred while fetching database values: %s",t))))),paginate:!0},{Header:(0,l.t)("State"),key:"state",id:"status",input:"select",operator:Z.p.Equals,unfilteredLabel:"All",fetchSelects:(0,m.wk)("query","status",(0,m.v$)((t=>e((0,l.t)("An error occurred while fetching schema values: %s",t))))),paginate:!0},{Header:(0,l.t)("User"),key:"user",id:"user",input:"select",operator:Z.p.RelationOneMany,unfilteredLabel:"All",fetchSelects:(0,m.tm)("query","user",(0,m.v$)((t=>e((0,l.t)("An error occurred while fetching user values: %s",t))))),paginate:!0},{Header:(0,l.t)("Time range"),key:"start_time",id:"start_time",input:"datetime_range",operator:Z.p.Between},{Header:(0,l.t)("Search by query text"),key:"sql",id:"sql",input:"search",operator:Z.p.Contains}]),[e]);return(0,N.tZ)(r.Fragment,null,(0,N.tZ)(b.Z,U),p&&(0,N.tZ)(I,{onHide:()=>f(void 0),query:p,queries:c,fetchData:T,openInSqlLab:e=>q.push(`/sqllab?queryId=${e}`),show:!0}),(0,N.tZ)(O,{className:"query-history-list-view",columns:H,count:a,data:c,fetchData:h,filters:D,initialSort:z,loading:t,pageSize:25,highlightRowId:null==p?void 0:p.id,refreshData:()=>{},addDangerToast:e,addSuccessToast:J.ws}))}))}}]);
//# sourceMappingURL=be4b5936ecdaf14bc07b.chunk.js.map