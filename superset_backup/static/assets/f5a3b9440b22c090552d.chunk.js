"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[7648],{419259:(e,t,n)=>{n.d(t,{Z:()=>r});var i=n(667294),a=n(217198),o=n(211965);function r({title:e,description:t,onConfirm:n,children:r}){const[l,s]=(0,i.useState)(!1),[d,u]=(0,i.useState)([]),m=()=>{s(!1),u([])};return(0,o.tZ)(i.Fragment,null,null==r?void 0:r(((...e)=>{e.forEach((e=>{e&&("function"==typeof e.persist&&e.persist(),"function"==typeof e.preventDefault&&e.preventDefault(),"function"==typeof e.stopPropagation&&e.stopPropagation())})),s(!0),u(e)})),(0,o.tZ)(a.Z,{description:t,onConfirm:()=>{n(...d),m()},onHide:m,open:l,title:e}))}},217198:(e,t,n)=>{n.d(t,{Z:()=>p});var i=n(751995),a=n(61988),o=n(667294),r=n(9875),l=n(774069),s=n(49238),d=n(211965);const u=i.iK.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colors.grayscale.base};
    text-transform: uppercase;
  }
`,m=i.iK.div`
  line-height: ${({theme:e})=>4*e.gridUnit}px;
  padding-top: 16px;
`;function p({description:e,onConfirm:t,onHide:n,open:i,title:p}){const[h,c]=(0,o.useState)(!0),[g,v]=(0,o.useState)(""),b=()=>{v(""),t()};return(0,d.tZ)(l.default,{disablePrimaryButton:h,onHide:()=>{v(""),n()},onHandledPrimaryAction:b,primaryButtonName:(0,a.t)("delete"),primaryButtonType:"danger",show:i,title:p},(0,d.tZ)(m,null,e),(0,d.tZ)(u,null,(0,d.tZ)(s.lX,{htmlFor:"delete"},(0,a.t)('Type "%s" to confirm',(0,a.t)("DELETE"))),(0,d.tZ)(r.II,{type:"text",id:"delete",autoComplete:"off",value:g,onChange:e=>{var t;const n=null!=(t=e.target.value)?t:"";c(n.toUpperCase()!==(0,a.t)("DELETE")),v(n)},onPressEnter:()=>{h||b()}})))}},727989:(e,t,n)=>{n.d(t,{Z:()=>c});var i=n(667294),a=n(751995),o=n(61988),r=n(835932),l=n(774069),s=n(104715),d=n(34858),u=n(762921),m=n(211965);const p=a.iK.div`
  display: block;
  color: ${({theme:e})=>e.colors.grayscale.base};
  font-size: ${({theme:e})=>e.typography.sizes.s}px;
`,h=a.iK.div`
  padding-bottom: ${({theme:e})=>2*e.gridUnit}px;
  padding-top: ${({theme:e})=>2*e.gridUnit}px;

  & > div {
    margin: ${({theme:e})=>e.gridUnit}px 0;
  }

  &.extra-container {
    padding-top: 8px;
  }

  .confirm-overwrite {
    margin-bottom: ${({theme:e})=>2*e.gridUnit}px;
  }

  .input-container {
    display: flex;
    align-items: center;

    label {
      display: flex;
      margin-right: ${({theme:e})=>2*e.gridUnit}px;
    }

    i {
      margin: 0 ${({theme:e})=>e.gridUnit}px;
    }
  }

  input,
  textarea {
    flex: 1 1 auto;
  }

  textarea {
    height: 160px;
    resize: none;
  }

  input::placeholder,
  textarea::placeholder {
    color: ${({theme:e})=>e.colors.grayscale.light1};
  }

  textarea,
  input[type='text'],
  input[type='number'] {
    padding: ${({theme:e})=>1.5*e.gridUnit}px
      ${({theme:e})=>2*e.gridUnit}px;
    border-style: none;
    border: 1px solid ${({theme:e})=>e.colors.grayscale.light2};
    border-radius: ${({theme:e})=>e.gridUnit}px;

    &[name='name'] {
      flex: 0 1 auto;
      width: 40%;
    }

    &[name='sqlalchemy_uri'] {
      margin-right: ${({theme:e})=>3*e.gridUnit}px;
    }
  }
