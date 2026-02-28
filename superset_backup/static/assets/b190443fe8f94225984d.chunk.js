"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[373],{554070:(e,t,n)=>{n.d(t,{w:()=>d}),n(667294);var a=n(61988),i=n(358593),o=n(83379),r=n(491927),l=n(211965);const d=({user:e,date:t})=>{const n=(0,l.tZ)("span",{className:"no-wrap"},(0,r.L)(t));if(e){const t=(0,o.Z)(e),r=(0,a.t)("Modified by: %s",t);return(0,l.tZ)(i.u,{title:r,placement:"bottom"},n)}return n}},419259:(e,t,n)=>{n.d(t,{Z:()=>r});var a=n(667294),i=n(217198),o=n(211965);function r({title:e,description:t,onConfirm:n,children:r}){const[l,d]=(0,a.useState)(!1),[s,c]=(0,a.useState)([]),u=()=>{d(!1),c([])};return(0,o.tZ)(a.Fragment,null,null==r?void 0:r(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),d(!0),c(e)})),(0,o.tZ)(i.Z,{description:t,onConfirm:()=>{n(...s),u()},onHide:u,open:l,title:e}))}},217198:(e,t,n)=>{n.d(t,{Z:()=>p});var a=n(751995),i=n(61988),o=n(667294),r=n(9875),l=n(774069),d=n(49238),s=n(211965);const c=a.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,u=a.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function p({description:e,onConfirm:t,onHide:n,open:a,title:p}){const[m,h]=(0,o.useState)(!0),[g,b]=(0,o.useState)(""),v=()=>{b(""),t()};return(0,s.tZ)(l.default,{disablePrimaryButton:m,onHide:()=>{b(""),n()},onHandledPrimaryAction:v,primaryButtonName:(0,i.t)("delete"),primaryButtonType:"danger",show:a,title:p},(0,s.tZ)(u,null,e),(0,s.tZ)(c,null,(0,s.tZ)(d.lX,{htmlFor:"delete"},(0,i.t)('Type "%s" to confirm',(0,i.t)("DELETE"))),(0,s.tZ)(r.II,{type:"text",id:"delete",autoComplete:"off",value:g,onChange:e=>{var t;const n=null!=(t=e.target.value)?t:"";h(n.toUpperCase()!==(0,i.t)("DELETE")),b(n)},onPressEnter:()=>{m||v()}})))}},236674:(e,t,n)=>{n.d(t,{Z:()=>c});var a=n(667294),i=n(751995),o=n(211965),r=n(61988),l=n(358593),d=n(313322);const s=i.iK.a`
  ${({theme:e})=>o.iv`
    font-size: ${e.typography.sizes.xl}px;
    display: flex;
    padding: 0 0 0 ${2*e.gridUnit}px;
  `};
