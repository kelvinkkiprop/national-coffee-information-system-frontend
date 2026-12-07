import{a as U}from"./chunk-OKZ2H4DN.js";import{a as rt}from"./chunk-D5MIKHAE.js";import{a as Xe,b as R,c as x,d as q,e as D,f as Ze,g as $e,h as A,j as B,k as j,l as ne,m as re,n as oe,o as Y,p as et}from"./chunk-BM53EE3Q.js";import{a as M}from"./chunk-JOK5E7DV.js";import{c as k,e as N}from"./chunk-YB65XEJN.js";import{$ as Ge,Ca as Ye,Da as Je,Ea as Ke,G as we,Ja as Qe,M as Ve,R as Oe,X as F,Y as I,_ as Le,c as b,d as H,e as E,g as je,ia as We,j as te,ka as T,la as P,na as He,ta as ze,v as ie,x as z,y as w}from"./chunk-CXDIAI54.js";import{Cb as l,Cc as De,Db as t,Dc as Ae,Eb as i,Fb as f,Gc as Be,Na as Ne,Ob as Ce,Sa as m,Sb as S,T as X,Ub as u,aa as he,ab as c,ba as ye,cc as Me,fb as C,gb as Z,gc as ee,hc as e,ic as g,jc as be,kc as Ue,lb as s,lc as L,ma as y,mc as G,nc as W,rc as Q,sc as Ee,vc as ke,wb as $,wc as v,xc as Re,yc as qe}from"./chunk-OA5LGREU.js";import{a as Te,b as Pe,e as nt}from"./chunk-2WH2EVR6.js";var tt=nt(rt());var ot=o=>({"is-invalid":o}),at=(o,a,r)=>({"bg-warning":o,"bg-success":a,"bg-danger":r}),mt=()=>[1],lt=(o,a)=>({active:o,disabled:a});function st(o,a){o&1&&f(0,"app-progress")}function dt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function pt(o,a){if(o&1&&(t(0,"div",19),e(1,`
                  `),s(2,dt,2,0,"div",1),e(3,`
                `),i()),o&2){let r=u();m(2),l("ngIf",r.search_term.errors==null?null:r.search_term.errors.required)}}function ut(o,a){if(o&1&&(t(0,"span",33),e(1),i()),o&2){let r=u().$implicit;m(),be("(",r.farmers.length," farmers)")}}function ct(o,a){if(o&1){let r=Ce();t(0,"button",34),S("click",function(){he(r);let d=u().$implicit,p=u(2);return ye(p.onDelete(d))}),f(1,"i",35),i()}}function ft(o,a){if(o&1&&(t(0,"tr"),e(1,`
                `),t(2,"td"),e(3),i(),e(4,`
                `),t(5,"td"),e(6),i(),e(7,`
                `),t(8,"td"),e(9),i(),e(10,`
                `),t(11,"td"),e(12),i(),e(13,`
                `),t(14,"td"),e(15),i(),e(16,`
                `),t(17,"td"),e(18),s(19,ut,2,1,"span",25),i(),e(20,`
                `),t(21,"td")(22,"span",26),e(23),i()(),e(24,`
                `),t(25,"td"),e(26),De(27,"date"),i(),e(28,`
                `),t(29,"td"),e(30,`
                  `),t(31,"div",27),e(32,`
                    `),t(33,"button",28),f(34,"i",29),i(),e(35,`
                    `),t(36,"button",30),e(37," "),f(38,"i",31),i(),e(39,`
                    `),s(40,ct,2,0,"button",32),e(41,`
                  `),i(),e(42,`
                `),i(),e(43,`
              `),i()),o&2){let r=a.$implicit,n=a.index,d=u(2);m(3),be("",d.mPageFrom+n,"."),m(3),g(r.name),m(3),g(r.email),m(3),g(r.role==null?null:r.role.name),m(3),g(r.phone),m(3),Ue("",r.grower==null?null:r.grower.name," ",r.grower_type==null?null:r.grower_type.name," "),m(),l("ngIf",r.farmers.length>0),m(3),l("ngClass",qe(18,at,r.status_id==1,r.status_id==2,r.status_id==3)),m(),g(r==null||r.status==null?null:r.status.name),m(3),g(Ae(27,16,r.created_at)),m(7),l("routerLink",Ee("/users/show/",r.id)),m(3),l("routerLink",Ee("/users/edit/",r.id)),m(4),l("ngIf",d.mAppContextService.hasRoles(ke(22,mt)))}}function gt(o,a){if(o&1&&(t(0,"div",20),e(1,`
          `),t(2,"table",21),e(3,`
            `),t(4,"thead",22),e(5,`
              `),t(6,"tr"),e(7,`
                `),t(8,"th",23),e(9,"#"),i(),e(10,`
                `),t(11,"th",23),e(12,"Name"),i(),e(13,`
                `),t(14,"th",23),e(15,"Email"),i(),e(16,`
                `),t(17,"th",23),e(18,"Role"),i(),e(19,`
                `),t(20,"th",23),e(21,"Phone"),i(),e(22,`
                `),t(23,"th",23),e(24,"Grower Type"),i(),e(25,`
                `),t(26,"th",23),e(27,"Status"),i(),e(28,`
                `),t(29,"th",23),e(30,"Created"),i(),e(31,`
                `),t(32,"th",23),e(33,"Action"),i(),e(34,`
              `),i(),e(35,`
            `),i(),e(36,`
            `),t(37,"tbody"),e(38,`
              `),s(39,ft,44,23,"tr",24),e(40,`
            `),i(),e(41,`
          `),i(),e(42,`
        `),i()),o&2){let r=u();m(39),l("ngForOf",r.mUsers)}}function vt(o,a){if(o&1){let r=Ce();t(0,"li",38),e(1,`
              `),t(2,"a",39),S("click",function(){let d=he(r).$implicit,p=u(2);return ye(p.onChangePage(d.url))}),i(),e(3,`
            `),i()}if(o&2){let r=a.$implicit;l("ngClass",Re(2,lt,r.active,!r.url)),m(2),l("innerHTML",r.label,Ne)}}function xt(o,a){if(o&1&&(t(0,"div"),e(1,`
          `),t(2,"ul",36),e(3,`
            `),s(4,vt,4,5,"li",37),e(5,`
          `),i(),e(6,`
        `),i()),o&2){let r=u();m(4),l("ngForOf",r.links)}}function _t(o,a){o&1&&(e(0,`
          `),t(1,"p",40),e(2,"No items"),i(),e(3,`
        `))}var ae=class o{constructor(a,r,n){this.mUserService=a;this.mToastrService=r;this.mAppContextService=n;this.mUsers={};this.links=[];this.mProgress=y(!1)}ngOnInit(){this.index(),this.search_term=new $e("",x.required),this.itemForm=new Ze({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mUserService.allItems().subscribe({next:a=>{a&&(this.mPageFrom=a.from,this.mUsers=a.data,this.links=a.links),this.mProgress.set(!1)},error:a=>{a.error.message&&this.mToastrService.warning(a.error.message),this.mProgress.set(!1)}})}onChangePage(a){this.mProgress.set(!0),this.mUserService.paginateItems(a).subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mUsers=r.data,this.links=r.links,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onDelete(a){tt.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+a.name+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(n=>{n.isConfirmed&&(this.mProgress.set(!0),this.mUserService.deleteItem(a).subscribe({next:d=>{d&&(this.mUsers=this.mUsers.filter(p=>p.id!==a.id),this.mToastrService.warning(d.message),this.mProgress.set(!1))},error:d=>{d.error.message&&this.mToastrService.warning(d.error.message),this.mProgress.set(!1)}}))})}onSubmit(a){this.mProgress.set(!0),this.mUserService.searchItems(a).subscribe({next:r=>{r&&(this.mUsers=r.salutations,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onSearch(a){this.mProgress.set(!0),this.mUserService.searchItems(a).subscribe({next:r=>{r&&(this.mUsers=r.data,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onSyncUserItems(){this.mProgress.set(!0),this.mUserService.syncUserItems().subscribe({next:a=>{a&&(a.status=="success"?this.mToastrService.success(a.message):this.mToastrService.warning(a.message),this.mProgress.set(!1))},error:a=>{a.error.message&&this.mToastrService.error(a.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(c(U),c(N),c(k))}}static{this.\u0275cmp=C({type:o,selectors:[["app-index"]],standalone:!1,decls:63,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["role","group","aria-label","Basic example",1,"btn-group"],["routerLink","/coffee-plots/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[1,"btn","btn-light","btn-sm","text-light1",3,"click"],["aria-hidden","true",1,"fa-solid","fa-sync"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],["class","text-muted",4,"ngIf"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"text-muted"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(r,n){if(r&1&&(s(0,st,1,0,"app-progress",1),t(1,"c-row"),e(2,`
  `),t(3,"c-col",2),e(4,`
    `),t(5,"c-card",3),e(6,`
      `),t(7,"c-card-header"),e(8,`
        `),t(9,"div",4),e(10,`
          `),t(11,"div",5),e(12,`
            `),t(13,"div",6),e(14,`
              `),t(15,"a",7),e(16,`
                `),f(17,"i",8),e(18,` Add
              `),i(),e(19,`
              `),e(20,`
              `),t(21,"button",9),S("click",function(){return n.onSyncUserItems()}),e(22,`
                `),f(23,"i",10),e(24,` Sync Dealers
              `),i(),e(25,`
            `),i(),e(26,`
          `),i(),e(27,`
          `),t(28,"div"),e(29,`
            `),t(30,"form",11),S("ngSubmit",function(){return n.onSearch(n.itemForm.value)}),e(31,`
              `),t(32,"div",12),e(33,`
                `),f(34,"input",13),e(35,`
                `),t(36,"div",14),e(37,`
                  `),t(38,"button",15),e(39,`
                    `),f(40,"i",16),e(41,`
                  `),i(),e(42,`
                `),i(),e(43,`
                `),s(44,pt,4,1,"div",17),e(45,`
              `),i(),e(46,`
            `),i(),e(47,`
          `),i(),e(48,`
        `),i(),e(49,`
      `),i(),e(50,`
      `),t(51,"c-card-body"),e(52,`

        `),s(53,gt,43,1,"div",18),e(54,`

        `),s(55,xt,7,1,"div",1),e(56,`

        `),s(57,_t,4,0,"ng-template",null,0,Be),e(59,`

      `),i(),e(60,`
    `),i(),e(61,`
  `),i(),e(62,`
`),i()),r&2){let d=Me(58);l("ngIf",n.mProgress()),m(30),l("formGroup",n.itemForm),m(4),l("ngClass",v(7,ot,n.search_term.invalid&&(n.search_term.dirty||n.search_term.touched))),m(10),l("ngIf",n.search_term.invalid&&(n.search_term.dirty||n.search_term.touched)),m(9),l("ngIf",n.mUsers.length>0)("ngIfElse",d),m(2),l("ngIf",n.links)}},dependencies:[b,H,E,w,M,F,I,Le,T,P,Je,Ye,A,R,q,D,j,B,je],encapsulation:2})}};var fe=o=>({"is-invalid":o});function St(o,a){o&1&&f(0,"app-progress")}function ht(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function yt(o,a){if(o&1&&(t(0,"div",24),e(1,`
                  `),s(2,ht,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("name").errors)==null?null:r.required)}}function Ct(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function bt(o,a){if(o&1&&(t(0,"div",24),e(1,`
                  `),s(2,Ct,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("email").errors)==null?null:r.required)}}function Et(o,a){if(o&1&&(t(0,"option",25),e(1),i()),o&2){let r=a.$implicit;l("value",Q(r.id)),m(),g(r.name)}}function wt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Ft(o,a){if(o&1&&(t(0,"div",24),e(1,`
                  `),s(2,wt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("role_id"))==null||r.errors==null?null:r.errors.required)}}function It(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Tt(o,a){if(o&1&&(t(0,"div",24),e(1,`
                    `),s(2,It,2,0,"div",0),e(3,`
                  `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("password"))==null||r.errors==null?null:r.errors.required)}}var ge=class o{constructor(a,r,n,d,p){this.mUserService=a;this.mToastrService=r;this.mAppContextService=n;this.router=d;this.fb=p;this.mProgress=y(!1);this.mShowPassword=!1;this.itemForm=this.fb.group({email:["",x.required],name:["",x.required],role_id:["",x.required],password:["",x.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(a){this.mProgress.set(!0),this.mUserService.createItem(a).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/users"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mUserService.unpaginatedItems().subscribe({next:a=>{a&&(this.mRoles=a.data.roles,this.mProgress.set(!1))},error:a=>{this.mToastrService.warning(a.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(c(U),c(N),c(k),c(z),c(Y))}}static{this.\u0275cmp=C({type:o,selectors:[["app-create"]],standalone:!1,decls:92,vars:24,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","email",1,"col-form-label","required"],["formControlName","email","type","email",1,"form-control",3,"ngClass"],["for","role_id",1,"col-form-label","required"],["formControlName","role_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["for","password",1,"col-form-label","required"],[1,"input-group"],["formControlName","password",1,"form-control",3,"ngClass","type"],["role","button",1,"input-group-text",2,"cursor","pointer",3,"click"],[1,"mt-3","text-end"],["routerLink","/users","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(r,n){if(r&1&&(s(0,St,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"form",3),S("ngSubmit",function(){return n.onSubmit(n.itemForm.value)}),e(10,`
          `),t(11,"div",4),e(12,`
            `),t(13,"div",5),e(14,`
              `),t(15,"div",6),e(16,`
                `),t(17,"label",7),e(18,"Name:"),i(),e(19,`
                `),f(20,"input",8),e(21,`
                `),s(22,yt,4,1,"div",9),e(23,`
              `),i(),e(24,`
            `),i(),e(25,`
            `),t(26,"div",10),e(27,`
              `),t(28,"div",6),e(29,`
                `),t(30,"label",11),e(31,"Email:"),i(),e(32,`
                `),f(33,"input",12),e(34,`
                `),s(35,bt,4,1,"div",9),e(36,`
              `),i(),e(37,`
            `),i(),e(38,`
            `),t(39,"div",10),e(40,`
              `),t(41,"div",6),e(42,`
                `),t(43,"label",13),e(44,"Role:"),i(),e(45,`
                `),t(46,"select",14),e(47,`
                  `),t(48,"option",15),e(49,"--- Select role ---"),i(),e(50,`
                  `),s(51,Et,2,3,"option",16),e(52,`
                `),i(),e(53,`
                `),s(54,Ft,4,1,"div",9),e(55,`
              `),i(),e(56,`
            `),i(),e(57,`
            `),t(58,"div",5),e(59,`
              `),t(60,"div",6),e(61,`
                `),t(62,"label",17),e(63,"Password:"),i(),e(64,`
                `),t(65,"div",18),e(66,`
                  `),f(67,"input",19),e(68,`
                  `),t(69,"span",20),S("click",function(){return n.mShowPassword=!n.mShowPassword}),e(70," "),f(71,"i"),i(),e(72,`
                  `),s(73,Tt,4,1,"div",9),e(74,`
                `),i(),e(75,`
              `),i(),e(76,`
            `),i(),e(77,`
          `),i(),e(78,`
          `),t(79,"div",21),e(80,`
            `),t(81,"button",22),e(82,"Cancel"),i(),e(83,`
            `),t(84,"button",23),e(85,"Submit"),i(),e(86,`
          `),i(),e(87,`
        `),i(),e(88,`

      `),i(),e(89,`
    `),i(),e(90,`
  `),i(),e(91,`
`),i()),r&2){let d,p,_,h;l("ngIf",n.mProgress()),m(9),l("formGroup",n.itemForm),m(11),l("ngClass",v(16,fe,n.itemForm.get("name").invalid&&(n.itemForm.get("name").dirty||n.itemForm.get("name").touched))),m(2),l("ngIf",n.itemForm.get("name").invalid&&(n.itemForm.get("name").dirty||n.itemForm.get("name").touched)),m(11),l("ngClass",v(18,fe,n.itemForm.get("email").invalid&&(n.itemForm.get("email").dirty||n.itemForm.get("email").touched))),m(2),l("ngIf",n.itemForm.get("email").invalid&&(n.itemForm.get("email").dirty||n.itemForm.get("email").touched)),m(11),l("ngClass",v(20,fe,((d=n.itemForm.get("role_id"))==null?null:d.invalid)&&(((d=n.itemForm.get("role_id"))==null?null:d.dirty)||((d=n.itemForm.get("role_id"))==null?null:d.touched)))),m(5),l("ngForOf",n.mRoles),m(3),l("ngIf",((p=n.itemForm.get("role_id"))==null?null:p.invalid)&&(((p=n.itemForm.get("role_id"))==null?null:p.dirty)||((p=n.itemForm.get("role_id"))==null?null:p.touched))),m(13),l("ngClass",v(22,fe,((_=n.itemForm.get("password"))==null?null:_.invalid)&&(((_=n.itemForm.get("password"))==null?null:_.dirty)||((_=n.itemForm.get("password"))==null?null:_.touched))))("type",n.mShowPassword?"text":"password"),m(2),$("aria-label",n.mShowPassword?"Hide password":"Show password"),m(2),ee(n.mShowPassword?"fa-solid fa-eye-slash":"fa-solid fa-eye"),m(2),l("ngIf",((h=n.itemForm.get("password"))==null?null:h.invalid)&&(((h=n.itemForm.get("password"))==null?null:h.dirty)||((h=n.itemForm.get("password"))==null?null:h.touched))),m(11),l("disabled",n.itemForm.invalid)}},dependencies:[b,H,E,w,M,F,I,T,P,A,re,oe,R,ne,q,D,j,B],encapsulation:2})}};var K=o=>({"is-invalid":o});function Pt(o,a){o&1&&f(0,"app-progress")}function Nt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Mt(o,a){if(o&1&&(t(0,"div",29),e(1,`
                  `),s(2,Nt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("name").errors)==null?null:r.required)}}function Ut(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function kt(o,a){if(o&1&&(t(0,"div",29),e(1,`
                  `),s(2,Ut,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("email").errors)==null?null:r.required)}}function Rt(o,a){if(o&1&&(t(0,"option",30),e(1),i()),o&2){let r=a.$implicit;l("value",Q(r.id)),m(),g(r.name)}}function qt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Dt(o,a){if(o&1&&(t(0,"div",29),e(1,`
                  `),s(2,qt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("role_id"))==null||r.errors==null?null:r.errors.required)}}function At(o,a){if(o&1&&(t(0,"option",30),e(1),i()),o&2){let r=a.$implicit;l("value",Q(r.id)),m(),g(r.name)}}function Bt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function jt(o,a){if(o&1&&(t(0,"div",29),e(1,`
                  `),s(2,Bt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("status_id"))==null||r.errors==null?null:r.errors.required)}}function Vt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Ot(o,a){if(o&1&&(t(0,"div",29),e(1,`
                    `),s(2,Vt,2,0,"div",0),e(3,`
                  `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("password"))==null||r.errors==null?null:r.errors.required)}}function Lt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Gt(o,a){if(o&1&&(t(0,"div",29),e(1,`
                  `),s(2,Lt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("reset_password").errors)==null?null:r.required)}}var ve=class o{constructor(a,r,n,d,p,_){this.mUserService=a;this.mToastrService=r;this.mAppContextService=n;this.router=d;this.fb=p;this.route=_;this.mProgress=y(!1);this.item={};this.mShowPassword=!1;this.itemForm=this.fb.group({email:["",x.required],name:["",x.required],role_id:["",x.required],status_id:["",x.required],password:["",x.nullValidator],reset_password:[!1,x.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems(),this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mUserService.getOneItem(this.id).subscribe({next:a=>{a&&(this.item=a,this.mProgress.set(!1))},error:a=>{a.error.message&&this.mToastrService.warning(a.error.message),this.mProgress.set(!1)}})}onSubmit(a){let r=Pe(Te({},a),{id:this.item.id});this.mProgress.set(!0),this.mUserService.updateItem(r).subscribe({next:n=>{n&&(this.mToastrService.success(n.message),this.router.navigateByUrl("/users"),this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mUserService.unpaginatedItems().subscribe({next:a=>{a&&(this.mRoles=a.data.roles,this.mUserStatuses=a.data.user_statuses,this.mProgress.set(!1))},error:a=>{this.mToastrService.warning(a.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(c(U),c(N),c(k),c(z),c(Y),c(ie))}}static{this.\u0275cmp=C({type:o,selectors:[["app-edit"]],standalone:!1,decls:124,vars:38,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","email",1,"col-form-label","required"],["formControlName","email","type","email",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","role_id",1,"col-form-label","required"],["formControlName","role_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","password",1,"col-form-label","required"],[1,"input-group"],["formControlName","password",1,"form-control",3,"ngModelChange","ngModel","ngClass","type"],["role","button",1,"input-group-text",2,"cursor","pointer",3,"click"],[1,"icheck-success","text-end","mb-3"],["formControlName","reset_password","type","checkbox",3,"ngClass"],["for","reset_password"],[1,"mt-3","text-end"],["routerLink","/users","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(r,n){if(r&1&&(s(0,Pt,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"form",3),S("ngSubmit",function(){return n.onSubmit(n.itemForm.value)}),e(10,`
          `),t(11,"div",4),e(12,`
            `),t(13,"div",5),e(14,`
              `),t(15,"div",6),e(16,`
                `),t(17,"label",7),e(18,"Name:"),i(),e(19,`
                `),t(20,"input",8),W("ngModelChange",function(p){return G(n.item.name,p)||(n.item.name=p),p}),i(),e(21,`
                `),s(22,Mt,4,1,"div",9),e(23,`
              `),i(),e(24,`
            `),i(),e(25,`
            `),t(26,"div",10),e(27,`
              `),t(28,"div",6),e(29,`
                `),t(30,"label",11),e(31,"Email:"),i(),e(32,`
                `),t(33,"input",12),W("ngModelChange",function(p){return G(n.item.email,p)||(n.item.email=p),p}),i(),e(34,`
                `),s(35,kt,4,1,"div",9),e(36,`
              `),i(),e(37,`
            `),i(),e(38,`
            `),t(39,"div",10),e(40,`
              `),t(41,"div",6),e(42,`
                `),t(43,"label",13),e(44,"Role:"),i(),e(45,`
                `),t(46,"select",14),W("ngModelChange",function(p){return G(n.item.role_id,p)||(n.item.role_id=p),p}),e(47,`
                  `),t(48,"option",15),e(49,"--- Select role ---"),i(),e(50,`
                  `),s(51,Rt,2,3,"option",16),e(52,`
                `),i(),e(53,`
                `),s(54,Dt,4,1,"div",9),e(55,`
              `),i(),e(56,`
            `),i(),e(57,`
            `),t(58,"div",5),e(59,`
              `),t(60,"div",6),e(61,`
                `),t(62,"label",17),e(63,"Status:"),i(),e(64,`
                `),t(65,"select",18),W("ngModelChange",function(p){return G(n.item.status_id,p)||(n.item.status_id=p),p}),e(66,`
                  `),t(67,"option",15),e(68,"--- Select status ---"),i(),e(69,`
                  `),s(70,At,2,3,"option",16),e(71,`
                `),i(),e(72,`
                `),s(73,jt,4,1,"div",9),e(74,`
              `),i(),e(75,`
            `),i(),e(76,`
            `),t(77,"div",5),e(78,`
              `),t(79,"div",6),e(80,`
                `),t(81,"label",19),e(82,"Password:"),i(),e(83,`
                `),t(84,"div",20),e(85,`
                  `),t(86,"input",21),W("ngModelChange",function(p){return G(n.item.password,p)||(n.item.password=p),p}),i(),e(87,`
                  `),t(88,"span",22),S("click",function(){return n.mShowPassword=!n.mShowPassword}),e(89," "),f(90,"i"),i(),e(91,`
                  `),s(92,Ot,4,1,"div",9),e(93,`
                `),i(),e(94,`
              `),i(),e(95,`
            `),i(),e(96,`
            `),t(97,"div",5),e(98,`
              `),t(99,"div",23),e(100,`
                `),f(101,"input",24),e(102,`\xA0
                `),t(103,"label",25),e(104,"Reset password?"),i(),e(105,`
                `),s(106,Gt,4,1,"div",9),e(107,`
              `),i(),e(108,`
            `),i(),e(109,`
          `),i(),e(110,`
          `),t(111,"div",26),e(112,`
            `),t(113,"button",27),e(114,"Cancel"),i(),e(115,`
            `),t(116,"button",28),e(117,"Submit"),i(),e(118,`
          `),i(),e(119,`
        `),i(),e(120,`

      `),i(),e(121,`
    `),i(),e(122,`
  `),i(),e(123,`
`),i()),r&2){let d,p,_,h,V,O;l("ngIf",n.mProgress()),m(9),l("formGroup",n.itemForm),m(11),L("ngModel",n.item.name),l("ngClass",v(26,K,n.itemForm.get("name").invalid&&(n.itemForm.get("name").dirty||n.itemForm.get("name").touched))),m(2),l("ngIf",n.itemForm.get("name").invalid&&(n.itemForm.get("name").dirty||n.itemForm.get("name").touched)),m(11),L("ngModel",n.item.email),l("ngClass",v(28,K,n.itemForm.get("email").invalid&&(n.itemForm.get("email").dirty||n.itemForm.get("email").touched))),m(2),l("ngIf",n.itemForm.get("email").invalid&&(n.itemForm.get("email").dirty||n.itemForm.get("email").touched)),m(11),L("ngModel",n.item.role_id),l("ngClass",v(30,K,((d=n.itemForm.get("role_id"))==null?null:d.invalid)&&(((d=n.itemForm.get("role_id"))==null?null:d.dirty)||((d=n.itemForm.get("role_id"))==null?null:d.touched)))),m(5),l("ngForOf",n.mRoles),m(3),l("ngIf",((p=n.itemForm.get("role_id"))==null?null:p.invalid)&&(((p=n.itemForm.get("role_id"))==null?null:p.dirty)||((p=n.itemForm.get("role_id"))==null?null:p.touched))),m(11),L("ngModel",n.item.status_id),l("ngClass",v(32,K,((_=n.itemForm.get("status_id"))==null?null:_.invalid)&&(((_=n.itemForm.get("status_id"))==null?null:_.dirty)||((_=n.itemForm.get("status_id"))==null?null:_.touched)))),m(5),l("ngForOf",n.mUserStatuses),m(3),l("ngIf",((h=n.itemForm.get("status_id"))==null?null:h.invalid)&&(((h=n.itemForm.get("status_id"))==null?null:h.dirty)||((h=n.itemForm.get("status_id"))==null?null:h.touched))),m(13),L("ngModel",n.item.password),l("ngClass",v(34,K,((V=n.itemForm.get("password"))==null?null:V.invalid)&&(((V=n.itemForm.get("password"))==null?null:V.dirty)||((V=n.itemForm.get("password"))==null?null:V.touched))))("type",n.mShowPassword?"text":"password"),m(2),$("aria-label",n.mShowPassword?"Hide password":"Show password"),m(2),ee(n.mShowPassword?"fa-solid fa-eye-slash":"fa-solid fa-eye"),m(2),l("ngIf",((O=n.itemForm.get("password"))==null?null:O.invalid)&&(((O=n.itemForm.get("password"))==null?null:O.dirty)||((O=n.itemForm.get("password"))==null?null:O.touched))),m(9),l("ngClass",v(36,K,n.itemForm.get("reset_password").invalid&&(n.itemForm.get("reset_password").dirty||n.itemForm.get("reset_password").touched))),m(5),l("ngIf",n.itemForm.get("reset_password").invalid&&(n.itemForm.get("reset_password").dirty||n.itemForm.get("reset_password").touched)),m(10),l("disabled",n.itemForm.invalid)}},dependencies:[b,H,E,w,M,F,I,T,P,A,re,oe,R,Xe,ne,q,D,j,B],encapsulation:2})}};function Wt(o,a){o&1&&f(0,"app-progress")}function Ht(o,a){if(o&1&&(t(0,"div",13),e(1),i()),o&2){let r=u();m(),g(r.item.name)}}function zt(o,a){if(o&1&&(t(0,"div",13),e(1),i()),o&2){let r=u();m(),g(r.item.email)}}function Yt(o,a){if(o&1&&(t(0,"div",13),e(1),i()),o&2){let r=u();m(),g(r.item.role==null?null:r.item.role.name)}}function Jt(o,a){if(o&1&&(t(0,"div",13),e(1,`
                  `),t(2,"span",14),e(3),i(),e(4,`
                `),i()),o&2){let r=u();m(2),l("ngClass",(r.item==null?null:r.item.status_id)===1?"bg-success":"bg-warning"),m(),g(r.item==null||r.item.status==null?null:r.item.status.name)}}var xe=class o{constructor(a,r,n,d){this.mUserService=a;this.mToastrService=r;this.mAppContextService=n;this.route=d;this.mProgress=y(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mUserService.getOneItem(this.id).subscribe({next:a=>{a&&(this.item=a,this.mProgress.set(!1))},error:a=>{a.error.message&&this.mToastrService.warning(a.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(c(U),c(N),c(k),c(ie))}}static{this.\u0275cmp=C({type:o,selectors:[["app-show"]],standalone:!1,decls:68,vars:5,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-12"],[1,"mb-3"],["for","name"],["class","text-muted",4,"ngIf"],[1,"col-md-6"],["for","role_id"],["for","investor_id"],[1,"mt-3","text-end"],["routerLink","/users","type","button",1,"btn","btn-light"],[1,"text-muted"],[1,"badge","rounded-pill",3,"ngClass"]],template:function(r,n){r&1&&(s(0,Wt,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"div"),e(10,`
          `),t(11,"div",3),e(12,`
            `),t(13,"div",4),e(14,`
              `),t(15,"div",5),e(16,`
                `),t(17,"label",6),e(18,"Name:"),i(),e(19,`
                `),s(20,Ht,2,1,"div",7),e(21,`
              `),i(),e(22,`
            `),i(),e(23,`
            `),t(24,"div",8),e(25,`
              `),t(26,"div",5),e(27,`
                `),t(28,"label",6),e(29,"Email:"),i(),e(30,`
                `),s(31,zt,2,1,"div",7),e(32,`
              `),i(),e(33,`
            `),i(),e(34,`
            `),t(35,"div",8),e(36,`
              `),t(37,"div",5),e(38,`
                `),t(39,"label",9),e(40,"Role:"),i(),e(41,`
                `),s(42,Yt,2,1,"div",7),e(43,`
              `),i(),e(44,`
            `),i(),e(45,`
            `),t(46,"div",4),e(47,`
              `),t(48,"div",5),e(49,`
                `),t(50,"label",10),e(51,"Status:"),i(),e(52,`
                `),s(53,Jt,5,2,"div",7),e(54,`
              `),i(),e(55,`
            `),i(),e(56,`
          `),i(),e(57,`
          `),t(58,"div",11),e(59,`
            `),t(60,"button",12),e(61,"Cancel"),i(),e(62,`
          `),i(),e(63,`
        `),i(),e(64,`

      `),i(),e(65,`
    `),i(),e(66,`
  `),i(),e(67,`
`),i()),r&2&&(l("ngIf",n.mProgress()),m(20),l("ngIf",n.item.name),m(11),l("ngIf",n.item.email),m(11),l("ngIf",n.item.role),m(11),l("ngIf",n.item.status))},dependencies:[b,E,w,M,F,I,T,P],encapsulation:2})}};var Kt=o=>({"is-invalid":o});function Qt(o,a){o&1&&f(0,"app-progress")}function Xt(o,a){o&1&&(t(0,"div"),e(1,"This field is required."),i())}function Zt(o,a){if(o&1&&(t(0,"div",14),e(1,`
                  `),s(2,Xt,2,0,"div",0),e(3,`
                `),i()),o&2){let r,n=u();m(2),l("ngIf",(r=n.itemForm.get("attachment").errors)==null?null:r.required)}}var _e=class o{constructor(a,r,n,d){this.mUserService=a;this.mToastrService=r;this.router=n;this.fb=d;this.mProgress=y(!1);this.itemForm=this.fb.group({attachment:["",x.required]})}onSubmit(a){let r=new FormData;r.append("attachment",this.attachment_file,this.attachment_file.name),r.append("_method","POST"),this.mProgress.set(!0),this.mUserService.importRegisteredFarmersItems(r).subscribe({next:n=>{n&&(this.mToastrService.success(n.message),this.router.navigateByUrl("/users"),this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onAttachmentChange(a){if(a.target.value){let r=a.target.files[0];this.attachment_file=r,console.log(this.attachment_file)}}static{this.\u0275fac=function(r){return new(r||o)(c(U),c(N),c(z),c(Y))}}static{this.\u0275cmp=C({type:o,selectors:[["app-import"]],standalone:!1,decls:42,vars:7,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","attachment",1,"col-form-label","required"],["href","assets/Registered-Farmers-Template.xlsx",1,"btn","btn-link","btn-sm"],["formControlName","attachment","type","file",1,"form-control",3,"change","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/users","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"]],template:function(r,n){r&1&&(s(0,Qt,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"form",3),S("ngSubmit",function(){return n.onSubmit(n.itemForm.value)}),e(10,`
          `),t(11,"div",4),e(12,`
            `),t(13,"div",5),e(14,`
              `),t(15,"div",6),e(16,`
                `),t(17,"label",7),e(18,"Registered Farmers File:"),t(19,"a",8),e(20,"Download Template"),i()(),e(21,`
                `),t(22,"input",9),S("change",function(p){return n.onAttachmentChange(p)}),i(),e(23,`
                `),s(24,Zt,4,1,"div",10),e(25,`
              `),i(),e(26,`
            `),i(),e(27,`
          `),i(),e(28,`
          `),t(29,"div",11),e(30,`
            `),t(31,"button",12),e(32,"Cancel"),i(),e(33,`
            `),t(34,"button",13),e(35,"Submit"),i(),e(36,`
          `),i(),e(37,`
        `),i(),e(38,`

      `),i(),e(39,`
    `),i(),e(40,`
  `),i(),e(41,`
`),i()),r&2&&(l("ngIf",n.mProgress()),m(9),l("formGroup",n.itemForm),m(13),l("ngClass",v(5,Kt,n.itemForm.get("attachment").invalid&&(n.itemForm.get("attachment").dirty||n.itemForm.get("attachment").touched))),m(2),l("ngIf",n.itemForm.get("attachment").invalid&&(n.itemForm.get("attachment").dirty||n.itemForm.get("attachment").touched)),m(10),l("disabled",n.itemForm.invalid))},dependencies:[b,E,w,M,F,I,T,P,A,R,q,D,j,B],encapsulation:2})}};var $t=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:ae,data:{title:"Users"}},{path:"create",component:ge,data:{title:"Users / Create"}},{path:"edit/:id",component:ve,data:{title:"Users / Edit"}},{path:"show/:id",component:xe,data:{title:"Users / Show"}},{path:"import",component:_e,data:{title:"Users / Import"}}],Se=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=Z({type:o})}static{this.\u0275inj=X({imports:[te,we.forChild($t),we]})}};var it=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=Z({type:o})}static{this.\u0275inj=X({imports:[te,Se,Qe,Oe,Ge,We,He,ze,Ke,et,Ve]})}};export{it as UserModule};