`,c=({resourceName:e,resourceLabel:t,passwordsNeededMessage:n,confirmOverwriteMessage:a,onModelImport:c,show:g,onHide:v,passwordFields:b=[],setPasswordFields:y=(()=>{}),sshTunnelPasswordFields:f=[],setSSHTunnelPasswordFields:x=(()=>{}),sshTunnelPrivateKeyFields:Z=[],setSSHTunnelPrivateKeyFields:w=(()=>{}),sshTunnelPrivateKeyPasswordFields:$=[],setSSHTunnelPrivateKeyPasswordFields:k=(()=>{})})=>{const[S,N]=(0,i.useState)(!0),[U,E]=(0,i.useState)({}),[C,_]=(0,i.useState)(!1),[P,T]=(0,i.useState)(!1),[F,I]=(0,i.useState)([]),[R,z]=(0,i.useState)(!1),[O,H]=(0,i.useState)(),[K,M]=(0,i.useState)({}),[D,L]=(0,i.useState)({}),[A,W]=(0,i.useState)({}),q=()=>{I([]),y([]),E({}),_(!1),T(!1),z(!1),H(""),x([]),w([]),k([]),M({}),L({}),W({})},{state:{alreadyExists:B,passwordsNeeded:j,sshPasswordNeeded:V,sshPrivateKeyNeeded:X,sshPrivateKeyPasswordNeeded:Y},importResource:G}=(0,d.PW)(e,t,(e=>{H(e)}));(0,i.useEffect)((()=>{y(j),j.length>0&&z(!1)}),[j,y]),(0,i.useEffect)((()=>{_(B.length>0),B.length>0&&z(!1)}),[B,_]),(0,i.useEffect)((()=>{x(V),V.length>0&&z(!1)}),[V,x]),(0,i.useEffect)((()=>{w(X),X.length>0&&z(!1)}),[X,w]),(0,i.useEffect)((()=>{k(Y),Y.length>0&&z(!1)}),[Y,k]);return S&&g&&N(!1),(0,m.tZ)(l.default,{name:"model",className:"import-model-modal",disablePrimaryButton:0===F.length||C&&!P||R,onHandledPrimaryAction:()=>{var e;(null==(e=F[0])?void 0:e.originFileObj)instanceof File&&(z(!0),G(F[0].originFileObj,U,K,D,A,P).then((e=>{e&&(q(),c())})))},onHide:()=>{N(!0),v(),q()},primaryButtonName:C?(0,o.t)("Overwrite"):(0,o.t)("Import"),primaryButtonType:C?"danger":"primary",width:"750px",show:g,title:(0,m.tZ)("h4",null,(0,o.t)("Import %s",t))},(0,m.tZ)(h,null,(0,m.tZ)(s.gq,{name:"modelFile",id:"modelFile",accept:".yaml,.json,.yml,.zip",fileList:F,onChange:e=>{I([{...e.file,status:"done"}])},onRemove:e=>(I(F.filter((t=>t.uid!==e.uid))),!1),customRequest:()=>{},disabled:R},(0,m.tZ)(r.Z,{loading:R},(0,o.t)("Select file")))),O&&(0,m.tZ)(u.Z,{errorMessage:O,showDbInstallInstructions:b.length>0||f.length>0||Z.length>0||$.length>0}),(()=>{if(0===b.length&&0===f.length&&0===Z.length&&0===$.length)return null;const e=[...new Set([...b,...f,...Z,...$])];return(0,m.tZ)(i.Fragment,null,(0,m.tZ)("h5",null,(0,o.t)("Database passwords")),(0,m.tZ)(p,null,n),e.map((e=>(0,m.tZ)(i.Fragment,null,(null==b?void 0:b.indexOf(e))>=0&&(0,m.tZ)(h,{key:`password-for-${e}`},(0,m.tZ)("div",{className:"control-label"},(0,o.t)("%s PASSWORD",e.slice(10)),(0,m.tZ)("span",{className:"required"},"*")),(0,m.tZ)("input",{name:`password-${e}`,autoComplete:`password-${e}`,type:"password",value:U[e],onChange:t=>E({...U,[e]:t.target.value})})),(null==f?void 0:f.indexOf(e))>=0&&(0,m.tZ)(h,{key:`ssh_tunnel_password-for-${e}`},(0,m.tZ)("div",{className:"control-label"},(0,o.t)("%s SSH TUNNEL PASSWORD",e.slice(10)),(0,m.tZ)("span",{className:"required"},"*")),(0,m.tZ)("input",{name:`ssh_tunnel_password-${e}`,autoComplete:`ssh_tunnel_password-${e}`,type:"password",value:K[e],onChange:t=>M({...K,[e]:t.target.value})})),(null==Z?void 0:Z.indexOf(e))>=0&&(0,m.tZ)(h,{key:`ssh_tunnel_private_key-for-${e}`},(0,m.tZ)("div",{className:"control-label"},(0,o.t)("%s SSH TUNNEL PRIVATE KEY",e.slice(10)),(0,m.tZ)("span",{className:"required"},"*")),(0,m.tZ)("textarea",{name:`ssh_tunnel_private_key-${e}`,autoComplete:`ssh_tunnel_private_key-${e}`,value:D[e],onChange:t=>L({...D,[e]:t.target.value})})),(null==$?void 0:$.indexOf(e))>=0&&(0,m.tZ)(h,{key:`ssh_tunnel_private_key_password-for-${e}`},(0,m.tZ)("div",{className:"control-label"},(0,o.t)("%s SSH TUNNEL PRIVATE KEY PASSWORD",e.slice(10)),(0,m.tZ)("span",{className:"required"},"*")),(0,m.tZ)("input",{name:`ssh_tunnel_private_key_password-${e}`,autoComplete:`ssh_tunnel_private_key_password-${e}`,type:"password",value:A[e],onChange:t=>W({...A,[e]:t.target.value})}))))))})(),C?(0,m.tZ)(i.Fragment,null,(0,m.tZ)(h,null,(0,m.tZ)("div",{className:"confirm-overwrite"},a),(0,m.tZ)("div",{className:"control-label"},(0,o.t)('Type "%s" to confirm',(0,o.t)("OVERWRITE"))),(0,m.tZ)("input",{id:"overwrite",type:"text",onChange:e=>{var t,n;const i=null!=(t=null==(n=e.currentTarget)?void 0:n.value)?t:"";T(i.toUpperCase()===(0,o.t)("OVERWRITE"))}}))):null)}},586074:(e,t,n)=>{n.d(t,{Z:()=>Z});var i=n(23279),a=n.n(i),o=n(667294),r=n(616550),l=n(473727),s=n(751995),d=n(211965),u=n(61988),m=n(294184),p=n.n(m),h=n(358593),c=n(104715),g=n(683862),v=n(835932),b=n(313322);const y=s.iK.div`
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
`,f=e=>d.iv`
  color: ${e.colors.grayscale.light1};

  .ant-menu-item-active {
    color: ${e.colors.grayscale.light1};
    cursor: default;
  }