`,c=({itemId:e,isStarred:t,showTooltip:n,saveFaveStar:i,fetchFaveStar:c})=>{(0,a.useEffect)((()=>{null==c||c(e)}),[c,e]);const u=(0,a.useCallback)((n=>{n.preventDefault(),i(e,!!t)}),[t,e,i]),p=(0,o.tZ)(s,{href:"#",onClick:u,className:"fave-unfave-icon",role:"button"},t?(0,o.tZ)(d.Z.FavoriteSelected,null):(0,o.tZ)(d.Z.FavoriteUnselected,null));return n?(0,o.tZ)(l.u,{id:"fave-unfave-tooltip",title:(0,r.t)("Click to favorite/unfavorite")},p):p}},586074:(e,t,n)=>{n.d(t,{Z:()=>w});var a=n(23279),i=n.n(a),o=n(667294),r=n(616550),l=n(473727),d=n(751995),s=n(211965),c=n(61988),u=n(294184),p=n.n(u),m=n(358593),h=n(104715),g=n(683862),b=n(835932),v=n(313322);const f=d.iK.div`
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
`,y=e=>s.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:Z}=g.MainNav,w=e=>{var t,n,a;const[d,u]=(0,o.useState)("horizontal"),[w,$]=(0,o.useState)("nav-right");let x=!0;try{(0,r.k6)()}catch(e){x=!1}return(0,o.useEffect)((()=>{function t(){window.innerWidth<=767?u("inline"):u("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?$("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&$("nav-right-collapse")}t();const n=i()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,s.tZ)(f,null,(0,s.tZ)(h.X2,{className:"menu",role:"navigation"},e.name&&(0,s.tZ)("div",{className:"header"},e.name),(0,s.tZ)(g.Menu,{mode:d,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||x)&&t.usesRouter?(0,s.tZ)(g.Menu.Item,{key:t.label},(0,s.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,s.tZ)("div",null,(0,s.tZ)(l.rU,{to:t.url||""},t.label)))):(0,s.tZ)(g.Menu.Item,{key:t.label},(0,s.tZ)("div",{className:p()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,s.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,s.tZ)("div",{className:w},(0,s.tZ)(g.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,s.tZ)(Z,{key:t,title:e.label,icon:(0,s.tZ)(v.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,s.tZ)(g.MainNav.Item,{key:e.label,css:y},(0,s.tZ)(m.u,{placement:"top",title:(0,c.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,s.tZ)(g.MainNav.Item,{key:e.label},(0,s.tZ)("a",{href:e.url},e.label)):null)))}))),null==(a=e.buttons)?void 0:a.map(((e,t)=>(0,s.tZ)(b.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},848273:(e,t,n)=>{n.d(t,{$3:()=>u,AN:()=>g,LS:()=>c,OY:()=>p,Qz:()=>m,_U:()=>h,g:()=>l});var a=n(431069),i=n(115926),o=n.n(i);const r=Object.freeze(["dashboard","chart","saved_query"]),l=Object.freeze({DASHBOARD:"dashboard",CHART:"chart",QUERY:"saved_query"}),d={saved_query:1,chart:2,dashboard:3},s=e=>{if(!r.includes(e))throw new Error(`objectType ${e} is invalid`);return d[e]};function c(e,t,n){a.Z.get({endpoint:`/api/v1/tag/${e}`}).then((({json:e})=>t(e.result))).catch((e=>n(e)))}function u({objectType:e,objectId:t,includeTypes:n=!1},i,o){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!r.includes(e))throw new Error(`objectType ${e} is invalid`);a.Z.get({endpoint:`/api/v1/${e}/${t}`}).then((({json:e})=>i(e.result.tags.filter((e=>1===e.type))))).catch((e=>o(e)))}function p({objectType:e,objectId:t},n,i,o){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!r.includes(e))throw new Error(`objectType ${e} is invalid`);a.Z.delete({endpoint:`/api/v1/tag/${s(e)}/${t}/${n.name}`}).then((({json:e})=>i(e?JSON.stringify(e):"Successfully Deleted Tagged Objects"))).catch((e=>{const t=e.message;return o(t||"Error Deleting Tagged Objects")}))}function m(e,t,n){const i=e.map((e=>e.name));a.Z.delete({endpoint:`/api/v1/tag/?q=${o().encode(i)}`}).then((({json:e})=>e.message?t(e.message):t("Successfully Deleted Tag"))).catch((e=>{const t=e.message;return n(t||"Error Deleting Tag")}))}function h({objectType:e,objectId:t,includeTypes:n=!1},i,o,r){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");const l=s(e);a.Z.post({endpoint:`/api/v1/tag/${l}/${t}/`,body:JSON.stringify({properties:{tags:[i]}}),parseMethod:"json",headers:{"Content-Type":"application/json"}}).then((({json:e})=>o(JSON.stringify(e)))).catch((e=>r(e)))}function g({tagIds:e=[],types:t},n,i){let o=`/api/v1/tag/get_objects/?tagIds=${e}`;t&&(o+=`&types=${t}`),a.Z.get({endpoint:o}).then((({json:e})=>n(e.result))).catch((e=>i(e)))}},165019:(e,t,n)=>{n.r(t),n.d(t,{default:()=>x});var a=n(667294),i=n(61988),o=n(593185),r=n(440768),l=n(34858),d=n(419259),s=n(586074),c=n(83648),u=n(961337),p=n(414114),m=n(313322),h=n(358593),g=n(473727),b=n(848273),v=n(560331),f=n(400012),y=n(745181),Z=n(236674),w=n(554070),$=n(211965);const x=(0,p.ZP)((function(e){const{addDangerToast:t,addSuccessToast:n,user:p}=e,{userId:x}=p,k=(0,a.useMemo)((()=>[{id:"type",operator:"custom_tag",value:!0}]),[]),{state:{loading:S,resourceCount:T,resourceCollection:C,bulkSelectEnabled:_},hasPerm:j,fetchData:N,toggleBulkSelect:E,refreshData:z}=(0,l.Yi)("tag",(0,i.t)("tag"),t,void 0,void 0,k),[U,D]=(0,a.useState)(!1),[I,M]=(0,a.useState)(null),A=(0,a.useMemo)((()=>C.map((e=>e.id))),[C]),[H,O]=(0,l.NE)("tag",A,t),F=(0,u.OH)(null==x?void 0:x.toString(),null),L=j("can_write"),B=j("can_write"),P=[{id:"changed_on_delta_humanized",desc:!0}];function R(e){(0,b.Qz)(e,(e=>{n(e),z()}),(e=>{t(e),z()}))}const q={title:(0,i.t)("No Tags created"),image:"dashboard.svg",description:"Create a new tag and assign it to existing entities like charts or dashboards",buttonAction:()=>D(!0),buttonText:(0,$.tZ)(a.Fragment,null,(0,$.tZ)("i",{className:"fa fa-plus"})," ","Create a new Tag"," ")},J=(0,a.useMemo)((()=>[{Cell:({row:{original:{id:e}}})=>x&&(0,$.tZ)(Z.Z,{itemId:e,saveFaveStar:H,isStarred:O[e]}),Header:"",id:"id",disableSortBy:!0,size:"xs",hidden:!x},{Cell:({row:{original:{id:e,name:t}}})=>(0,$.tZ)(v.Z,null,(0,$.tZ)(g.rU,{to:`/superset/all_entities/?id=${e}`},t)),Header:(0,i.t)("Name"),accessor:"name"},{Cell:({row:{original:{changed_on_delta_humanized:e,changed_by:t}}})=>(0,$.tZ)(w.w,{date:e,user:t}),Header:(0,i.t)("Last modified"),accessor:"changed_on_delta_humanized",size:"xl"},{Cell:({row:{original:e}})=>(0,$.tZ)(r.eX,{className:"actions"},L&&(0,$.tZ)(d.Z,{title:(0,i.t)("Please confirm"),description:(0,$.tZ)(a.Fragment,null,(0,i.t)("Are you sure you want to delete")," ",(0,$.tZ)("b",null,e.dashboard_title),"?"),onConfirm:()=>R([e])},(e=>(0,$.tZ)(h.u,{id:"delete-action-tooltip",title:(0,i.t)("Delete"),placement:"bottom"},(0,$.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:e},(0,$.tZ)(m.Z.Trash,null))))),B&&(0,$.tZ)(h.u,{id:"edit-action-tooltip",title:(0,i.t)("Edit"),placement:"bottom"},(0,$.tZ)("span",{role:"button",tabIndex:0,className:"action-button",onClick:()=>{return t=e,D(!0),void M(t);var t}},(0,$.tZ)(m.Z.EditAlt,null)))),Header:(0,i.t)("Actions"),id:"actions",hidden:!L,disableSortBy:!0},{accessor:f.J.ChangedBy,hidden:!0}]),[x,L,z,n,t]),K=(0,a.useMemo)((()=>[{Header:(0,i.t)("Name"),id:"name",input:"search",operator:c.p.Contains},{Header:(0,i.t)("Modified by"),key:"changed_by",id:"changed_by",input:"select",operator:c.p.RelationOneMany,unfilteredLabel:(0,i.t)("All"),fetchSelects:(0,r.tm)("tag","changed_by",(0,r.v$)((e=>(0,i.t)("An error occurred while fetching dataset datasource values: %s",e))),p),paginate:!0}]),[t,e.user]),Q=[{desc:!1,id:"name",label:(0,i.t)("Alphabetical"),value:"alphabetical"},{desc:!0,id:"changed_on_delta_humanized",label:(0,i.t)("Recently modified"),value:"recently_modified"},{desc:!1,id:"changed_on_delta_humanized",label:(0,i.t)("Least recently modified"),value:"least_recently_modified"}],W=[];return L&&W.push({name:(0,i.t)("Bulk select"),buttonStyle:"secondary","data-test":"bulk-select",onClick:E}),W.push({name:(0,$.tZ)(a.Fragment,null,(0,$.tZ)("i",{className:"fa fa-plus"})," ",(0,i.t)("Tag")),buttonStyle:"primary","data-test":"bulk-select",onClick:()=>D(!0)}),(0,$.tZ)(a.Fragment,null,(0,$.tZ)(y.Z,{show:U,onHide:()=>{D(!1),M(null)},editTag:I,refreshData:z,addSuccessToast:n,addDangerToast:t,clearOnHide:!0}),(0,$.tZ)(s.Z,{name:(0,i.t)("Tags"),buttons:W}),(0,$.tZ)(d.Z,{title:(0,i.t)("Please confirm"),description:(0,i.t)("Are you sure you want to delete the selected tags?"),onConfirm:e=>R(e)},(e=>{const r=[];return L&&r.push({key:"delete",name:(0,i.t)("Delete"),type:"danger",onSelect:e}),(0,$.tZ)(a.Fragment,null,(0,$.tZ)(c.Z,{bulkActions:r,bulkSelectEnabled:_,cardSortSelectOptions:Q,className:"tags-list-view",columns:J,count:T,data:C,disableBulkSelect:E,refreshData:z,emptyState:q,fetchData:N,filters:K,initialSort:P,loading:S,addDangerToast:t,addSuccessToast:n,pageSize:25,showThumbnails:F?F.thumbnails:(0,o.cr)(o.TT.Thumbnails),defaultViewMode:(0,o.cr)(o.TT.ListviewsDefaultCardView)?"card":"table"}))})))}))}}]);
//# sourceMappingURL=b190443fe8f94225984d.chunk.js.map