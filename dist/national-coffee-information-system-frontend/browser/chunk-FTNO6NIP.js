import{a as Et}from"./chunk-D5MIKHAE.js";import{b as J,c as v,d as Q,e as X,f as ft,g as xt,h as Z,i as ke,j as ee,k as te,l as ae,m as le,n as de,o as se,p as yt}from"./chunk-23CE7JWP.js";import{a as D}from"./chunk-JAYZ5T5X.js";import{a as W,b as Me,c as h,e as A}from"./chunk-43EP33IB.js";import{$ as dt,Ca as ct,Da as _t,Ea as vt,G as He,Ja as gt,M as mt,Q as Pe,R as at,X as $,Y as K,_ as lt,c as j,d as H,e as N,g as it,h as nt,ia as st,j as Te,ka as z,la as Y,n as rt,na as pt,o as ot,ta as ut,v as U,x as me,y as q}from"./chunk-TH6KB4EO.js";import{Cb as l,Cc as Ie,Db as o,Dc as Ve,Eb as n,Ec as Ge,Fb as f,Hc as tt,Na as Je,Oa as Qe,Ob as re,S as Ye,Sa as a,Sb as S,T as he,Ub as u,W as je,aa as V,ab as g,ba as G,cc as Xe,fb as k,gb as Ee,hc as e,ic as _,jc as Ze,kc as Fe,lb as d,ma as x,mc as I,nc as T,oc as P,sc as b,tc as pe,wc as w,xc as c,yc as et}from"./chunk-3FRFLAYL.js";import{a as Se,b as Ce,e as ht}from"./chunk-2WH2EVR6.js";var bt=ht(Et());var E=class r{constructor(m,t){this.mAppContextService=m;this.http=t}allItems(){let m=`${W.base_url}/movement-permits`;return this.http.get(m,this.mAppContextService.getHttpOptions())}createItem(m){let t=`${W.base_url}/movement-permits`;return this.http.post(t,m)}getOneItem(m){let t=`${W.base_url}/movement-permits/${m}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}updateItem(m,t){let i=`${W.base_url}/movement-permits/${t}`;return this.http.post(i,m)}deleteItem(m){let t=`${W.base_url}/movement-permits/${m.id}`;return this.http.delete(t,this.mAppContextService.getHttpOptions())}paginateItems(m){return this.http.get(m,this.mAppContextService.getHttpOptions())}searchItems(m){let t=`${W.base_url}/search-movement-permits`;return this.http.post(t,m,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let m=`${W.base_url}/unpaginated-items-movement-permits`;return this.http.get(m,this.mAppContextService.getHttpOptions())}filterPermitTypes(m){let t=`${W.base_url}/filter-permit-types/${m}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}nextPreviousStatusItem(m){let t=`${W.base_url}/next-previous-status-process-movement-permits/${m}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}reviewApplicationItem(m){let t=`${W.base_url}/review-process-movement-permits/${m.id}`;return this.http.post(t,m,this.mAppContextService.getHttpOptions())}approvalApplicationItem(m){let t=`${W.base_url}/approve-process-movement-permits/${m.id}`;return this.http.post(t,m,this.mAppContextService.getHttpOptions())}onDownloadPermit(m){let t=new rt;t=t.set("Accept","application/pdf");let i=`${W.base_url}/movement-permits-pdf/${m.id}`;return this.http.get(i,{headers:t,responseType:"blob"})}static{this.\u0275fac=function(t){return new(t||r)(je(h),je(ot))}}static{this.\u0275prov=Ye({token:r,factory:r.\u0275fac,providedIn:"root"})}};var Ft=r=>({"is-invalid":r}),Ue=()=>[1],It=r=>["/movement-permits/process",r],Tt=(r,m,t,i,s,p,y)=>({"bg-secondary":r,"bg-info":m,"bg-dark":t,"bg-warning":i,"bg-success":s,"bg-primary":p,"bg-danger":y}),Pt=()=>[2],Mt=(r,m)=>({active:r,disabled:m});function kt(r,m){r&1&&f(0,"app-progress")}function wt(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Nt(r,m){if(r&1&&(o(0,"div",16),e(1,`
                  `),d(2,wt,2,0,"div",1),e(3,`
                `),n()),r&2){let t=u();a(2),l("ngIf",t.search_term.errors==null?null:t.search_term.errors.required)}}function qt(r,m){if(r&1&&(o(0,"span",30),e(1),n()),r&2){let t=u().$implicit;l("routerLink",pe("/payments/show/",t.payment_id))("ngClass",(t.payment==null?null:t.payment.status_id)===1?"chip-danger":"chip-success"),a(),_(t.payment==null?null:t.payment.status.name)}}function At(r,m){if(r&1){let t=re();o(0,"span"),e(1,`
                    `),o(2,"button",31),S("click",function(){V(t);let s=u().$implicit,p=u(2);return G(p.onDownloadPermit(s))}),e(3,"Download"),n(),e(4,`
                  `),n()}}function Dt(r,m){if(r&1&&(o(0,"button",32),e(1," "),f(2,"i",33),n()),r&2){let t=u().$implicit;l("routerLink",pe("/movement-permits/edit/",t.id))}}function Bt(r,m){if(r&1){let t=re();o(0,"button",34),S("click",function(){V(t);let s=u().$implicit,p=u(2);return G(p.onDelete(s))}),f(1,"i",35),n()}}function Ot(r,m){if(r&1&&(o(0,"tr"),e(1,`
                `),o(2,"td"),e(3),Ve(4,"number"),n(),e(5,`
                `),o(6,"td")(7,"a",22),e(8),n()(),e(9,`
                `),o(10,"td"),e(11),n(),e(12,`
                `),o(13,"td"),e(14),n(),e(15,`
                `),o(16,"td")(17,"span",23),e(18),n()(),e(19,`
                `),o(20,"td"),e(21),n(),e(22,`
                `),o(23,"td"),d(24,qt,2,4,"span",24),n(),e(25,`
                `),o(26,"td"),e(27,`
                  `),d(28,At,5,0,"span",1),e(29,`
                `),n(),e(30,`
                `),o(31,"td"),e(32),Ve(33,"date"),n(),e(34,`
                `),o(35,"td"),e(36,`
                  `),o(37,"div",25),e(38,`
                    `),o(39,"button",26),f(40,"i",27),n(),e(41,`
                    `),d(42,Dt,3,2,"button",28),e(43,`
                    `),d(44,Bt,2,0,"button",29),e(45,`
                  `),n(),e(46,`
                `),n(),e(47,`
              `),n()),r&2){let t=m.$implicit,i=m.index,s=u(2);a(3),Ze("",Ge(4,17,s.mPageFrom+i),"."),a(4),l("routerLink",pe("/movement-permits/show/",t.id)),a(),_(t.application_number),a(3),_(t.user==null?null:t.user.name),a(3),_(t.type==null?null:t.type.name),a(3),l("routerLink",s.mAppContextService.hasTypes(w(21,Ue))?c(22,It,t.id):null)("ngClass",Ie(24,Tt,t.status_id==1,t.status_id==2,t.status_id==3,t.status_id==4,t.status_id==5,t.status_id==6,t.status_id==7)),a(),_(t==null||t.status==null?null:t.status.name),a(3),_(t.issuing_body==null?null:t.issuing_body.alias),a(3),l("ngIf",t.payment),a(4),l("ngIf",t.status_id===5),a(4),_(Ge(33,19,t.created_at)),a(7),l("routerLink",pe("/movement-permits/show/",t.id)),a(3),l("ngIf",s.mAppContextService.hasRoles(w(32,Ue))||s.mAppContextService.hasTypes(w(33,Pt))&&(t.status_id==1||t.status_id==2)),a(2),l("ngIf",s.mAppContextService.hasRoles(w(34,Ue)))}}function Rt(r,m){if(r&1&&(o(0,"div",17),e(1,`
          `),o(2,"table",18),e(3,`
            `),o(4,"thead",19),e(5,`
              `),o(6,"tr"),e(7,`
                `),o(8,"th",20),e(9,"#"),n(),e(10,`
                `),o(11,"th",20),e(12,"Number"),n(),e(13,`
                `),o(14,"th",20),e(15,"Applicant"),n(),e(16,`
                `),o(17,"th",20),e(18,"Type"),n(),e(19,`
                `),o(20,"th",20),e(21,"Status"),n(),e(22,`
                `),o(23,"th",20),e(24,"Issuing Body"),n(),e(25,`
                `),o(26,"th",20),e(27,"Payment"),n(),e(28,`
                `),o(29,"th",20),e(30,"Permit"),n(),e(31,`
                `),o(32,"th",20),e(33,"Created"),n(),e(34,`
                `),o(35,"th",20),e(36,"Action"),n(),e(37,`
              `),n(),e(38,`
            `),n(),e(39,`
            `),o(40,"tbody"),e(41,`
              `),d(42,Ot,48,35,"tr",21),e(43,`
            `),n(),e(44,`
          `),n(),e(45,`
        `),n()),r&2){let t=u();a(42),l("ngForOf",t.mMovementPermits)}}function Lt(r,m){if(r&1){let t=re();o(0,"li",38),e(1,`
              `),o(2,"a",39),S("click",function(){let s=V(t).$implicit,p=u(2);return G(p.onChangePage(s.url))}),n(),e(3,`
            `),n()}if(r&2){let t=m.$implicit;l("ngClass",et(2,Mt,t.active,!t.url)),a(2),l("innerHTML",t.label,Je)}}function Wt(r,m){if(r&1&&(o(0,"div"),e(1,`
          `),o(2,"ul",36),e(3,`
            `),d(4,Lt,4,5,"li",37),e(5,`
          `),n(),e(6,`
        `),n()),r&2){let t=u();a(4),l("ngForOf",t.links)}}function jt(r,m){r&1&&(e(0,`
          `),o(1,"p",40),e(2,"No items"),n(),e(3,`
        `))}var we=class r{constructor(m,t,i){this.mMovementPermitService=m;this.mToastrService=t;this.mAppContextService=i;this.mMovementPermits={};this.links=[];this.mProgress=x(!1)}ngOnInit(){this.index(),this.search_term=new xt("",v.required),this.itemForm=new ft({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mMovementPermitService.allItems().subscribe({next:m=>{m&&(this.mPageFrom=m.from,this.mMovementPermits=m.data,this.links=m.links),this.mProgress.set(!1)},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onChangePage(m){this.mProgress.set(!0),this.mMovementPermitService.paginateItems(m).subscribe({next:t=>{t&&(this.mPageFrom=t.from,this.mMovementPermits=t.data,this.links=t.links,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDelete(m){bt.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+m.application_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(i=>{i.isConfirmed&&(this.mProgress.set(!0),this.mMovementPermitService.deleteItem(m).subscribe({next:s=>{s&&(this.mMovementPermits=this.mMovementPermits.filter(p=>p.id!==m.id),this.mToastrService.warning(s.message),this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}}))})}onSubmit(m){this.mProgress.set(!0),this.mMovementPermitService.searchItems(m).subscribe({next:t=>{t&&(this.mMovementPermits=t.salutations,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onSearch(m){this.mProgress.set(!0),this.mMovementPermitService.searchItems(m).subscribe({next:t=>{t&&(this.mMovementPermits=t.data,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDownloadPermit(m){this.mProgress.set(!0),this.mMovementPermitService.onDownloadPermit(m).subscribe({next:t=>{if(t){this.mToastrService.success(t.message);let s=t;var i=URL.createObjectURL(s);window.open(i,"_blank"),this.mProgress.set(!1)}},error:t=>{t.error.message&&this.mToastrService.error(t.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||r)(g(E),g(A),g(h))}}static{this.\u0275cmp=k({type:r,selectors:[["app-index"]],standalone:!1,decls:54,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/movement-permits/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],["class","chip chip-clickable",3,"routerLink","ngClass",4,"ngIf"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],["class","btn btn-dark btn-sm me-1",3,"routerLink",4,"ngIf"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"chip","chip-clickable",3,"routerLink","ngClass"],[1,"btn","btn-link","btn-sm",3,"click"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(t,i){if(t&1&&(d(0,kt,1,0,"app-progress",1),o(1,"c-row"),e(2,`
  `),o(3,"c-col",2),e(4,`
    `),o(5,"c-card",3),e(6,`
      `),o(7,"c-card-header"),e(8,`
        `),o(9,"div",4),e(10,`
          `),o(11,"div",5),e(12,`
            `),o(13,"a",6),e(14,`
              `),f(15,"i",7),e(16,` Add
            `),n(),e(17,`
          `),n(),e(18,`
          `),o(19,"div"),e(20,`
            `),o(21,"form",8),S("ngSubmit",function(){return i.onSearch(i.itemForm.value)}),e(22,`
              `),o(23,"div",9),e(24,`
                `),f(25,"input",10),e(26,`
                `),o(27,"div",11),e(28,`
                  `),o(29,"button",12),e(30,`
                    `),f(31,"i",13),e(32,`
                  `),n(),e(33,`
                `),n(),e(34,`
                `),d(35,Nt,4,1,"div",14),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
          `),n(),e(39,`
        `),n(),e(40,`
      `),n(),e(41,`
      `),o(42,"c-card-body"),e(43,`

        `),d(44,Rt,46,1,"div",15),e(45,`

        `),d(46,Wt,7,1,"div",1),e(47,`

        `),d(48,jt,4,0,"ng-template",null,0,tt),e(50,`

      `),n(),e(51,`
    `),n(),e(52,`
  `),n(),e(53,`
`),n()),t&2){let s=Xe(49);l("ngIf",i.mProgress()),a(21),l("formGroup",i.itemForm),a(4),l("ngClass",c(7,Ft,i.search_term.invalid&&(i.search_term.dirty||i.search_term.touched))),a(10),l("ngIf",i.search_term.invalid&&(i.search_term.dirty||i.search_term.touched)),a(9),l("ngIf",i.mMovementPermits.length>0)("ngIfElse",s),a(2),l("ngIf",i.links)}},dependencies:[j,H,N,q,D,$,K,lt,z,Y,_t,ct,Z,J,Q,X,te,ee,nt,it],encapsulation:2})}};var M=r=>({"is-invalid":r});function Vt(r,m){r&1&&f(0,"app-progress")}function Gt(r,m){if(r&1&&(o(0,"option",40),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),Fe("",t.name," (",t.alias,")")}}function Ht(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Ut(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Ht,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("issuing_body_id"))==null||t.errors==null?null:t.errors.required)}}function $t(r,m){if(r&1&&(o(0,"option",40),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Kt(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function zt(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Kt,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("type_id"))==null||t.errors==null?null:t.errors.required)}}function Yt(r,m){if(r&1&&(o(0,"option",40),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Jt(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Qt(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Jt,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("county_id"))==null||t.errors==null?null:t.errors.required)}}function Xt(r,m){if(r&1&&(o(0,"div",5),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",42),e(5,"County:"),n(),e(6,`
                `),o(7,"select",43),e(8,`
                  `),o(9,"option",9),e(10,"--- Select county ---"),n(),e(11,`
                  `),d(12,Yt,2,3,"option",10),e(13,`
                `),n(),e(14,`
                `),d(15,Qt,4,1,"div",11),e(16,`
              `),n(),e(17,`
            `),n()),r&2){let t,i,s=u();a(7),l("ngClass",c(3,M,((t=s.itemForm.get("county_id"))==null?null:t.invalid)&&(((t=s.itemForm.get("county_id"))==null?null:t.dirty)||((t=s.itemForm.get("county_id"))==null?null:t.touched)))),a(5),l("ngForOf",s.mCounties),a(3),l("ngIf",((i=s.itemForm.get("county_id"))==null?null:i.invalid)&&(((i=s.itemForm.get("county_id"))==null?null:i.dirty)||((i=s.itemForm.get("county_id"))==null?null:i.touched)))}}function Zt(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function ei(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Zt,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("mark").errors)==null?null:t.required)}}function ti(r,m){if(r&1&&(o(0,"option",40),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function ii(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function ni(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,ii,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("coffee_species_id"))==null||t.errors==null?null:t.errors.required)}}function ri(r,m){if(r&1&&(o(0,"option",40),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function oi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function mi(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,oi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("coffee_form_id"))==null||t.errors==null?null:t.errors.required)}}function ai(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function li(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,ai,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("number_of_bags").errors)==null?null:t.required)}}function di(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function si(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,di,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("origin").errors)==null?null:t.required)}}function pi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function ui(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,pi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("destination").errors)==null?null:t.required)}}function ci(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function _i(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,ci,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("distance").errors)==null?null:t.required)}}function vi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function gi(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,vi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("vehicle_registration_number").errors)==null?null:t.required)}}function fi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function xi(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,fi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("driver_name").errors)==null?null:t.required)}}function yi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function bi(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,yi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("driver_id_number").errors)==null?null:t.required)}}function Si(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Ci(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Si,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("booking_slip").errors)==null?null:t.required)}}function hi(r,m){if(r&1){let t=re();o(0,"div",15),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",44),e(5,"Booking Slip:"),n(),e(6,`
                `),o(7,"input",45),S("change",function(s){V(t);let p=u();return G(p.onBookingSlipChange(s))}),n(),e(8,`
                `),d(9,Ci,4,1,"div",11),e(10,`
              `),n(),e(11,`
            `),n()}if(r&2){let t=u();a(7),l("ngClass",c(2,M,t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))}}function Ei(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Fi(r,m){if(r&1&&(o(0,"div",41),e(1,`
                  `),d(2,Ei,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("booking_slip_number").errors)==null?null:t.required)}}function Ii(r,m){if(r&1&&(o(0,"div",15),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",46),e(5,"Booking Slip Number:"),n(),e(6,`
                `),f(7,"input",47),e(8,`
                `),d(9,Fi,4,1,"div",11),e(10,`
              `),n(),e(11,`
            `),n()),r&2){let t=u();a(7),l("ngClass",c(2,M,t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))}}var qe=class r{constructor(m,t,i,s,p){this.mMovementPermitService=m;this.mToastrService=t;this.mAppContextService=i;this.router=s;this.fb=p;this.mProgress=x(!1);this.itemForm=this.fb.group({issuing_body_id:["",v.required],type_id:["",v.required],county_id:["",v.nullValidator],mark:["",v.nullValidator],coffee_species_id:["",v.required],coffee_form_id:["",v.required],number_of_bags:["",v.required],origin:["",v.required],destination:["",v.required],distance:["",v.required],vehicle_registration_number:["",v.required],driver_name:["",v.required],driver_id_number:["",v.required],booking_slip:["",v.nullValidator],booking_slip_number:["",v.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(m){let t=new FormData;t.append("issuing_body_id",m.issuing_body_id),t.append("type_id",m.type_id),t.append("county_id",m.county_id),t.append("mark",m.mark),t.append("coffee_species_id",m.coffee_species_id),t.append("coffee_form_id",m.coffee_form_id),t.append("number_of_bags",m.number_of_bags),t.append("origin",m.origin),t.append("destination",m.destination),t.append("distance",m.distance),t.append("vehicle_registration_number",m.vehicle_registration_number),t.append("driver_name",m.driver_name),t.append("driver_id_number",m.driver_id_number),this.booking_slip_file?t.append("booking_slip",this.booking_slip_file):t.append("booking_slip",""),t.append("booking_slip_number",m.booking_slip_number),t.append("_method","POST"),this.mProgress.set(!0),this.mMovementPermitService.createItem(t).subscribe({next:i=>{if(i){if(i.status=="success"){this.mToastrService.success(i.message);let s=i.data.payment;s?this.router.navigateByUrl("/payments/show/"+s.id):this.router.navigateByUrl("/movement-permits")}else this.mToastrService.warning(i.message);this.mProgress.set(!1)}},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mMovementPermitService.unpaginatedItems().subscribe({next:m=>{m&&(this.mIssuingBodies=m.data.issuing_bodies,this.mCoffeeSpecies=m.data.coffee_species,this.mCoffeeForms=m.data.coffee_forms,this.mCounties=m.data.counties,this.mProgress.set(!1))},error:m=>{this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onIssuingBodyChange(m){let t=m.value;this.mProgress.set(!0),this.mMovementPermitService.filterPermitTypes(t).subscribe({next:i=>{i&&(this.mMovementPermitTypes=i,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onBookingSlipChange(m){if(m.target.value){let t=m.target.files[0];this.booking_slip_file=t}}static{this.\u0275fac=function(t){return new(t||r)(g(E),g(A),g(h),g(me),g(se))}}static{this.\u0275cmp=k({type:r,selectors:[["app-create"]],standalone:!1,decls:213,vars:58,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","issuing_body_id",1,"col-form-label","required1"],["formControlName","issuing_body_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngClass"],["class","col-md-12",4,"ngIf"],[1,"col-md-6"],["for","mark",1,"col-form-label","required1"],["formControlName","mark","type","text",1,"form-control",3,"ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngClass"],["for","number_of_bags",1,"col-form-label","required"],["formControlName","number_of_bags","type","number",1,"form-control",3,"ngClass"],["for","origin",1,"col-form-label","required"],["formControlName","origin","type","text",1,"form-control",3,"ngClass"],["for","destination",1,"col-form-label","required"],["formControlName","destination","type","text",1,"form-control",3,"ngClass"],["for","distance",1,"col-form-label","required"],["formControlName","distance","type","number",1,"form-control",3,"ngClass"],["for","vehicle_registration_number",1,"col-form-label","required"],["formControlName","vehicle_registration_number","type","text",1,"form-control",3,"ngClass"],["for","driver_name",1,"col-form-label","required"],["formControlName","driver_name","type","text",1,"form-control",3,"ngClass"],["for","driver_id_number",1,"col-form-label","required"],["formControlName","driver_id_number","type","text",1,"form-control",3,"ngClass"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngClass"],["for","booking_slip",1,"col-form-label","required"],["formControlName","booking_slip","type","file",1,"form-control",3,"change","ngClass"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngClass"]],template:function(t,i){if(t&1&&(d(0,Vt,1,0,"app-progress",0),o(1,"c-row"),e(2,`
  `),o(3,"c-col",1),e(4,`
    `),o(5,"c-card",2),e(6,`
      `),o(7,"c-card-body"),e(8,`

        `),o(9,"form",3),S("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),e(10,`
          `),o(11,"div",4),e(12,`
            `),o(13,"div",5),e(14,`
              `),o(15,"div",6),e(16,`
                `),o(17,"label",7),e(18,"Issuing Body:"),n(),e(19,`
                `),o(20,"select",8),S("change",function(p){return i.onIssuingBodyChange(p.target)}),e(21,`
                  `),o(22,"option",9),e(23,"--- Select body ---"),n(),e(24,`
                  `),d(25,Gt,2,4,"option",10),e(26,`
                `),n(),e(27,`
                `),d(28,Ut,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),o(32,"div",5),e(33,`
              `),o(34,"div",6),e(35,`
                `),o(36,"label",12),e(37,"Movement Permit Type:"),n(),e(38,`
                `),o(39,"select",13),e(40,`
                  `),o(41,"option",9),e(42,"--- Select type ---"),n(),e(43,`
                  `),d(44,$t,2,3,"option",10),e(45,`
                `),n(),e(46,`
                `),d(47,zt,4,1,"div",11),e(48,`
              `),n(),e(49,`
            `),n(),e(50,`
            `),d(51,Xt,18,5,"div",14),e(52,`
            `),o(53,"div",15),e(54,`
              `),o(55,"div",6),e(56,`
                `),o(57,"label",16),e(58,"Mark:"),n(),e(59,`
                `),f(60,"input",17),e(61,`
                `),d(62,ei,4,1,"div",11),e(63,`
              `),n(),e(64,`
            `),n(),e(65,`
            `),o(66,"div",15),e(67,`
              `),o(68,"div",6),e(69,`
                `),o(70,"label",18),e(71,"Coffee Species:"),n(),e(72,`
                `),o(73,"select",19),e(74,`
                  `),o(75,"option",9),e(76,"--- Select species ---"),n(),e(77,`
                  `),d(78,ti,2,3,"option",10),e(79,`
                `),n(),e(80,`
                `),d(81,ni,4,1,"div",11),e(82,`
              `),n(),e(83,`
            `),n(),e(84,`
            `),o(85,"div",15),e(86,`
              `),o(87,"div",6),e(88,`
                `),o(89,"label",20),e(90,"Coffee Form:"),n(),e(91,`
                `),o(92,"select",21),e(93,`
                  `),o(94,"option",9),e(95,"--- Select form ---"),n(),e(96,`
                  `),d(97,ri,2,3,"option",10),e(98,`
                `),n(),e(99,`
                `),d(100,mi,4,1,"div",11),e(101,`
              `),n(),e(102,`
            `),n(),e(103,`
            `),o(104,"div",15),e(105,`
              `),o(106,"div",6),e(107,`
                `),o(108,"label",22),e(109,"Number of Bags (60 Kg Bags):"),n(),e(110,`
                `),f(111,"input",23),e(112,`
                `),d(113,li,4,1,"div",11),e(114,`
              `),n(),e(115,`
            `),n(),e(116,`
            `),o(117,"div",15),e(118,`
              `),o(119,"div",6),e(120,`
                `),o(121,"label",24),e(122,"Moving From (Origin):"),n(),e(123,`
                `),f(124,"input",25),e(125,`
                `),d(126,si,4,1,"div",11),e(127,`
              `),n(),e(128,`
            `),n(),e(129,`
            `),o(130,"div",15),e(131,`
              `),o(132,"div",6),e(133,`
                `),o(134,"label",26),e(135,"To (Destination):"),n(),e(136,`
                `),f(137,"input",27),e(138,`
                `),d(139,ui,4,1,"div",11),e(140,`
              `),n(),e(141,`
            `),n(),e(142,`
            `),o(143,"div",5),e(144,`
              `),o(145,"div",6),e(146,`
                `),o(147,"label",28),e(148,"Distance (KM):"),n(),e(149,`
                `),f(150,"input",29),e(151,`
                `),d(152,_i,4,1,"div",11),e(153,`
              `),n(),e(154,`
            `),n(),e(155,`
             `),o(156,"div",5),e(157,`
              `),o(158,"div",6),e(159,`
                `),o(160,"label",30),e(161,"Vehicle/Wagon Registration Number:"),n(),e(162,`
                `),f(163,"input",31),e(164,`
                `),d(165,gi,4,1,"div",11),e(166,`
              `),n(),e(167,`
            `),n(),e(168,`
            `),o(169,"div",15),e(170,`
              `),o(171,"div",6),e(172,`
                `),o(173,"label",32),e(174,"Driver(s) Name:"),n(),e(175,`
                `),f(176,"input",33),e(177,`
                `),d(178,xi,4,1,"div",11),e(179,`
              `),n(),e(180,`
            `),n(),e(181,`
            `),o(182,"div",15),e(183,`
              `),o(184,"div",6),e(185,`
                `),o(186,"label",34),e(187,"Driver(s) ID Number:"),n(),e(188,`
                `),f(189,"input",35),e(190,`
                `),d(191,bi,4,1,"div",11),e(192,`
              `),n(),e(193,`
            `),n(),e(194,`
            `),d(195,hi,12,4,"div",36),e(196,`
            `),d(197,Ii,12,4,"div",36),e(198,`
          `),n(),e(199,`
          `),o(200,"div",37),e(201,`
            `),o(202,"button",38),e(203,"Cancel"),n(),e(204,`
            `),o(205,"button",39),e(206,"Submit"),n(),e(207,`
          `),n(),e(208,`
        `),n(),e(209,`

      `),n(),e(210,`
    `),n(),e(211,`
  `),n(),e(212,`
`),n()),t&2){let s,p,y,C,be,B,O,R,L,ie,ne;l("ngIf",i.mProgress()),a(9),l("formGroup",i.itemForm),a(11),l("ngClass",c(34,M,((s=i.itemForm.get("issuing_body_id"))==null?null:s.invalid)&&(((s=i.itemForm.get("issuing_body_id"))==null?null:s.dirty)||((s=i.itemForm.get("issuing_body_id"))==null?null:s.touched)))),a(5),l("ngForOf",i.mIssuingBodies),a(3),l("ngIf",((p=i.itemForm.get("issuing_body_id"))==null?null:p.invalid)&&(((p=i.itemForm.get("issuing_body_id"))==null?null:p.dirty)||((p=i.itemForm.get("issuing_body_id"))==null?null:p.touched))),a(11),l("ngClass",c(36,M,((y=i.itemForm.get("type_id"))==null?null:y.invalid)&&(((y=i.itemForm.get("type_id"))==null?null:y.dirty)||((y=i.itemForm.get("type_id"))==null?null:y.touched)))),a(5),l("ngForOf",i.mMovementPermitTypes),a(3),l("ngIf",((C=i.itemForm.get("type_id"))==null?null:C.invalid)&&(((C=i.itemForm.get("type_id"))==null?null:C.dirty)||((C=i.itemForm.get("type_id"))==null?null:C.touched))),a(4),l("ngIf",((be=i.itemForm.get("issuing_body_id"))==null?null:be.value)==2),a(9),l("ngClass",c(38,M,i.itemForm.get("mark").invalid&&(i.itemForm.get("mark").dirty||i.itemForm.get("mark").touched))),a(2),l("ngIf",i.itemForm.get("mark").invalid&&(i.itemForm.get("mark").dirty||i.itemForm.get("mark").touched)),a(11),l("ngClass",c(40,M,((B=i.itemForm.get("coffee_species_id"))==null?null:B.invalid)&&(((B=i.itemForm.get("coffee_species_id"))==null?null:B.dirty)||((B=i.itemForm.get("coffee_species_id"))==null?null:B.touched)))),a(5),l("ngForOf",i.mCoffeeSpecies),a(3),l("ngIf",((O=i.itemForm.get("coffee_species_id"))==null?null:O.invalid)&&(((O=i.itemForm.get("coffee_species_id"))==null?null:O.dirty)||((O=i.itemForm.get("coffee_species_id"))==null?null:O.touched))),a(11),l("ngClass",c(42,M,((R=i.itemForm.get("coffee_form_id"))==null?null:R.invalid)&&(((R=i.itemForm.get("coffee_form_id"))==null?null:R.dirty)||((R=i.itemForm.get("coffee_form_id"))==null?null:R.touched)))),a(5),l("ngForOf",i.mCoffeeForms),a(3),l("ngIf",((L=i.itemForm.get("coffee_form_id"))==null?null:L.invalid)&&(((L=i.itemForm.get("coffee_form_id"))==null?null:L.dirty)||((L=i.itemForm.get("coffee_form_id"))==null?null:L.touched))),a(11),l("ngClass",c(44,M,i.itemForm.get("number_of_bags").invalid&&(i.itemForm.get("number_of_bags").dirty||i.itemForm.get("number_of_bags").touched))),a(2),l("ngIf",i.itemForm.get("number_of_bags").invalid&&(i.itemForm.get("number_of_bags").dirty||i.itemForm.get("number_of_bags").touched)),a(11),l("ngClass",c(46,M,i.itemForm.get("origin").invalid&&(i.itemForm.get("origin").dirty||i.itemForm.get("origin").touched))),a(2),l("ngIf",i.itemForm.get("origin").invalid&&(i.itemForm.get("origin").dirty||i.itemForm.get("origin").touched)),a(11),l("ngClass",c(48,M,i.itemForm.get("destination").invalid&&(i.itemForm.get("destination").dirty||i.itemForm.get("destination").touched))),a(2),l("ngIf",i.itemForm.get("destination").invalid&&(i.itemForm.get("destination").dirty||i.itemForm.get("destination").touched)),a(11),l("ngClass",c(50,M,i.itemForm.get("distance").invalid&&(i.itemForm.get("distance").dirty||i.itemForm.get("distance").touched))),a(2),l("ngIf",i.itemForm.get("distance").invalid&&(i.itemForm.get("distance").dirty||i.itemForm.get("distance").touched)),a(11),l("ngClass",c(52,M,i.itemForm.get("vehicle_registration_number").invalid&&(i.itemForm.get("vehicle_registration_number").dirty||i.itemForm.get("vehicle_registration_number").touched))),a(2),l("ngIf",i.itemForm.get("vehicle_registration_number").invalid&&(i.itemForm.get("vehicle_registration_number").dirty||i.itemForm.get("vehicle_registration_number").touched)),a(11),l("ngClass",c(54,M,i.itemForm.get("driver_name").invalid&&(i.itemForm.get("driver_name").dirty||i.itemForm.get("driver_name").touched))),a(2),l("ngIf",i.itemForm.get("driver_name").invalid&&(i.itemForm.get("driver_name").dirty||i.itemForm.get("driver_name").touched)),a(11),l("ngClass",c(56,M,i.itemForm.get("driver_id_number").invalid&&(i.itemForm.get("driver_id_number").dirty||i.itemForm.get("driver_id_number").touched))),a(2),l("ngIf",i.itemForm.get("driver_id_number").invalid&&(i.itemForm.get("driver_id_number").dirty||i.itemForm.get("driver_id_number").touched)),a(4),l("ngIf",((ie=i.itemForm.get("issuing_body_id"))==null?null:ie.value)==2),a(2),l("ngIf",((ne=i.itemForm.get("issuing_body_id"))==null?null:ne.value)==2),a(8),l("disabled",i.itemForm.invalid)}},dependencies:[j,H,N,q,D,$,K,z,Y,Z,le,de,J,ke,ae,Q,X,te,ee],encapsulation:2})}};var F=r=>({"is-invalid":r});function Ti(r,m){r&1&&f(0,"app-progress")}function Pi(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),Fe("",t.name," (",t.alias,")")}}function Mi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function ki(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Mi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("issuing_body_id"))==null||t.errors==null?null:t.errors.required)}}function wi(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Ni(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function qi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Ni,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("type_id"))==null||t.errors==null?null:t.errors.required)}}function Ai(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Di(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Bi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Di,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("county_id"))==null||t.errors==null?null:t.errors.required)}}function Oi(r,m){if(r&1){let t=re();o(0,"div",5),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",43),e(5,"County:"),n(),e(6,`
                `),o(7,"select",44),P("ngModelChange",function(s){V(t);let p=u();return T(p.item.county_id,s)||(p.item.county_id=s),G(s)}),e(8,`
                  `),o(9,"option",9),e(10,"--- Select county ---"),n(),e(11,`
                  `),d(12,Ai,2,3,"option",10),e(13,`
                `),n(),e(14,`
                `),d(15,Bi,4,1,"div",11),e(16,`
              `),n(),e(17,`
            `),n()}if(r&2){let t,i,s=u();a(7),I("ngModel",s.item.county_id),l("ngClass",c(4,F,((t=s.itemForm.get("county_id"))==null?null:t.invalid)&&(((t=s.itemForm.get("county_id"))==null?null:t.dirty)||((t=s.itemForm.get("county_id"))==null?null:t.touched)))),a(5),l("ngForOf",s.mCounties),a(3),l("ngIf",((i=s.itemForm.get("county_id"))==null?null:i.invalid)&&(((i=s.itemForm.get("county_id"))==null?null:i.dirty)||((i=s.itemForm.get("county_id"))==null?null:i.touched)))}}function Ri(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Li(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Wi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Li,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("type_id"))==null||t.errors==null?null:t.errors.required)}}function ji(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Vi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,ji,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("mark").errors)==null?null:t.required)}}function Gi(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Hi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Ui(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Hi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("coffee_species_id"))==null||t.errors==null?null:t.errors.required)}}function $i(r,m){if(r&1&&(o(0,"option",41),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.name)}}function Ki(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function zi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Ki,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("coffee_form_id"))==null||t.errors==null?null:t.errors.required)}}function Yi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Ji(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Yi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("number_of_bags").errors)==null?null:t.required)}}function Qi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Xi(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Qi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("origin").errors)==null?null:t.required)}}function Zi(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function en(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,Zi,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("destination").errors)==null?null:t.required)}}function tn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function nn(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,tn,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("distance").errors)==null?null:t.required)}}function rn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function on(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,rn,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("vehicle_registration_number").errors)==null?null:t.required)}}function mn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function an(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,mn,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("driver_name").errors)==null?null:t.required)}}function ln(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function dn(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,ln,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u();a(2),l("ngIf",(t=i.itemForm.get("driver_id_number").errors)==null?null:t.required)}}function sn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function pn(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,sn,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("booking_slip").errors)==null?null:t.required)}}function un(r,m){if(r&1){let t=re();o(0,"div",15),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",45),e(5,"Booking Slip:"),n(),e(6,`
                `),o(7,"input",46),S("change",function(s){V(t);let p=u();return G(p.onBookingSlipChange(s))}),P("ngModelChange",function(s){V(t);let p=u();return T(p.item.booking_slip,s)||(p.item.booking_slip=s),G(s)}),n(),e(8,`
                `),d(9,pn,4,1,"div",11),e(10,`
              `),n(),e(11,`
            `),n()}if(r&2){let t=u();a(7),I("ngModel",t.item.booking_slip),l("ngClass",c(3,F,t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))}}function cn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function _n(r,m){if(r&1&&(o(0,"div",42),e(1,`
                  `),d(2,cn,2,0,"div",0),e(3,`
                `),n()),r&2){let t,i=u(2);a(2),l("ngIf",(t=i.itemForm.get("booking_slip_number").errors)==null?null:t.required)}}function vn(r,m){if(r&1&&(o(0,"div",15),e(1,`
              `),o(2,"div",6),e(3,`
                `),o(4,"label",47),e(5,"Booking Slip Number:"),n(),e(6,`
                `),f(7,"input",48),e(8,`
                `),d(9,_n,4,1,"div",11),e(10,`
              `),n(),e(11,`
            `),n()),r&2){let t=u();a(7),l("ngClass",c(2,F,t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))}}var Ae=class r{constructor(m,t,i,s,p,y){this.mMovementPermitService=m;this.mToastrService=t;this.mAppContextService=i;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.itemForm=this.fb.group({issuing_body_id:["",v.required],type_id:["",v.required],county_id:["",v.nullValidator],mark:["",v.nullValidator],coffee_species_id:["",v.required],coffee_form_id:["",v.required],number_of_bags:["",v.required],origin:["",v.required],destination:["",v.required],distance:["",v.required],vehicle_registration_number:["",v.required],driver_name:["",v.required],driver_id_number:["",v.required],booking_slip:["",v.nullValidator],booking_slip_number:["",v.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems(),this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{if(m){if(m.status=="success"){this.mToastrService.success(m.message),this.item=m;let t=m.data.payment?.id;t?this.router.navigateByUrl("/payments/show/"+t):this.router.navigateByUrl("/licenses")}else this.mToastrService.warning(m.message);this.mProgress.set(!1)}},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onSubmit(m){let t=new FormData;t.append("issuing_body_id",m.issuing_body_id),t.append("type_id",m.type_id),t.append("county_id",m.county_id),t.append("mark",m.mark),t.append("coffee_species_id",m.coffee_species_id),t.append("coffee_form_id",m.coffee_form_id),t.append("number_of_bags",m.number_of_bags),t.append("origin",m.origin),t.append("destination",m.destination),t.append("distance",m.distance),t.append("vehicle_registration_number",m.vehicle_registration_number),t.append("driver_name",m.driver_name),t.append("driver_id_number",m.driver_id_number),this.booking_slip_file?t.append("booking_slip",this.booking_slip_file):t.append("booking_slip",""),t.append("booking_slip_number",m.booking_slip_number),t.append("_method","PUT"),this.mProgress.set(!0),this.mMovementPermitService.updateItem(t,this.item.id).subscribe({next:i=>{if(i){this.mToastrService.success(i.message);let s=i.data.payment;s?this.router.navigateByUrl("/payments/show/"+s.id):this.router.navigateByUrl("/movement-permits"),this.mProgress.set(!1)}},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mMovementPermitService.unpaginatedItems().subscribe({next:m=>{m&&(this.mIssuingBodies=m.data.issuing_bodies,this.mMovementPermitTypes=m.data.movement_permit_types,this.mCoffeeSpecies=m.data.coffee_species,this.mCoffeeForms=m.data.coffee_forms,this.mCounties=m.data.counties,this.mProgress.set(!1))},error:m=>{this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onIssuingBodyChange(m){let t=m.value;this.mProgress.set(!0),this.mMovementPermitService.filterPermitTypes(t).subscribe({next:i=>{i&&(this.mMovementPermitTypes=i,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onBookingSlipChange(m){if(m.target.value){let t=m.target.files[0];this.booking_slip_file=t}}static{this.\u0275fac=function(t){return new(t||r)(g(E),g(A),g(h),g(me),g(se),g(U))}}static{this.\u0275cmp=k({type:r,selectors:[["app-edit"]],standalone:!1,decls:232,vars:75,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","issuing_body_id",1,"col-form-label","required1"],["formControlName","issuing_body_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngClass"],["class","col-md-12",4,"ngIf"],[1,"col-md-6"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","mark",1,"col-form-label","required1"],["formControlName","mark","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","number_of_bags",1,"col-form-label","required"],["formControlName","number_of_bags","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","origin",1,"col-form-label","required"],["formControlName","origin","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","destination",1,"col-form-label","required"],["formControlName","destination","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","distance",1,"col-form-label","required"],["formControlName","distance","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","vehicle_registration_number",1,"col-form-label","required"],["formControlName","vehicle_registration_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","driver_name",1,"col-form-label","required"],["formControlName","driver_name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","driver_id_number",1,"col-form-label","required"],["formControlName","driver_id_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","booking_slip",1,"col-form-label","required"],["formControlName","booking_slip","type","file",1,"form-control",3,"change","ngModelChange","ngModel","ngClass"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngClass"]],template:function(t,i){if(t&1&&(d(0,Ti,1,0,"app-progress",0),o(1,"c-row"),e(2,`
  `),o(3,"c-col",1),e(4,`
    `),o(5,"c-card",2),e(6,`
      `),o(7,"c-card-body"),e(8,`

        `),o(9,"form",3),S("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),e(10,`
          `),o(11,"div",4),e(12,`
            `),o(13,"div",5),e(14,`
              `),o(15,"div",6),e(16,`
                `),o(17,"label",7),e(18,"Issuing Body:"),n(),e(19,`
                `),o(20,"select",8),P("ngModelChange",function(p){return T(i.item.issuing_body_id,p)||(i.item.issuing_body_id=p),p}),S("change",function(p){return i.onIssuingBodyChange(p.target)}),e(21,`
                  `),o(22,"option",9),e(23,"--- Select body ---"),n(),e(24,`
                  `),d(25,Pi,2,4,"option",10),e(26,`
                `),n(),e(27,`
                `),d(28,ki,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),o(32,"div",5),e(33,`
              `),o(34,"div",6),e(35,`
                `),o(36,"label",12),e(37,"Movement Permit Type:"),n(),e(38,`
                `),o(39,"select",13),e(40,`
                  `),o(41,"option",9),e(42,"--- Select type ---"),n(),e(43,`
                  `),d(44,wi,2,3,"option",10),e(45,`
                `),n(),e(46,`
                `),d(47,qi,4,1,"div",11),e(48,`
              `),n(),e(49,`
            `),n(),e(50,`
            `),d(51,Oi,18,6,"div",14),e(52,`
            `),o(53,"div",15),e(54,`
              `),o(55,"div",6),e(56,`
                `),o(57,"label",12),e(58,"Movement Permit Type:"),n(),e(59,`
                `),o(60,"select",16),P("ngModelChange",function(p){return T(i.item.type_id,p)||(i.item.type_id=p),p}),e(61,`
                  `),o(62,"option",9),e(63,"--- Select type ---"),n(),e(64,`
                  `),d(65,Ri,2,3,"option",10),e(66,`
                `),n(),e(67,`
                `),d(68,Wi,4,1,"div",11),e(69,`
              `),n(),e(70,`
            `),n(),e(71,`
            `),o(72,"div",15),e(73,`
              `),o(74,"div",6),e(75,`
                `),o(76,"label",17),e(77,"Mark:"),n(),e(78,`
                `),o(79,"input",18),P("ngModelChange",function(p){return T(i.item.mark,p)||(i.item.mark=p),p}),n(),e(80,`
                `),d(81,Vi,4,1,"div",11),e(82,`
              `),n(),e(83,`
            `),n(),e(84,`
            `),o(85,"div",15),e(86,`
              `),o(87,"div",6),e(88,`
                `),o(89,"label",19),e(90,"Coffee Species:"),n(),e(91,`
                `),o(92,"select",20),P("ngModelChange",function(p){return T(i.item.coffee_species_id,p)||(i.item.coffee_species_id=p),p}),e(93,`
                  `),o(94,"option",9),e(95,"--- Select species ---"),n(),e(96,`
                  `),d(97,Gi,2,3,"option",10),e(98,`
                `),n(),e(99,`
                `),d(100,Ui,4,1,"div",11),e(101,`
              `),n(),e(102,`
            `),n(),e(103,`
            `),o(104,"div",15),e(105,`
              `),o(106,"div",6),e(107,`
                `),o(108,"label",21),e(109,"Coffee Form:"),n(),e(110,`
                `),o(111,"select",22),P("ngModelChange",function(p){return T(i.item.coffee_form_id,p)||(i.item.coffee_form_id=p),p}),e(112,`
                  `),o(113,"option",9),e(114,"--- Select form ---"),n(),e(115,`
                  `),d(116,$i,2,3,"option",10),e(117,`
                `),n(),e(118,`
                `),d(119,zi,4,1,"div",11),e(120,`
              `),n(),e(121,`
            `),n(),e(122,`
            `),o(123,"div",15),e(124,`
              `),o(125,"div",6),e(126,`
                `),o(127,"label",23),e(128,"Number of Bags (60 Kg Bags):"),n(),e(129,`
                `),o(130,"input",24),P("ngModelChange",function(p){return T(i.item.number_of_bags,p)||(i.item.number_of_bags=p),p}),n(),e(131,`
                `),d(132,Ji,4,1,"div",11),e(133,`
              `),n(),e(134,`
            `),n(),e(135,`
            `),o(136,"div",15),e(137,`
              `),o(138,"div",6),e(139,`
                `),o(140,"label",25),e(141,"Moving From (Origin):"),n(),e(142,`
                `),o(143,"input",26),P("ngModelChange",function(p){return T(i.item.origin,p)||(i.item.origin=p),p}),n(),e(144,`
                `),d(145,Xi,4,1,"div",11),e(146,`
              `),n(),e(147,`
            `),n(),e(148,`
            `),o(149,"div",15),e(150,`
              `),o(151,"div",6),e(152,`
                `),o(153,"label",27),e(154,"To (Destination):"),n(),e(155,`
                `),o(156,"input",28),P("ngModelChange",function(p){return T(i.item.destination,p)||(i.item.destination=p),p}),n(),e(157,`
                `),d(158,en,4,1,"div",11),e(159,`
              `),n(),e(160,`
            `),n(),e(161,`
            `),o(162,"div",5),e(163,`
              `),o(164,"div",6),e(165,`
                `),o(166,"label",29),e(167,"Distance (KM):"),n(),e(168,`
                `),o(169,"input",30),P("ngModelChange",function(p){return T(i.item.distance,p)||(i.item.distance=p),p}),n(),e(170,`
                `),d(171,nn,4,1,"div",11),e(172,`
              `),n(),e(173,`
            `),n(),e(174,`
             `),o(175,"div",5),e(176,`
              `),o(177,"div",6),e(178,`
                `),o(179,"label",31),e(180,"Vehicle/Wagon Registration Number:"),n(),e(181,`
                `),o(182,"input",32),P("ngModelChange",function(p){return T(i.item.vehicle_registration_number,p)||(i.item.vehicle_registration_number=p),p}),n(),e(183,`
                `),d(184,on,4,1,"div",11),e(185,`
              `),n(),e(186,`
            `),n(),e(187,`
            `),o(188,"div",15),e(189,`
              `),o(190,"div",6),e(191,`
                `),o(192,"label",33),e(193,"Driver(s) Name:"),n(),e(194,`
                `),o(195,"input",34),P("ngModelChange",function(p){return T(i.item.driver_name,p)||(i.item.driver_name=p),p}),n(),e(196,`
                `),d(197,an,4,1,"div",11),e(198,`
              `),n(),e(199,`
            `),n(),e(200,`
            `),o(201,"div",15),e(202,`
              `),o(203,"div",6),e(204,`
                `),o(205,"label",35),e(206,"Driver(s) ID Number:"),n(),e(207,`
                `),o(208,"input",36),P("ngModelChange",function(p){return T(i.item.driver_id_number,p)||(i.item.driver_id_number=p),p}),n(),e(209,`
                `),d(210,dn,4,1,"div",11),e(211,`
              `),n(),e(212,`
            `),n(),e(213,`
            `),d(214,un,12,5,"div",37),e(215,`
            `),d(216,vn,12,4,"div",37),e(217,`
          `),n(),e(218,`
          `),o(219,"div",38),e(220,`
            `),o(221,"button",39),e(222,"Cancel"),n(),e(223,`
            `),o(224,"button",40),e(225,"Submit"),n(),e(226,`
          `),n(),e(227,`
        `),n(),e(228,`

      `),n(),e(229,`
    `),n(),e(230,`
  `),n(),e(231,`
`),n()),t&2){let s,p,y,C,be,B,O,R,L,ie,ne,Ke,ze;l("ngIf",i.mProgress()),a(9),l("formGroup",i.itemForm),a(11),I("ngModel",i.item.issuing_body_id),l("ngClass",c(49,F,((s=i.itemForm.get("issuing_body_id"))==null?null:s.invalid)&&(((s=i.itemForm.get("issuing_body_id"))==null?null:s.dirty)||((s=i.itemForm.get("issuing_body_id"))==null?null:s.touched)))),a(5),l("ngForOf",i.mIssuingBodies),a(3),l("ngIf",((p=i.itemForm.get("issuing_body_id"))==null?null:p.invalid)&&(((p=i.itemForm.get("issuing_body_id"))==null?null:p.dirty)||((p=i.itemForm.get("issuing_body_id"))==null?null:p.touched))),a(11),l("ngClass",c(51,F,((y=i.itemForm.get("type_id"))==null?null:y.invalid)&&(((y=i.itemForm.get("type_id"))==null?null:y.dirty)||((y=i.itemForm.get("type_id"))==null?null:y.touched)))),a(5),l("ngForOf",i.mMovementPermitTypes),a(3),l("ngIf",((C=i.itemForm.get("type_id"))==null?null:C.invalid)&&(((C=i.itemForm.get("type_id"))==null?null:C.dirty)||((C=i.itemForm.get("type_id"))==null?null:C.touched))),a(4),l("ngIf",((be=i.itemForm.get("issuing_body_id"))==null?null:be.value)==2),a(9),I("ngModel",i.item.type_id),l("ngClass",c(53,F,((B=i.itemForm.get("type_id"))==null?null:B.invalid)&&(((B=i.itemForm.get("type_id"))==null?null:B.dirty)||((B=i.itemForm.get("type_id"))==null?null:B.touched)))),a(5),l("ngForOf",i.mMovementPermitTypes),a(3),l("ngIf",((O=i.itemForm.get("type_id"))==null?null:O.invalid)&&(((O=i.itemForm.get("type_id"))==null?null:O.dirty)||((O=i.itemForm.get("type_id"))==null?null:O.touched))),a(11),I("ngModel",i.item.mark),l("ngClass",c(55,F,i.itemForm.get("mark").invalid&&(i.itemForm.get("mark").dirty||i.itemForm.get("mark").touched))),a(2),l("ngIf",i.itemForm.get("mark").invalid&&(i.itemForm.get("mark").dirty||i.itemForm.get("mark").touched)),a(11),I("ngModel",i.item.coffee_species_id),l("ngClass",c(57,F,((R=i.itemForm.get("coffee_species_id"))==null?null:R.invalid)&&(((R=i.itemForm.get("coffee_species_id"))==null?null:R.dirty)||((R=i.itemForm.get("coffee_species_id"))==null?null:R.touched)))),a(5),l("ngForOf",i.mCoffeeSpecies),a(3),l("ngIf",((L=i.itemForm.get("coffee_species_id"))==null?null:L.invalid)&&(((L=i.itemForm.get("coffee_species_id"))==null?null:L.dirty)||((L=i.itemForm.get("coffee_species_id"))==null?null:L.touched))),a(11),I("ngModel",i.item.coffee_form_id),l("ngClass",c(59,F,((ie=i.itemForm.get("coffee_form_id"))==null?null:ie.invalid)&&(((ie=i.itemForm.get("coffee_form_id"))==null?null:ie.dirty)||((ie=i.itemForm.get("coffee_form_id"))==null?null:ie.touched)))),a(5),l("ngForOf",i.mCoffeeForms),a(3),l("ngIf",((ne=i.itemForm.get("coffee_form_id"))==null?null:ne.invalid)&&(((ne=i.itemForm.get("coffee_form_id"))==null?null:ne.dirty)||((ne=i.itemForm.get("coffee_form_id"))==null?null:ne.touched))),a(11),I("ngModel",i.item.number_of_bags),l("ngClass",c(61,F,i.itemForm.get("number_of_bags").invalid&&(i.itemForm.get("number_of_bags").dirty||i.itemForm.get("number_of_bags").touched))),a(2),l("ngIf",i.itemForm.get("number_of_bags").invalid&&(i.itemForm.get("number_of_bags").dirty||i.itemForm.get("number_of_bags").touched)),a(11),I("ngModel",i.item.origin),l("ngClass",c(63,F,i.itemForm.get("origin").invalid&&(i.itemForm.get("origin").dirty||i.itemForm.get("origin").touched))),a(2),l("ngIf",i.itemForm.get("origin").invalid&&(i.itemForm.get("origin").dirty||i.itemForm.get("origin").touched)),a(11),I("ngModel",i.item.destination),l("ngClass",c(65,F,i.itemForm.get("destination").invalid&&(i.itemForm.get("destination").dirty||i.itemForm.get("destination").touched))),a(2),l("ngIf",i.itemForm.get("destination").invalid&&(i.itemForm.get("destination").dirty||i.itemForm.get("destination").touched)),a(11),I("ngModel",i.item.distance),l("ngClass",c(67,F,i.itemForm.get("distance").invalid&&(i.itemForm.get("distance").dirty||i.itemForm.get("distance").touched))),a(2),l("ngIf",i.itemForm.get("distance").invalid&&(i.itemForm.get("distance").dirty||i.itemForm.get("distance").touched)),a(11),I("ngModel",i.item.vehicle_registration_number),l("ngClass",c(69,F,i.itemForm.get("vehicle_registration_number").invalid&&(i.itemForm.get("vehicle_registration_number").dirty||i.itemForm.get("vehicle_registration_number").touched))),a(2),l("ngIf",i.itemForm.get("vehicle_registration_number").invalid&&(i.itemForm.get("vehicle_registration_number").dirty||i.itemForm.get("vehicle_registration_number").touched)),a(11),I("ngModel",i.item.driver_name),l("ngClass",c(71,F,i.itemForm.get("driver_name").invalid&&(i.itemForm.get("driver_name").dirty||i.itemForm.get("driver_name").touched))),a(2),l("ngIf",i.itemForm.get("driver_name").invalid&&(i.itemForm.get("driver_name").dirty||i.itemForm.get("driver_name").touched)),a(11),I("ngModel",i.item.driver_id_number),l("ngClass",c(73,F,i.itemForm.get("driver_id_number").invalid&&(i.itemForm.get("driver_id_number").dirty||i.itemForm.get("driver_id_number").touched))),a(2),l("ngIf",i.itemForm.get("driver_id_number").invalid&&(i.itemForm.get("driver_id_number").dirty||i.itemForm.get("driver_id_number").touched)),a(4),l("ngIf",((Ke=i.itemForm.get("issuing_body_id"))==null?null:Ke.value)==2),a(2),l("ngIf",((ze=i.itemForm.get("issuing_body_id"))==null?null:ze.value)==2),a(8),l("disabled",i.itemForm.invalid)}},dependencies:[j,H,N,q,D,$,K,z,Y,Z,le,de,J,ke,ae,Q,X,te,ee],encapsulation:2})}};var gn=()=>[1],fn=r=>["/movement-permits/process",r],xn=(r,m,t,i,s,p,y)=>({"bg-secondary":r,"bg-warning":m,"bg-dark":t,"bg-info":i,"bg-success":s,"bg-primary":p,"bg-danger":y});function yn(r,m){r&1&&f(0,"app-progress")}function bn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.application_number)}}function Sn(r,m){if(r&1&&(o(0,"div",26),e(1,`
                  `),o(2,"span",27),e(3),n(),e(4,`
                `),n()),r&2){let t=u();a(2),l("ngClass",Ie(2,xn,t.item.status_id==1,t.item.status_id==2,t.item.status_id==3,t.item.status_id==4,t.item.status_id==5,t.item.status_id==6,t.item.status_id==7)),a(),_(t.item==null||t.item.status==null?null:t.item.status.name)}}function Cn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.type==null?null:t.item.type.name)}}function hn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.county==null?null:t.item.county.name)}}function En(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.mark)}}function Fn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.coffee_species==null?null:t.item.coffee_species.name)}}function In(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.coffee_form==null?null:t.item.coffee_form.name)}}function Tn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.number_of_bags)}}function Pn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.origin)}}function Mn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.destination)}}function kn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.distance)}}function wn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.vehicle_registration_number)}}function Nn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.driver_name)}}function qn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.driver_id_number)}}function An(r,m){if(r&1&&(o(0,"div",28),e(1,`
                  `),o(2,"a",29),e(3,"File"),n(),e(4,`
                `),n()),r&2){let t=u();a(2),l("href",b(t.item.booking_slip_url),Qe)}}function Dn(r,m){if(r&1&&(o(0,"div",26),e(1),n()),r&2){let t=u();a(),_(t.item.booking_slip_number)}}function Bn(r,m){if(r&1&&(o(0,"div",26),e(1,`
                  `),o(2,"span",27),e(3),n(),e(4,`
                `),n()),r&2){let t=u(2);a(2),l("ngClass",(t.item.payment==null?null:t.item.payment.status_id)===1?"bg-danger":"bg-success"),a(),_(t.item.payment==null?null:t.item.payment.status.name)}}function On(r,m){if(r&1&&(o(0,"div",4),e(1,`
              `),o(2,"div",5),e(3,`
                `),o(4,"label",30),e(5,"Payment:"),n(),e(6,`
                `),d(7,Bn,5,2,"div",7),e(8,`
              `),n(),e(9,`
            `),n()),r&2){let t=u();a(7),l("ngIf",t.item.payment)}}var De=class r{constructor(m,t,i,s){this.mMovementPermitService=m;this.mToastrService=t;this.mAppContextService=i;this.route=s;this.mProgress=x(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.mProgress.set(!1))},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||r)(g(E),g(A),g(h),g(U))}}static{this.\u0275cmp=k({type:r,selectors:[["app-show"]],standalone:!1,decls:205,vars:22,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","application_number"],["class","text-muted",4,"ngIf"],["for","type_id"],["for","mark",1,"col-form-label","required1"],["for","coffee_species_id"],["for","coffee_form_id"],[1,"col-md-12"],["for","number_of_bags"],["for","origin"],["for","destination"],["for","distance"],["for","vehicle_registration_number"],["for","driver_name"],["for","driver_id_number"],["for","booking_slip"],["class","text-muted1",4,"ngIf"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits",1,"btn","btn-light"],[1,"btn","btn-warning",3,"routerLink"],[1,"text-muted"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-muted1"],["target","_blank",1,"btn","btn-link","btn-sm",3,"href"],["for","payment"]],template:function(t,i){t&1&&(d(0,yn,1,0,"app-progress",0),o(1,"c-row"),e(2,`
  `),o(3,"c-col",1),e(4,`
    `),o(5,"c-card",2),e(6,`
      `),o(7,"c-card-body"),e(8,`

        `),o(9,"div"),e(10,`
          `),o(11,"div",3),e(12,`
            `),o(13,"div",4),e(14,`
              `),o(15,"div",5),e(16,`
                `),o(17,"label",6),e(18,"Application Number:"),n(),e(19,`
                `),d(20,bn,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),o(24,"div",4),e(25,`
              `),o(26,"div",5),e(27,`
                `),o(28,"label",6),e(29,"Status:"),n(),e(30,`
                `),d(31,Sn,5,10,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),o(35,"div",4),e(36,`
              `),o(37,"div",5),e(38,`
                `),o(39,"label",8),e(40,"Movement Permit Type:"),n(),e(41,`
                `),d(42,Cn,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),o(46,"div",4),e(47,`
              `),o(48,"div",5),e(49,`
                `),o(50,"label",8),e(51,"County:"),n(),e(52,`
                `),d(53,hn,2,1,"div",7),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),o(57,"div",4),e(58,`
              `),o(59,"div",5),e(60,`
                `),o(61,"label",9),e(62,"Mark:"),n(),e(63,`
                `),d(64,En,2,1,"div",7),e(65,`
              `),n(),e(66,`
            `),n(),e(67,`
            `),o(68,"div",4),e(69,`
              `),o(70,"div",5),e(71,`
                `),o(72,"label",10),e(73,"Coffee Species:"),n(),e(74,`
                `),d(75,Fn,2,1,"div",7),e(76,`
              `),n(),e(77,`
            `),n(),e(78,`
            `),o(79,"div",4),e(80,`
              `),o(81,"div",5),e(82,`
                `),o(83,"label",11),e(84,"Coffee Form:"),n(),e(85,`
                `),d(86,In,2,1,"div",7),e(87,`
              `),n(),e(88,`
            `),n(),e(89,`
            `),o(90,"div",12),e(91,`
              `),o(92,"div",5),e(93,`
                `),o(94,"label",13),e(95,"Number of Bags (60 Kg Bags):"),n(),e(96,`
                `),d(97,Tn,2,1,"div",7),e(98,`
              `),n(),e(99,`
            `),n(),e(100,`
            `),o(101,"div",4),e(102,`
              `),o(103,"div",5),e(104,`
                `),o(105,"label",14),e(106,"Moving From (Origin):"),n(),e(107,`
                `),d(108,Pn,2,1,"div",7),e(109,`
              `),n(),e(110,`
            `),n(),e(111,`
            `),o(112,"div",4),e(113,`
              `),o(114,"div",5),e(115,`
                `),o(116,"label",15),e(117,"To (Destination):"),n(),e(118,`
                `),d(119,Mn,2,1,"div",7),e(120,`
              `),n(),e(121,`
            `),n(),e(122,`
            `),o(123,"div",12),e(124,`
              `),o(125,"div",5),e(126,`
                `),o(127,"label",16),e(128,"Distance (KM):"),n(),e(129,`
                `),d(130,kn,2,1,"div",7),e(131,`
              `),n(),e(132,`
            `),n(),e(133,`
             `),o(134,"div",12),e(135,`
              `),o(136,"div",5),e(137,`
                `),o(138,"label",17),e(139,"Vehicle/Wagon Registration Number:"),n(),e(140,`
                `),d(141,wn,2,1,"div",7),e(142,`
              `),n(),e(143,`
            `),n(),e(144,`
            `),o(145,"div",4),e(146,`
              `),o(147,"div",5),e(148,`
                `),o(149,"label",18),e(150,"Driver(s) Name:"),n(),e(151,`
                `),d(152,Nn,2,1,"div",7),e(153,`
              `),n(),e(154,`
            `),n(),e(155,`
            `),o(156,"div",4),e(157,`
              `),o(158,"div",5),e(159,`
                `),o(160,"label",19),e(161,"Driver(s) ID Number:"),n(),e(162,`
                `),d(163,qn,2,1,"div",7),e(164,`
              `),n(),e(165,`
            `),n(),e(166,`
            `),o(167,"div",4),e(168,`
              `),o(169,"div",5),e(170,`
                `),o(171,"label",20),e(172,"Booking Slip:"),n(),e(173,`
                `),d(174,An,5,2,"div",21),e(175,`
              `),n(),e(176,`
            `),n(),e(177,`
            `),o(178,"div",4),e(179,`
              `),o(180,"div",5),e(181,`
                `),o(182,"label",20),e(183,"Booking Slip Number:"),n(),e(184,`
                `),d(185,Dn,2,1,"div",7),e(186,`
              `),n(),e(187,`
            `),n(),e(188,`
            `),d(189,On,10,1,"div",22),e(190,`
          `),n(),e(191,`
          `),o(192,"div",23),e(193,`
            `),o(194,"button",24),e(195,"Cancel"),n(),e(196,`
            `),o(197,"button",25),e(198,"Process"),n(),e(199,`
          `),n(),e(200,`
        `),n(),e(201,`

      `),n(),e(202,`
    `),n(),e(203,`
  `),n(),e(204,`
`),n()),t&2&&(l("ngIf",i.mProgress()),a(20),l("ngIf",i.item.application_number),a(11),l("ngIf",i.item.application_number),a(11),l("ngIf",i.item.type_id),a(11),l("ngIf",i.item.county),a(11),l("ngIf",i.item.mark),a(11),l("ngIf",i.item.coffee_species),a(11),l("ngIf",i.item.coffee_form),a(11),l("ngIf",i.item.number_of_bags),a(11),l("ngIf",i.item.origin),a(11),l("ngIf",i.item.destination),a(11),l("ngIf",i.item.distance),a(11),l("ngIf",i.item.vehicle_registration_number),a(11),l("ngIf",i.item.driver_name),a(11),l("ngIf",i.item.driver_id_number),a(11),l("ngIf",i.item.booking_slip),a(11),l("ngIf",i.item.booking_slip_number),a(4),l("ngIf",i.item.issuing_body_id!=1),a(8),l("routerLink",i.mAppContextService.hasTypes(w(19,gn))?c(20,fn,i.item.id):null))},dependencies:[j,N,q,D,$,K,z,Y],encapsulation:2})}};var St=r=>({"is-invalid":r});function Rn(r,m){r&1&&f(0,"app-progress")}function Ln(r,m){if(r&1&&(o(0,"option",15),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.alias)}}function Wn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function jn(r,m){if(r&1&&(o(0,"div",16),d(1,Wn,2,0,"div",0),n()),r&2){let t,i=u();a(),l("ngIf",(t=i.itemForm.get("status_id"))==null||t.errors==null?null:t.errors.required)}}function Vn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Gn(r,m){if(r&1&&(o(0,"div",16),d(1,Vn,2,0,"div",0),n()),r&2){let t,i=u();a(),l("ngIf",(t=i.itemForm.get("remarks").errors)==null?null:t.required)}}var Be=class r{constructor(m,t,i,s,p,y){this.mToastrService=m;this.mMovementPermitService=t;this.mAppContextService=i;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.mEditor=Me;this.itemForm=this.fb.group({status_id:["",v.required],remarks:["",v.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress=x(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.getNextPreviousStatus(),this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}onSubmit(m){let t=Ce(Se({},m),{id:this.id});this.mProgress=x(!0),this.mMovementPermitService.reviewApplicationItem(t).subscribe({next:i=>{i.status==="success"&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/movement-permits"),this.mProgress=x(!1))},error:i=>{i.error.message&&this.mToastrService.error(i.error.message),this.mProgress=x(!1)}})}getNextPreviousStatus(){this.mProgress=x(!0),this.mMovementPermitService.nextPreviousStatusItem(this.item.status_id).subscribe({next:m=>{m&&(this.mNextPreviousStatuses=m,this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}static{this.\u0275fac=function(t){return new(t||r)(g(A),g(E),g(h),g(me),g(se),g(U))}}static{this.\u0275cmp=k({type:r,selectors:[["app-review"]],standalone:!1,decls:24,vars:12,consts:[[4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button","cButton","","color","light",1,"me-2"],["type","submit","cButton","","color","warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(t,i){if(t&1&&(d(0,Rn,1,0,"app-progress",0),o(1,"div")(2,"form",1),S("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),o(3,"div",2)(4,"div",3)(5,"div",4)(6,"label",5),e(7,"Status:"),n(),o(8,"select",6)(9,"option",7),e(10,"--- Select status ---"),n(),d(11,Ln,2,3,"option",8),n(),d(12,jn,2,1,"div",9),n()(),o(13,"div",3)(14,"div",4)(15,"label",10),e(16,"Remarks:"),n(),f(17,"textarea",11),d(18,Gn,2,1,"div",9),n()()(),o(19,"div",12)(20,"button",13),e(21,"Cancel"),n(),o(22,"button",14),e(23,"Submit"),n()()()()),t&2){let s,p;l("ngIf",i.mProgress()),a(2),l("formGroup",i.itemForm),a(6),l("ngClass",c(8,St,((s=i.itemForm.get("status_id"))==null?null:s.invalid)&&(((s=i.itemForm.get("status_id"))==null?null:s.dirty)||((s=i.itemForm.get("status_id"))==null?null:s.touched)))),a(3),l("ngForOf",i.mNextPreviousStatuses),a(),l("ngIf",((p=i.itemForm.get("status_id"))==null?null:p.invalid)&&(((p=i.itemForm.get("status_id"))==null?null:p.dirty)||((p=i.itemForm.get("status_id"))==null?null:p.touched))),a(5),l("ngClass",c(10,St,i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched))),a(),l("ngIf",i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched)),a(4),l("disabled",i.itemForm.invalid)}},dependencies:[j,H,N,q,D,Pe,Z,le,de,J,ae,Q,X,te,ee],encapsulation:2})}};var Oe=r=>({"is-invalid":r});function Un(r,m){r&1&&f(0,"app-progress")}function $n(r,m){if(r&1&&(o(0,"option",16),e(1),n()),r&2){let t=m.$implicit;l("value",b(t.id)),a(),_(t.alias)}}function Kn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function zn(r,m){if(r&1&&(o(0,"div",17),d(1,Kn,2,0,"div",0),n()),r&2){let t,i=u();a(),l("ngIf",(t=i.itemForm.get("status_id"))==null||t.errors==null?null:t.errors.required)}}function Yn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Jn(r,m){if(r&1&&(o(0,"div",17),d(1,Yn,2,0,"div",0),n()),r&2){let t,i=u();a(),l("ngIf",(t=i.itemForm.get("remarks").errors)==null?null:t.required)}}function Qn(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function Xn(r,m){if(r&1&&(o(0,"div",17),d(1,Qn,2,0,"div",0),n()),r&2){let t,i=u(2);a(),l("ngIf",(t=i.itemForm.get("date_of_issue"))==null||t.errors==null?null:t.errors.required)}}function Zn(r,m){if(r&1&&(o(0,"div",18)(1,"div",4)(2,"label",19),e(3,"Date of Issue:"),n(),f(4,"input",20),d(5,Xn,2,1,"div",9),n()()),r&2){let t,i,s=u();a(4),l("ngClass",c(2,Oe,((t=s.itemForm.get("date_of_issue"))==null?null:t.invalid)&&(((t=s.itemForm.get("date_of_issue"))==null?null:t.dirty)||((t=s.itemForm.get("date_of_issue"))==null?null:t.touched)))),a(),l("ngIf",((i=s.itemForm.get("date_of_issue"))==null?null:i.invalid)&&(((i=s.itemForm.get("date_of_issue"))==null?null:i.dirty)||((i=s.itemForm.get("date_of_issue"))==null?null:i.touched)))}}function er(r,m){r&1&&(o(0,"div"),e(1,"This field is required."),n())}function tr(r,m){if(r&1&&(o(0,"div",17),d(1,er,2,0,"div",0),n()),r&2){let t,i=u(2);a(),l("ngIf",(t=i.itemForm.get("effective_date"))==null||t.errors==null?null:t.errors.required)}}function ir(r,m){if(r&1&&(o(0,"div",18)(1,"div",4)(2,"label",21),e(3,"Effective Date:"),n(),f(4,"input",22),d(5,tr,2,1,"div",9),n()()),r&2){let t,i,s=u();a(4),l("ngClass",c(2,Oe,((t=s.itemForm.get("effective_date"))==null?null:t.invalid)&&(((t=s.itemForm.get("effective_date"))==null?null:t.dirty)||((t=s.itemForm.get("effective_date"))==null?null:t.touched)))),a(),l("ngIf",((i=s.itemForm.get("effective_date"))==null?null:i.invalid)&&(((i=s.itemForm.get("effective_date"))==null?null:i.dirty)||((i=s.itemForm.get("effective_date"))==null?null:i.touched)))}}var Re=class r{constructor(m,t,i,s,p,y){this.mToastrService=m;this.mMovementPermitService=t;this.mAppContextService=i;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.mEditor=Me;this.itemForm=this.fb.group({status_id:["",v.required],date_of_issue:["",v.nullValidator],effective_date:["",v.nullValidator],remarks:["",v.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress=x(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.getNextPreviousStatus(),this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}onSubmit(m){let t=Ce(Se({},m),{id:this.id});this.mProgress=x(!0),this.mMovementPermitService.approvalApplicationItem(t).subscribe({next:i=>{i.status==="success"&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/movement-permits"),this.mProgress=x(!1))},error:i=>{i.error.message&&this.mToastrService.error(i.error.message),this.mProgress=x(!1)}})}getNextPreviousStatus(){this.mProgress=x(!0),this.mMovementPermitService.nextPreviousStatusItem(this.item.status_id).subscribe({next:m=>{m&&(this.mNextPreviousStatuses=m,this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}static{this.\u0275fac=function(t){return new(t||r)(g(A),g(E),g(h),g(me),g(se),g(U))}}static{this.\u0275cmp=k({type:r,selectors:[["app-approve"]],standalone:!1,decls:26,vars:14,consts:[[4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngClass"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button","cButton","","color","light",1,"me-2"],["type","submit","cButton","","color","warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-6"],["for","date_of_issue",1,"col-form-label","required"],["formControlName","date_of_issue","type","date",1,"form-control",3,"ngClass"],["for","effective_date",1,"col-form-label","required"],["formControlName","effective_date","type","date",1,"form-control",3,"ngClass"]],template:function(t,i){if(t&1&&(d(0,Un,1,0,"app-progress",0),o(1,"div")(2,"form",1),S("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),o(3,"div",2)(4,"div",3)(5,"div",4)(6,"label",5),e(7,"Status:"),n(),o(8,"select",6)(9,"option",7),e(10,"--- Select status ---"),n(),d(11,$n,2,3,"option",8),n(),d(12,zn,2,1,"div",9),n()(),o(13,"div",3)(14,"div",4)(15,"label",10),e(16,"Remarks:"),n(),f(17,"textarea",11),d(18,Jn,2,1,"div",9),n()(),d(19,Zn,6,4,"div",12)(20,ir,6,4,"div",12),n(),o(21,"div",13)(22,"button",14),e(23,"Cancel"),n(),o(24,"button",15),e(25,"Submit"),n()()()()),t&2){let s,p,y,C;l("ngIf",i.mProgress()),a(2),l("formGroup",i.itemForm),a(6),l("ngClass",c(10,Oe,((s=i.itemForm.get("status_id"))==null?null:s.invalid)&&(((s=i.itemForm.get("status_id"))==null?null:s.dirty)||((s=i.itemForm.get("status_id"))==null?null:s.touched)))),a(3),l("ngForOf",i.mNextPreviousStatuses),a(),l("ngIf",((p=i.itemForm.get("status_id"))==null?null:p.invalid)&&(((p=i.itemForm.get("status_id"))==null?null:p.dirty)||((p=i.itemForm.get("status_id"))==null?null:p.touched))),a(5),l("ngClass",c(12,Oe,i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched))),a(),l("ngIf",i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched)),a(),l("ngIf",((y=i.itemForm.get("status_id"))==null?null:y.value)==5),a(),l("ngIf",((C=i.itemForm.get("status_id"))==null?null:C.value)==5),a(4),l("disabled",i.itemForm.invalid)}},dependencies:[j,H,N,q,D,Pe,Z,le,de,J,ae,Q,X,te,ee],encapsulation:2})}};var $e=()=>[1],rr=()=>[2,4],or=()=>[5,7],mr=()=>[12];function ar(r,m){r&1&&f(0,"app-progress")}function lr(r,m){if(r&1&&(o(0,"div",12),e(1,`
                `),o(2,"a",13),e(3),n(),e(4,`
              `),n()),r&2){let t=u();a(2),l("routerLink",pe("/movement-permits/show/",t.item.id)),a(),_(t.item.application_number)}}function dr(r,m){if(r&1&&(o(0,"div",12),e(1),n()),r&2){let t=u();a(),_(t.item.user==null?null:t.item.user.name)}}function sr(r,m){r&1&&(o(0,"div"),e(1,`
                    `),f(2,"app-review"),e(3,`
                  `),n())}function pr(r,m){r&1&&(o(0,"div"),e(1,`
                    `),f(2,"app-approve"),e(3,`
                  `),n())}function ur(r,m){if(r&1&&(o(0,"section"),e(1,`
                  `),e(2,`
                  `),d(3,sr,4,0,"div",0),e(4,`
                  `),e(5,`
                  `),d(6,pr,4,0,"div",0),e(7,`
                `),n()),r&2){let t=u();a(3),l("ngIf",t.item.status_id===3&&(t.mAppContextService.hasRoles(w(2,$e))||t.mAppContextService.hasRoles(w(3,rr)))),a(3),l("ngIf",t.item.status_id===4&&t.mAppContextService.hasRoles(w(4,$e))||t.mAppContextService.hasRoles(w(5,or)))}}function cr(r,m){r&1&&(o(0,"div"),e(1,`
                    `),f(2,"app-approve"),e(3,`
                  `),n())}function _r(r,m){if(r&1&&(o(0,"section"),e(1,`
                  `),d(2,cr,4,0,"div",0),e(3,`
                `),n()),r&2){let t=u();a(2),l("ngIf",(t.item.status_id===3||t.item.status_id===4)&&(t.mAppContextService.hasRoles(w(1,$e))||t.mAppContextService.hasRoles(w(2,mr))))}}var Le=class r{constructor(m,t,i,s){this.mMovementPermitService=m;this.mToastrService=t;this.mAppContextService=i;this.route=s;this.mProgress=x(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.mProgress.set(!1))},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||r)(g(E),g(A),g(h),g(U))}}static{this.\u0275cmp=k({type:r,selectors:[["app-process"]],standalone:!1,decls:56,vars:5,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","name"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-2","mb-3"],[1,"float-none","w-auto"],[1,"fw-bold","text-muted"],[1,"text-muted"],[1,"text-sm",3,"routerLink"]],template:function(t,i){t&1&&(d(0,ar,1,0,"app-progress",0),o(1,"c-row"),e(2,`
  `),o(3,"c-col",1),e(4,`
    `),o(5,"c-card",2),e(6,`
      `),o(7,"c-card-body"),e(8,`

        `),o(9,"div",3),e(10,`
          `),o(11,"div",4),e(12,`
            `),o(13,"div",5),e(14,`
              `),o(15,"label",6),e(16,"Number:"),n(),e(17,`
              `),d(18,lr,5,3,"div",7),e(19,`
            `),n(),e(20,`
          `),n(),e(21,`
          `),o(22,"div",4),e(23,`
            `),o(24,"div",5),e(25,`
              `),o(26,"label",6),e(27,"Applicant:"),n(),e(28,`
              `),d(29,dr,2,1,"div",7),e(30,`
            `),n(),e(31,`
          `),n(),e(32,`
          `),o(33,"div",8),e(34,`
            `),o(35,"div",5),e(36,`

              `),o(37,"fieldset",9),e(38,`
                `),o(39,"legend",10)(40,"h6",11),e(41,"Process"),n()(),e(42,`
                `),e(43,`
                `),d(44,ur,8,6,"section",0),e(45,`
                `),e(46,`
                `),d(47,_r,4,3,"section",0),e(48,`
              `),n(),e(49,`

            `),n(),e(50,`
          `),n(),e(51,`
        `),n(),e(52,`

      `),n(),e(53,`
    `),n(),e(54,`
  `),n(),e(55,`
`),n()),t&2&&(l("ngIf",i.mProgress()),a(18),l("ngIf",i.item.application_number),a(11),l("ngIf",i.item.user),a(15),l("ngIf",i.item.issuing_body_id==1),a(3),l("ngIf",i.item.issuing_body_id==2))},dependencies:[N,q,D,$,K,z,Y,Be,Re],encapsulation:2})}};var vr=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:we,data:{title:"Movement Permits"}},{path:"create",component:qe,data:{title:"Movement Permits / Create"}},{path:"edit/:id",component:Ae,data:{title:"Movement Permits / Edit"}},{path:"show/:id",component:De,data:{title:"Movement Permits / Show"}},{path:"process/:id",component:Le,data:{title:"Movement Permits / Process"}}],We=class r{static{this.\u0275fac=function(t){return new(t||r)}}static{this.\u0275mod=Ee({type:r})}static{this.\u0275inj=he({imports:[Te,He.forChild(vr),He]})}};var Ct=class r{static{this.\u0275fac=function(t){return new(t||r)}}static{this.\u0275mod=Ee({type:r})}static{this.\u0275inj=he({imports:[Te,We,gt,at,dt,st,pt,ut,vt,yt,mt]})}};export{Ct as PermitModule};