`,{SubMenu:x}=g.MainNav,Z=e=>{var t,n,i;const[s,m]=(0,o.useState)("horizontal"),[Z,w]=(0,o.useState)("nav-right");let $=!0;try{(0,r.k6)()}catch(e){$=!1}return(0,o.useEffect)((()=>{function t(){window.innerWidth<=767?m("inline"):m("horizontal"),e.buttons&&e.buttons.length>=3&&window.innerWidth>=795?w("nav-right"):e.buttons&&e.buttons.length>=3&&window.innerWidth<=795&&w("nav-right-collapse")}t();const n=a()(t,10);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)}),[e.buttons]),(0,d.tZ)(y,null,(0,d.tZ)(c.X2,{className:"menu",role:"navigation"},e.name&&(0,d.tZ)("div",{className:"header"},e.name),(0,d.tZ)(g.Menu,{mode:s,style:{backgroundColor:"transparent"}},null==(t=e.tabs)?void 0:t.map((t=>(e.usesRouter||$)&&t.usesRouter?(0,d.tZ)(g.Menu.Item,{key:t.label},(0,d.tZ)("div",{role:"tab",className:t.name===e.activeChild?"active":""},(0,d.tZ)("div",null,(0,d.tZ)(l.rU,{to:t.url||""},t.label)))):(0,d.tZ)(g.Menu.Item,{key:t.label},(0,d.tZ)("div",{className:p()("no-router",{active:t.name===e.activeChild}),role:"tab"},(0,d.tZ)("a",{href:t.url,onClick:t.onClick},t.label)))))),(0,d.tZ)("div",{className:Z},(0,d.tZ)(g.Menu,{mode:"horizontal",triggerSubMenuAction:"click"},null==(n=e.dropDownLinks)?void 0:n.map(((e,t)=>{var n;return(0,d.tZ)(x,{key:t,title:e.label,icon:(0,d.tZ)(b.Z.TriangleDown,null),popupOffset:[10,20],className:"dropdown-menu-links"},null==(n=e.childs)?void 0:n.map((e=>"object"==typeof e?e.disable?(0,d.tZ)(g.MainNav.Item,{key:e.label,css:f},(0,d.tZ)(h.u,{placement:"top",title:(0,u.t)("Enable 'Allow file uploads to database' in any database's settings")},e.label)):(0,d.tZ)(g.MainNav.Item,{key:e.label},(0,d.tZ)("a",{href:e.url},e.label)):null)))}))),null==(i=e.buttons)?void 0:i.map(((e,t)=>(0,d.tZ)(v.Z,{key:t,buttonStyle:e.buttonStyle,onClick:e.onClick},e.name))))),e.children)}},232228:(e,t,n)=>{n.d(t,{Z:()=>s});var i=n(589816),a=n(115926),o=n.n(a),r=n(714670),l=n.n(r);function s(e,t,n,a=200){const r=l().generate(),s=`/api/v1/${e}/export/?q=${o().encode(t)}&token=${r}`,d=document.createElement("iframe");d.style.display="none",d.src=s,document.body.appendChild(d);const u=window.setInterval((()=>{"done"===(0,i.Z)()[r]&&(window.clearInterval(u),document.body.removeChild(d),n())}),a)}}}]);
//# sourceMappingURL=f5a3b9440b22c090552d.chunk.js.map