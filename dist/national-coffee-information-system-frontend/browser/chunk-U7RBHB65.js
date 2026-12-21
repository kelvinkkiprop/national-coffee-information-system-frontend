import{a as Ct}from"./chunk-D5MIKHAE.js";import{b as z,c as v,d as Y,e as J,f as vt,g as gt,h as Q,i as we,k as X,l as Z,m as ie,n as ne,o as re,p as oe,q as ft}from"./chunk-Z54Z24M2.js";import{a as D}from"./chunk-C7Q3AUQ5.js";import{a as W,b as ke,c as h,e as A}from"./chunk-6L4C3RMD.js";import{$ as at,Ca as pt,Da as ut,Ea as ct,G as Ue,Ja as _t,M as ot,Q as Me,R as mt,X as V,Y as U,_ as ve,c as j,d as G,e as N,g as tt,h as it,ia as lt,j as Pe,ka as $,la as K,n as nt,na as dt,o as rt,ta as st,v as H,x as te,y as q}from"./chunk-LJGUVRCI.js";import{Bc as Te,Cb as l,Db as r,Dc as He,Eb as n,Ec as Ve,Fb as f,Hc as et,Na as Ye,Oa as Je,Ob as ce,S as ze,Sa as a,Sb as S,T as Fe,Ub as u,W as Ge,aa as pe,ab as g,ba as ue,cc as Qe,fb as k,gb as Ie,hc as e,ic as _,jc as Xe,kc as _e,lb as d,lc as I,ma as x,mc as T,nc as P,rc as b,sc as me,vc as w,wc as c,xc as Ze}from"./chunk-XTMRHOEK.js";import{a as he,b as Ee,e as St}from"./chunk-2WH2EVR6.js";var xt=St(Ct());var E=class o{constructor(m,i){this.mAppContextService=m;this.http=i}allItems(){let m=`${W.base_url}/movement-permits`;return this.http.get(m,this.mAppContextService.getHttpOptions())}createItem(m){let i=`${W.base_url}/movement-permits`;return this.http.post(i,m)}getOneItem(m){let i=`${W.base_url}/movement-permits/${m}`;return this.http.get(i,this.mAppContextService.getHttpOptions())}updateItem(m,i){let t=`${W.base_url}/movement-permits/${i}`;return this.http.post(t,m)}deleteItem(m){let i=`${W.base_url}/movement-permits/${m.id}`;return this.http.delete(i,this.mAppContextService.getHttpOptions())}paginateItems(m){return this.http.get(m,this.mAppContextService.getHttpOptions())}searchItems(m){let i=`${W.base_url}/search-movement-permits`;return this.http.post(i,m,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let m=`${W.base_url}/unpaginated-items-movement-permits`;return this.http.get(m,this.mAppContextService.getHttpOptions())}filterPermitTypes(m){let i=`${W.base_url}/filter-permit-types/${m}`;return this.http.get(i,this.mAppContextService.getHttpOptions())}nextPreviousStatusItem(m){let i=`${W.base_url}/next-previous-status-process-movement-permits/${m}`;return this.http.get(i,this.mAppContextService.getHttpOptions())}reviewApplicationItem(m){let i=`${W.base_url}/review-process-movement-permits/${m.id}`;return this.http.post(i,m,this.mAppContextService.getHttpOptions())}approvalApplicationItem(m){let i=`${W.base_url}/approve-process-movement-permits/${m.id}`;return this.http.post(i,m,this.mAppContextService.getHttpOptions())}onDownloadPermit(m){let i=new nt;i=i.set("Accept","application/pdf");let t=`${W.base_url}/movement-permits-pdf/${m.id}`;return this.http.get(t,{headers:i,responseType:"blob"})}static{this.\u0275fac=function(i){return new(i||o)(Ge(h),Ge(rt))}}static{this.\u0275prov=ze({token:o,factory:o.\u0275fac,providedIn:"root"})}};var ht=o=>({"is-invalid":o}),$e=()=>[1],Et=o=>["/movement-permits/process",o],Ft=(o,m,i,t,s,p,y)=>({"bg-secondary":o,"bg-info":m,"bg-dark":i,"bg-warning":t,"bg-success":s,"bg-primary":p,"bg-danger":y}),It=()=>[2],Tt=(o,m)=>({active:o,disabled:m});function Pt(o,m){o&1&&f(0,"app-progress")}function Mt(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function kt(o,m){if(o&1&&(r(0,"div",16),e(1,`
                  `),d(2,Mt,2,0,"div",1),e(3,`
                `),n()),o&2){let i=u();a(2),l("ngIf",i.search_term.errors==null?null:i.search_term.errors.required)}}function wt(o,m){if(o&1&&(r(0,"span",30),e(1),n()),o&2){let i=u().$implicit;l("routerLink",me("/payments/show/",i.payment_id))("ngClass",(i.payment==null?null:i.payment.status_id)===1?"chip-danger":"chip-success"),a(),_(i.payment==null?null:i.payment.status.name)}}function Nt(o,m){if(o&1){let i=ce();r(0,"span"),e(1,`
                    `),r(2,"button",31),S("click",function(){pe(i);let s=u().$implicit,p=u(2);return ue(p.onDownloadPermit(s))}),e(3,"Download"),n(),e(4,`
                  `),n()}}function qt(o,m){if(o&1&&(r(0,"button",32),e(1," "),f(2,"i",33),n()),o&2){let i=u().$implicit;l("routerLink",me("/movement-permits/edit/",i.id))}}function At(o,m){if(o&1){let i=ce();r(0,"button",34),S("click",function(){pe(i);let s=u().$implicit,p=u(2);return ue(p.onDelete(s))}),f(1,"i",35),n()}}function Dt(o,m){if(o&1&&(r(0,"tr"),e(1,`
                `),r(2,"td"),e(3),He(4,"number"),n(),e(5,`
                `),r(6,"td")(7,"a",22),e(8),n()(),e(9,`
                `),r(10,"td"),e(11),n(),e(12,`
                `),r(13,"td"),e(14),n(),e(15,`
                `),r(16,"td"),e(17),n(),e(18,`
                `),r(19,"td"),d(20,wt,2,4,"span",23),n(),e(21,`
                `),r(22,"td"),e(23),n(),e(24,`
                `),r(25,"td")(26,"span",24),e(27),n()(),e(28,`
                `),r(29,"td"),e(30,`
                  `),d(31,Nt,5,0,"span",1),e(32,`
                `),n(),e(33,`
                `),r(34,"td"),e(35),He(36,"date"),n(),e(37,`
                `),r(38,"td"),e(39,`
                  `),r(40,"div",25),e(41,`
                    `),r(42,"button",26),f(43,"i",27),n(),e(44,`
                    `),d(45,qt,3,2,"button",28),e(46,`
                    `),d(47,At,2,0,"button",29),e(48,`
                  `),n(),e(49,`
                `),n(),e(50,`
              `),n()),o&2){let i=m.$implicit,t=m.index,s=u(2);a(3),Xe("",Ve(4,19,s.mPageFrom+t),"."),a(4),l("routerLink",me("/movement-permits/show/",i.id)),a(),_(i.application_number),a(3),_(i.user==null?null:i.user.name),a(3),_(i.type==null?null:i.type.name),a(3),_e("",i.issuing_body==null?null:i.issuing_body.name,"\xA0(",i.issuing_body==null?null:i.issuing_body.alias,")"),a(3),l("ngIf",i.payment),a(3),_(i.used==1?"Yes":"No"),a(3),l("routerLink",s.mAppContextService.hasTypes(w(23,$e))?c(24,Et,i.id):null)("ngClass",Te(26,Ft,i.status_id==1,i.status_id==2,i.status_id==3,i.status_id==4,i.status_id==5,i.status_id==6,i.status_id==7)),a(),_(i==null||i.status==null?null:i.status.name),a(4),l("ngIf",i.status_id===5),a(4),_(Ve(36,21,i.created_at)),a(7),l("routerLink",me("/movement-permits/show/",i.id)),a(3),l("ngIf",s.mAppContextService.hasRoles(w(34,$e))||s.mAppContextService.hasTypes(w(35,It))&&(i.status_id==1||i.status_id==2)),a(2),l("ngIf",s.mAppContextService.hasRoles(w(36,$e)))}}function Bt(o,m){if(o&1&&(r(0,"div",17),e(1,`
          `),r(2,"table",18),e(3,`
            `),r(4,"thead",19),e(5,`
              `),r(6,"tr"),e(7,`
                `),r(8,"th",20),e(9,"#"),n(),e(10,`
                `),r(11,"th",20),e(12,"Number"),n(),e(13,`
                `),r(14,"th",20),e(15,"Applicant"),n(),e(16,`
                `),r(17,"th",20),e(18,"Type"),n(),e(19,`
                `),r(20,"th",20),e(21,"Issuing Entity"),n(),e(22,`
                `),r(23,"th",20),e(24,"Payment"),n(),e(25,`
                `),r(26,"th",20),e(27,"Used"),n(),e(28,`
                `),r(29,"th",20),e(30,"Status"),n(),e(31,`
                `),r(32,"th",20),e(33,"Permit"),n(),e(34,`
                `),r(35,"th",20),e(36,"Created"),n(),e(37,`
                `),r(38,"th",20),e(39,"Action"),n(),e(40,`
              `),n(),e(41,`
            `),n(),e(42,`
            `),r(43,"tbody"),e(44,`
              `),d(45,Dt,51,37,"tr",21),e(46,`
            `),n(),e(47,`
          `),n(),e(48,`
        `),n()),o&2){let i=u();a(45),l("ngForOf",i.mMovementPermits)}}function Ot(o,m){if(o&1){let i=ce();r(0,"li",38),e(1,`
              `),r(2,"a",39),S("click",function(){let s=pe(i).$implicit,p=u(2);return ue(p.onChangePage(s.url))}),n(),e(3,`
            `),n()}if(o&2){let i=m.$implicit;l("ngClass",Ze(2,Tt,i.active,!i.url)),a(2),l("innerHTML",i.label,Ye)}}function Rt(o,m){if(o&1&&(r(0,"div"),e(1,`
          `),r(2,"ul",36),e(3,`
            `),d(4,Ot,4,5,"li",37),e(5,`
          `),n(),e(6,`
        `),n()),o&2){let i=u();a(4),l("ngForOf",i.links)}}function Lt(o,m){o&1&&(e(0,`
          `),r(1,"p",40),e(2,"No items"),n(),e(3,`
        `))}var Ne=class o{constructor(m,i,t){this.mMovementPermitService=m;this.mToastrService=i;this.mAppContextService=t;this.mMovementPermits={};this.links=[];this.mProgress=x(!1)}ngOnInit(){this.index(),this.search_term=new gt("",v.required),this.itemForm=new vt({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mMovementPermitService.allItems().subscribe({next:m=>{m&&(this.mPageFrom=m.from,this.mMovementPermits=m.data,this.links=m.links),this.mProgress.set(!1)},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onChangePage(m){this.mProgress.set(!0),this.mMovementPermitService.paginateItems(m).subscribe({next:i=>{i&&(this.mPageFrom=i.from,this.mMovementPermits=i.data,this.links=i.links,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onDelete(m){xt.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+m.application_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mMovementPermitService.deleteItem(m).subscribe({next:s=>{s&&(this.mMovementPermits=this.mMovementPermits.filter(p=>p.id!==m.id),this.mToastrService.warning(s.message),this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}}))})}onSubmit(m){this.mProgress.set(!0),this.mMovementPermitService.searchItems(m).subscribe({next:i=>{i&&(this.mMovementPermits=i.salutations,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onSearch(m){this.mProgress.set(!0),this.mMovementPermitService.searchItems(m).subscribe({next:i=>{i&&(this.mMovementPermits=i.data,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onDownloadPermit(m){this.mProgress.set(!0),this.mMovementPermitService.onDownloadPermit(m).subscribe({next:i=>{if(i){this.mToastrService.success(i.message);let s=i;var t=URL.createObjectURL(s);window.open(t,"_blank"),this.mProgress.set(!1)}},error:i=>{i.error.message&&this.mToastrService.error(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||o)(g(E),g(A),g(h))}}static{this.\u0275cmp=k({type:o,selectors:[["app-index"]],standalone:!1,decls:54,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/movement-permits/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],["class","chip chip-clickable",3,"routerLink","ngClass",4,"ngIf"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],["class","btn btn-dark btn-sm me-1",3,"routerLink",4,"ngIf"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"chip","chip-clickable",3,"routerLink","ngClass"],[1,"btn","btn-link","btn-sm",3,"click"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(i,t){if(i&1&&(d(0,Pt,1,0,"app-progress",1),r(1,"c-row"),e(2,`
  `),r(3,"c-col",2),e(4,`
    `),r(5,"c-card",3),e(6,`
      `),r(7,"c-card-header"),e(8,`
        `),r(9,"div",4),e(10,`
          `),r(11,"div",5),e(12,`
            `),r(13,"a",6),e(14,`
              `),f(15,"i",7),e(16,` Add
            `),n(),e(17,`
          `),n(),e(18,`
          `),r(19,"div"),e(20,`
            `),r(21,"form",8),S("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),r(23,"div",9),e(24,`
                `),f(25,"input",10),e(26,`
                `),r(27,"div",11),e(28,`
                  `),r(29,"button",12),e(30,`
                    `),f(31,"i",13),e(32,`
                  `),n(),e(33,`
                `),n(),e(34,`
                `),d(35,kt,4,1,"div",14),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
          `),n(),e(39,`
        `),n(),e(40,`
      `),n(),e(41,`
      `),r(42,"c-card-body"),e(43,`

        `),d(44,Bt,49,1,"div",15),e(45,`

        `),d(46,Rt,7,1,"div",1),e(47,`

        `),d(48,Lt,4,0,"ng-template",null,0,et),e(50,`

      `),n(),e(51,`
    `),n(),e(52,`
  `),n(),e(53,`
`),n()),i&2){let s=Qe(49);l("ngIf",t.mProgress()),a(21),l("formGroup",t.itemForm),a(4),l("ngClass",c(7,ht,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),a(10),l("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),a(9),l("ngIf",t.mMovementPermits.length>0)("ngIfElse",s),a(2),l("ngIf",t.links)}},dependencies:[j,G,N,q,D,V,U,ve,$,K,ut,pt,Q,z,Y,J,Z,X,it,tt],encapsulation:2})}};var M=o=>({"is-invalid":o});function Wt(o,m){o&1&&f(0,"app-progress")}function jt(o,m){if(o&1&&(r(0,"option",44),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_e("",i.name," (",i.alias,")")}}function Gt(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ht(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,Gt,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("issuing_body_id"))==null||i.errors==null?null:i.errors.required)}}function Vt(o,m){if(o&1&&(r(0,"option",44),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function Ut(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function $t(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,Ut,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("type_id"))==null||i.errors==null?null:i.errors.required)}}function Kt(o,m){if(o&1&&(r(0,"option",44),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function zt(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Yt(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,zt,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u(2);a(2),l("ngIf",(i=t.itemForm.get("county_id"))==null||i.errors==null?null:i.errors.required)}}function Jt(o,m){if(o&1&&(r(0,"div",6),e(1,`
              `),r(2,"div",7),e(3,`
                `),r(4,"label",46),e(5,"County:"),n(),e(6,`
                `),r(7,"select",47),e(8,`
                  `),r(9,"option",10),e(10,"--- Select county ---"),n(),e(11,`
                  `),d(12,Kt,2,3,"option",11),e(13,`
                `),n(),e(14,`
                `),d(15,Yt,4,1,"div",12),e(16,`
              `),n(),e(17,`
            `),n()),o&2){let i,t,s=u();a(7),l("ngClass",c(3,M,((i=s.itemForm.get("county_id"))==null?null:i.invalid)&&(((i=s.itemForm.get("county_id"))==null?null:i.dirty)||((i=s.itemForm.get("county_id"))==null?null:i.touched)))),a(5),l("ngForOf",s.mCounties),a(3),l("ngIf",((t=s.itemForm.get("county_id"))==null?null:t.invalid)&&(((t=s.itemForm.get("county_id"))==null?null:t.dirty)||((t=s.itemForm.get("county_id"))==null?null:t.touched)))}}function Qt(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Xt(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,Qt,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("mark").errors)==null?null:i.required)}}function Zt(o,m){if(o&1&&(r(0,"option",44),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function ei(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function ti(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,ei,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("coffee_species_id"))==null||i.errors==null?null:i.errors.required)}}function ii(o,m){if(o&1&&(r(0,"option",44),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function ni(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function ri(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,ni,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("coffee_form_id"))==null||i.errors==null?null:i.errors.required)}}function oi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function mi(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,oi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("number_of_bags").errors)==null?null:i.required)}}function ai(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function li(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,ai,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("origin").errors)==null?null:i.required)}}function di(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function si(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,di,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("destination").errors)==null?null:i.required)}}function pi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function ui(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,pi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("distance").errors)==null?null:i.required)}}function ci(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function _i(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,ci,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("vehicle_registration_number").errors)==null?null:i.required)}}function vi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function gi(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,vi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("driver_name").errors)==null?null:i.required)}}function fi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function xi(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,fi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("driver_id_number").errors)==null?null:i.required)}}function yi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function bi(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,yi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("booking_slip").errors)==null?null:i.required)}}function Si(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ci(o,m){if(o&1&&(r(0,"div",45),e(1,`
                  `),d(2,Si,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("booking_slip_number").errors)==null?null:i.required)}}var Ae=class o{constructor(m,i,t,s,p){this.mMovementPermitService=m;this.mToastrService=i;this.mAppContextService=t;this.router=s;this.fb=p;this.mProgress=x(!1);this.itemForm=this.fb.group({issuing_body_id:["",v.required],type_id:["",v.required],county_id:["",v.nullValidator],mark:["",v.nullValidator],coffee_species_id:["",v.required],coffee_form_id:["",v.required],number_of_bags:["",v.required],origin:["",v.required],destination:["",v.required],distance:["",v.required],vehicle_registration_number:["",v.required],driver_name:["",v.required],driver_id_number:["",v.required],booking_slip:["",v.required],booking_slip_number:["",v.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(m){let i=new FormData;i.append("issuing_body_id",m.issuing_body_id),i.append("type_id",m.type_id),i.append("county_id",m.county_id),i.append("mark",m.mark),i.append("coffee_species_id",m.coffee_species_id),i.append("coffee_form_id",m.coffee_form_id),i.append("number_of_bags",m.number_of_bags),i.append("origin",m.origin),i.append("destination",m.destination),i.append("distance",m.distance),i.append("vehicle_registration_number",m.vehicle_registration_number),i.append("driver_name",m.driver_name),i.append("driver_id_number",m.driver_id_number),i.append("booking_slip",this.booking_slip_file,this.booking_slip_file.name),i.append("booking_slip_number",m.booking_slip_number),i.append("_method","POST"),this.mProgress.set(!0),this.mMovementPermitService.createItem(i).subscribe({next:t=>{if(t){if(t.status=="success"){this.mToastrService.success(t.message);let s=t.data.payment;s?this.router.navigateByUrl("/payments/show/"+s.id):this.router.navigateByUrl("/movement-permits")}else this.mToastrService.warning(t.message);this.mProgress.set(!1)}},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mMovementPermitService.unpaginatedItems().subscribe({next:m=>{m&&(this.mIssuingBodies=m.data.issuing_bodies,this.mCoffeeSpecies=m.data.coffee_species,this.mCoffeeForms=m.data.coffee_forms,this.mCounties=m.data.counties,this.mProgress.set(!1))},error:m=>{this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onIssuingBodyChange(m){let i=m.value;this.mProgress.set(!0),this.mMovementPermitService.filterPermitTypes(i).subscribe({next:t=>{t&&(this.mMovementPermitTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onBookingSlipChange(m){if(m.target.value){let i=m.target.files[0];this.booking_slip_file=i}}static{this.\u0275fac=function(i){return new(i||o)(g(E),g(A),g(h),g(te),g(oe))}}static{this.\u0275cmp=k({type:o,selectors:[["app-create"]],standalone:!1,decls:244,vars:64,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"card-title","text-muted"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","issuing_body_id",1,"col-form-label","required1"],["formControlName","issuing_body_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngClass"],["class","col-md-12",4,"ngIf"],[1,"col-md-6"],["for","mark",1,"col-form-label","required1"],["formControlName","mark","type","text",1,"form-control",3,"ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngClass"],["for","number_of_bags",1,"col-form-label","required"],["formControlName","number_of_bags","type","number",1,"form-control",3,"ngClass"],["for","origin",1,"col-form-label","required"],["formControlName","origin","type","text",1,"form-control",3,"ngClass"],["for","destination",1,"col-form-label","required"],["formControlName","destination","type","text",1,"form-control",3,"ngClass"],["for","distance",1,"col-form-label","required"],["formControlName","distance","type","number",1,"form-control",3,"ngClass"],["for","vehicle_registration_number",1,"col-form-label","required"],["formControlName","vehicle_registration_number","type","text",1,"form-control",3,"ngClass"],["for","driver_name",1,"col-form-label","required"],["formControlName","driver_name","type","text",1,"form-control",3,"ngClass"],["for","driver_id_number",1,"col-form-label","required"],["formControlName","driver_id_number","type","text",1,"form-control",3,"ngClass"],["for","booking_slip",1,"col-form-label","required"],["formControlName","booking_slip","type","file",1,"form-control",3,"change","ngClass"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngClass"]],template:function(i,t){if(i&1&&(d(0,Wt,1,0,"app-progress",0),r(1,"c-row"),e(2,`
  `),r(3,"c-col",1),e(4,`
    `),r(5,"c-card",2),e(6,`
      `),r(7,"c-card-header"),e(8,`
        `),r(9,"div",3),e(10,"Please note that movement permits are valid for "),r(11,"strong"),e(12,"only 3 days"),n(),e(13," from the date of approval."),n(),e(14,`
      `),n(),e(15,`
      `),r(16,"c-card-body"),e(17,`

        `),r(18,"form",4),S("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(19,`
          `),r(20,"div",5),e(21,`
            `),r(22,"div",6),e(23,`
              `),r(24,"div",7),e(25,`
                `),r(26,"label",8),e(27,"Issuing Body:"),n(),e(28,`
                `),r(29,"select",9),S("change",function(p){return t.onIssuingBodyChange(p.target)}),e(30,`
                  `),r(31,"option",10),e(32,"--- Select body ---"),n(),e(33,`
                  `),d(34,jt,2,4,"option",11),e(35,`
                `),n(),e(36,`
                `),d(37,Ht,4,1,"div",12),e(38,`
              `),n(),e(39,`
            `),n(),e(40,`
            `),r(41,"div",6),e(42,`
              `),r(43,"div",7),e(44,`
                `),r(45,"label",13),e(46,"Movement Permit Type:"),n(),e(47,`
                `),r(48,"select",14),e(49,`
                  `),r(50,"option",10),e(51,"--- Select type ---"),n(),e(52,`
                  `),d(53,Vt,2,3,"option",11),e(54,`
                `),n(),e(55,`
                `),d(56,$t,4,1,"div",12),e(57,`
              `),n(),e(58,`
            `),n(),e(59,`
            `),d(60,Jt,18,5,"div",15),e(61,`
            `),r(62,"div",16),e(63,`
              `),r(64,"div",7),e(65,`
                `),r(66,"label",17),e(67,"Mark:"),n(),e(68,`
                `),f(69,"input",18),e(70,`
                `),d(71,Xt,4,1,"div",12),e(72,`
              `),n(),e(73,`
            `),n(),e(74,`
            `),r(75,"div",16),e(76,`
              `),r(77,"div",7),e(78,`
                `),r(79,"label",19),e(80,"Coffee Species:"),n(),e(81,`
                `),r(82,"select",20),e(83,`
                  `),r(84,"option",10),e(85,"--- Select species ---"),n(),e(86,`
                  `),d(87,Zt,2,3,"option",11),e(88,`
                `),n(),e(89,`
                `),d(90,ti,4,1,"div",12),e(91,`
              `),n(),e(92,`
            `),n(),e(93,`
            `),r(94,"div",16),e(95,`
              `),r(96,"div",7),e(97,`
                `),r(98,"label",21),e(99,"Coffee Form:"),n(),e(100,`
                `),r(101,"select",22),e(102,`
                  `),r(103,"option",10),e(104,"--- Select form ---"),n(),e(105,`
                  `),d(106,ii,2,3,"option",11),e(107,`
                `),n(),e(108,`
                `),d(109,ri,4,1,"div",12),e(110,`
              `),n(),e(111,`
            `),n(),e(112,`
            `),r(113,"div",16),e(114,`
              `),r(115,"div",7),e(116,`
                `),r(117,"label",23),e(118,"Number of Bags (60 Kg Bags):"),n(),e(119,`
                `),f(120,"input",24),e(121,`
                `),d(122,mi,4,1,"div",12),e(123,`
              `),n(),e(124,`
            `),n(),e(125,`
            `),r(126,"div",16),e(127,`
              `),r(128,"div",7),e(129,`
                `),r(130,"label",25),e(131,"Moving From (Origin):"),n(),e(132,`
                `),f(133,"input",26),e(134,`
                `),d(135,li,4,1,"div",12),e(136,`
              `),n(),e(137,`
            `),n(),e(138,`
            `),r(139,"div",16),e(140,`
              `),r(141,"div",7),e(142,`
                `),r(143,"label",27),e(144,"To (Destination):"),n(),e(145,`
                `),f(146,"input",28),e(147,`
                `),d(148,si,4,1,"div",12),e(149,`
              `),n(),e(150,`
            `),n(),e(151,`
            `),r(152,"div",6),e(153,`
              `),r(154,"div",7),e(155,`
                `),r(156,"label",29),e(157,"Distance (KM):"),n(),e(158,`
                `),f(159,"input",30),e(160,`
                `),d(161,ui,4,1,"div",12),e(162,`
              `),n(),e(163,`
            `),n(),e(164,`
             `),r(165,"div",6),e(166,`
              `),r(167,"div",7),e(168,`
                `),r(169,"label",31),e(170,"Vehicle/Wagon Registration Number:"),n(),e(171,`
                `),f(172,"input",32),e(173,`
                `),d(174,_i,4,1,"div",12),e(175,`
              `),n(),e(176,`
            `),n(),e(177,`
            `),r(178,"div",16),e(179,`
              `),r(180,"div",7),e(181,`
                `),r(182,"label",33),e(183,"Driver(s) Name:"),n(),e(184,`
                `),f(185,"input",34),e(186,`
                `),d(187,gi,4,1,"div",12),e(188,`
              `),n(),e(189,`
            `),n(),e(190,`
            `),r(191,"div",16),e(192,`
              `),r(193,"div",7),e(194,`
                `),r(195,"label",35),e(196,"Driver(s) ID Number:"),n(),e(197,`
                `),f(198,"input",36),e(199,`
                `),d(200,xi,4,1,"div",12),e(201,`
              `),n(),e(202,`
            `),n(),e(203,`
            `),r(204,"div",16),e(205,`
              `),r(206,"div",7),e(207,`
                `),r(208,"label",37),e(209,"Booking Slip:"),n(),e(210,`
                `),r(211,"input",38),S("change",function(p){return t.onBookingSlipChange(p)}),n(),e(212,`
                `),d(213,bi,4,1,"div",12),e(214,`
              `),n(),e(215,`
            `),n(),e(216,`
            `),r(217,"div",16),e(218,`
              `),r(219,"div",7),e(220,`
                `),r(221,"label",39),e(222,"Booking Slip Number:"),n(),e(223,`
                `),f(224,"input",40),e(225,`
                `),d(226,Ci,4,1,"div",12),e(227,`
              `),n(),e(228,`
            `),n(),e(229,`
          `),n(),e(230,`
          `),r(231,"div",41),e(232,`
            `),r(233,"button",42),e(234,"Cancel"),n(),e(235,`
            `),r(236,"button",43),e(237,"Submit"),n(),e(238,`
          `),n(),e(239,`
        `),n(),e(240,`

      `),n(),e(241,`
    `),n(),e(242,`
  `),n(),e(243,`
`),n()),i&2){let s,p,y,C,Ce,B,O,R,L;l("ngIf",t.mProgress()),a(18),l("formGroup",t.itemForm),a(11),l("ngClass",c(36,M,((s=t.itemForm.get("issuing_body_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("issuing_body_id"))==null?null:s.dirty)||((s=t.itemForm.get("issuing_body_id"))==null?null:s.touched)))),a(5),l("ngForOf",t.mIssuingBodies),a(3),l("ngIf",((p=t.itemForm.get("issuing_body_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("issuing_body_id"))==null?null:p.dirty)||((p=t.itemForm.get("issuing_body_id"))==null?null:p.touched))),a(11),l("ngClass",c(38,M,((y=t.itemForm.get("type_id"))==null?null:y.invalid)&&(((y=t.itemForm.get("type_id"))==null?null:y.dirty)||((y=t.itemForm.get("type_id"))==null?null:y.touched)))),a(5),l("ngForOf",t.mMovementPermitTypes),a(3),l("ngIf",((C=t.itemForm.get("type_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("type_id"))==null?null:C.dirty)||((C=t.itemForm.get("type_id"))==null?null:C.touched))),a(4),l("ngIf",((Ce=t.itemForm.get("issuing_body_id"))==null?null:Ce.value)==2),a(9),l("ngClass",c(40,M,t.itemForm.get("mark").invalid&&(t.itemForm.get("mark").dirty||t.itemForm.get("mark").touched))),a(2),l("ngIf",t.itemForm.get("mark").invalid&&(t.itemForm.get("mark").dirty||t.itemForm.get("mark").touched)),a(11),l("ngClass",c(42,M,((B=t.itemForm.get("coffee_species_id"))==null?null:B.invalid)&&(((B=t.itemForm.get("coffee_species_id"))==null?null:B.dirty)||((B=t.itemForm.get("coffee_species_id"))==null?null:B.touched)))),a(5),l("ngForOf",t.mCoffeeSpecies),a(3),l("ngIf",((O=t.itemForm.get("coffee_species_id"))==null?null:O.invalid)&&(((O=t.itemForm.get("coffee_species_id"))==null?null:O.dirty)||((O=t.itemForm.get("coffee_species_id"))==null?null:O.touched))),a(11),l("ngClass",c(44,M,((R=t.itemForm.get("coffee_form_id"))==null?null:R.invalid)&&(((R=t.itemForm.get("coffee_form_id"))==null?null:R.dirty)||((R=t.itemForm.get("coffee_form_id"))==null?null:R.touched)))),a(5),l("ngForOf",t.mCoffeeForms),a(3),l("ngIf",((L=t.itemForm.get("coffee_form_id"))==null?null:L.invalid)&&(((L=t.itemForm.get("coffee_form_id"))==null?null:L.dirty)||((L=t.itemForm.get("coffee_form_id"))==null?null:L.touched))),a(11),l("ngClass",c(46,M,t.itemForm.get("number_of_bags").invalid&&(t.itemForm.get("number_of_bags").dirty||t.itemForm.get("number_of_bags").touched))),a(2),l("ngIf",t.itemForm.get("number_of_bags").invalid&&(t.itemForm.get("number_of_bags").dirty||t.itemForm.get("number_of_bags").touched)),a(11),l("ngClass",c(48,M,t.itemForm.get("origin").invalid&&(t.itemForm.get("origin").dirty||t.itemForm.get("origin").touched))),a(2),l("ngIf",t.itemForm.get("origin").invalid&&(t.itemForm.get("origin").dirty||t.itemForm.get("origin").touched)),a(11),l("ngClass",c(50,M,t.itemForm.get("destination").invalid&&(t.itemForm.get("destination").dirty||t.itemForm.get("destination").touched))),a(2),l("ngIf",t.itemForm.get("destination").invalid&&(t.itemForm.get("destination").dirty||t.itemForm.get("destination").touched)),a(11),l("ngClass",c(52,M,t.itemForm.get("distance").invalid&&(t.itemForm.get("distance").dirty||t.itemForm.get("distance").touched))),a(2),l("ngIf",t.itemForm.get("distance").invalid&&(t.itemForm.get("distance").dirty||t.itemForm.get("distance").touched)),a(11),l("ngClass",c(54,M,t.itemForm.get("vehicle_registration_number").invalid&&(t.itemForm.get("vehicle_registration_number").dirty||t.itemForm.get("vehicle_registration_number").touched))),a(2),l("ngIf",t.itemForm.get("vehicle_registration_number").invalid&&(t.itemForm.get("vehicle_registration_number").dirty||t.itemForm.get("vehicle_registration_number").touched)),a(11),l("ngClass",c(56,M,t.itemForm.get("driver_name").invalid&&(t.itemForm.get("driver_name").dirty||t.itemForm.get("driver_name").touched))),a(2),l("ngIf",t.itemForm.get("driver_name").invalid&&(t.itemForm.get("driver_name").dirty||t.itemForm.get("driver_name").touched)),a(11),l("ngClass",c(58,M,t.itemForm.get("driver_id_number").invalid&&(t.itemForm.get("driver_id_number").dirty||t.itemForm.get("driver_id_number").touched))),a(2),l("ngIf",t.itemForm.get("driver_id_number").invalid&&(t.itemForm.get("driver_id_number").dirty||t.itemForm.get("driver_id_number").touched)),a(11),l("ngClass",c(60,M,t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched)),a(11),l("ngClass",c(62,M,t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched)),a(10),l("disabled",t.itemForm.invalid)}},dependencies:[j,G,N,q,D,V,U,ve,$,K,Q,ne,re,z,we,ie,Y,J,Z,X],encapsulation:2})}};var F=o=>({"is-invalid":o});function hi(o,m){o&1&&f(0,"app-progress")}function Ei(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_e("",i.name," (",i.alias,")")}}function Fi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ii(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Fi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("issuing_body_id"))==null||i.errors==null?null:i.errors.required)}}function Ti(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function Pi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Mi(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Pi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("type_id"))==null||i.errors==null?null:i.errors.required)}}function ki(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function wi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ni(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,wi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u(2);a(2),l("ngIf",(i=t.itemForm.get("county_id"))==null||i.errors==null?null:i.errors.required)}}function qi(o,m){if(o&1){let i=ce();r(0,"div",6),e(1,`
              `),r(2,"div",7),e(3,`
                `),r(4,"label",47),e(5,"County:"),n(),e(6,`
                `),r(7,"select",48),P("ngModelChange",function(s){pe(i);let p=u();return T(p.item.county_id,s)||(p.item.county_id=s),ue(s)}),e(8,`
                  `),r(9,"option",10),e(10,"--- Select county ---"),n(),e(11,`
                  `),d(12,ki,2,3,"option",11),e(13,`
                `),n(),e(14,`
                `),d(15,Ni,4,1,"div",12),e(16,`
              `),n(),e(17,`
            `),n()}if(o&2){let i,t,s=u();a(7),I("ngModel",s.item.county_id),l("ngClass",c(4,F,((i=s.itemForm.get("county_id"))==null?null:i.invalid)&&(((i=s.itemForm.get("county_id"))==null?null:i.dirty)||((i=s.itemForm.get("county_id"))==null?null:i.touched)))),a(5),l("ngForOf",s.mCounties),a(3),l("ngIf",((t=s.itemForm.get("county_id"))==null?null:t.invalid)&&(((t=s.itemForm.get("county_id"))==null?null:t.dirty)||((t=s.itemForm.get("county_id"))==null?null:t.touched)))}}function Ai(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function Di(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Bi(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Di,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("type_id"))==null||i.errors==null?null:i.errors.required)}}function Oi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ri(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Oi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("mark").errors)==null?null:i.required)}}function Li(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function Wi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function ji(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Wi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("coffee_species_id"))==null||i.errors==null?null:i.errors.required)}}function Gi(o,m){if(o&1&&(r(0,"option",45),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.name)}}function Hi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Vi(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Hi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("coffee_form_id"))==null||i.errors==null?null:i.errors.required)}}function Ui(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function $i(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Ui,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("number_of_bags").errors)==null?null:i.required)}}function Ki(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function zi(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Ki,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("origin").errors)==null?null:i.required)}}function Yi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ji(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Yi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("destination").errors)==null?null:i.required)}}function Qi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Xi(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Qi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("distance").errors)==null?null:i.required)}}function Zi(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function en(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,Zi,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("vehicle_registration_number").errors)==null?null:i.required)}}function tn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function nn(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,tn,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("driver_name").errors)==null?null:i.required)}}function rn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function on(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,rn,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("driver_id_number").errors)==null?null:i.required)}}function mn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function an(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,mn,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("booking_slip").errors)==null?null:i.required)}}function ln(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function dn(o,m){if(o&1&&(r(0,"div",46),e(1,`
                  `),d(2,ln,2,0,"div",0),e(3,`
                `),n()),o&2){let i,t=u();a(2),l("ngIf",(i=t.itemForm.get("booking_slip_number").errors)==null?null:i.required)}}var De=class o{constructor(m,i,t,s,p,y){this.mMovementPermitService=m;this.mToastrService=i;this.mAppContextService=t;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.itemForm=this.fb.group({issuing_body_id:["",v.required],type_id:["",v.required],county_id:["",v.nullValidator],mark:["",v.nullValidator],coffee_species_id:["",v.required],coffee_form_id:["",v.required],number_of_bags:["",v.required],origin:["",v.required],destination:["",v.required],distance:["",v.required],vehicle_registration_number:["",v.required],driver_name:["",v.required],driver_id_number:["",v.required],booking_slip:["",v.required],booking_slip_number:["",v.required]})}ngOnInit(){this.loadUnpaginatedItems(),this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{if(m){if(m.status=="success"){this.mToastrService.success(m.message),this.item=m;let i=m.data.payment?.id;i?this.router.navigateByUrl("/payments/show/"+i):this.router.navigateByUrl("/licenses")}else this.mToastrService.warning(m.message);this.mProgress.set(!1)}},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onSubmit(m){let i=new FormData;i.append("issuing_body_id",m.issuing_body_id),i.append("type_id",m.type_id),i.append("county_id",m.county_id),i.append("mark",m.mark),i.append("coffee_species_id",m.coffee_species_id),i.append("coffee_form_id",m.coffee_form_id),i.append("number_of_bags",m.number_of_bags),i.append("origin",m.origin),i.append("destination",m.destination),i.append("distance",m.distance),i.append("vehicle_registration_number",m.vehicle_registration_number),i.append("driver_name",m.driver_name),i.append("driver_id_number",m.driver_id_number),i.append("booking_slip",this.booking_slip_file,this.booking_slip_file.name),i.append("booking_slip_number",m.booking_slip_number),i.append("_method","PUT"),this.mProgress.set(!0),this.mMovementPermitService.updateItem(i,this.item.id).subscribe({next:t=>{if(t){this.mToastrService.success(t.message);let s=t.data.payment;s?this.router.navigateByUrl("/payments/show/"+s.id):this.router.navigateByUrl("/movement-permits"),this.mProgress.set(!1)}},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mMovementPermitService.unpaginatedItems().subscribe({next:m=>{m&&(this.mIssuingBodies=m.data.issuing_bodies,this.mMovementPermitTypes=m.data.movement_permit_types,this.mCoffeeSpecies=m.data.coffee_species,this.mCoffeeForms=m.data.coffee_forms,this.mCounties=m.data.counties,this.mProgress.set(!1))},error:m=>{this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}onIssuingBodyChange(m){let i=m.value;this.mProgress.set(!0),this.mMovementPermitService.filterPermitTypes(i).subscribe({next:t=>{t&&(this.mMovementPermitTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onBookingSlipChange(m){if(m.target.value){let i=m.target.files[0];this.booking_slip_file=i}}static{this.\u0275fac=function(i){return new(i||o)(g(E),g(A),g(h),g(te),g(oe),g(H))}}static{this.\u0275cmp=k({type:o,selectors:[["app-edit"]],standalone:!1,decls:263,vars:82,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"card-title","text-muted"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","issuing_body_id",1,"col-form-label","required1"],["formControlName","issuing_body_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngClass"],["class","col-md-12",4,"ngIf"],[1,"col-md-6"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","mark",1,"col-form-label","required1"],["formControlName","mark","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","number_of_bags",1,"col-form-label","required"],["formControlName","number_of_bags","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","origin",1,"col-form-label","required"],["formControlName","origin","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","destination",1,"col-form-label","required"],["formControlName","destination","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","distance",1,"col-form-label","required"],["formControlName","distance","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","vehicle_registration_number",1,"col-form-label","required"],["formControlName","vehicle_registration_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","driver_name",1,"col-form-label","required"],["formControlName","driver_name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","driver_id_number",1,"col-form-label","required"],["formControlName","driver_id_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","booking_slip",1,"col-form-label","required"],["formControlName","booking_slip","type","file",1,"form-control",3,"change","ngModelChange","ngModel","ngClass"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"]],template:function(i,t){if(i&1&&(d(0,hi,1,0,"app-progress",0),r(1,"c-row"),e(2,`
  `),r(3,"c-col",1),e(4,`
    `),r(5,"c-card",2),e(6,`
      `),r(7,"c-card-header"),e(8,`
        `),r(9,"div",3),e(10,"Please note that movement permits are valid for "),r(11,"strong"),e(12,"only 3 days"),n(),e(13," from the date of approval."),n(),e(14,`
      `),n(),e(15,`
      `),r(16,"c-card-body"),e(17,`

        `),r(18,"form",4),S("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(19,`
          `),r(20,"div",5),e(21,`
            `),r(22,"div",6),e(23,`
              `),r(24,"div",7),e(25,`
                `),r(26,"label",8),e(27,"Issuing Body:"),n(),e(28,`
                `),r(29,"select",9),P("ngModelChange",function(p){return T(t.item.issuing_body_id,p)||(t.item.issuing_body_id=p),p}),S("change",function(p){return t.onIssuingBodyChange(p.target)}),e(30,`
                  `),r(31,"option",10),e(32,"--- Select body ---"),n(),e(33,`
                  `),d(34,Ei,2,4,"option",11),e(35,`
                `),n(),e(36,`
                `),d(37,Ii,4,1,"div",12),e(38,`
              `),n(),e(39,`
            `),n(),e(40,`
            `),r(41,"div",6),e(42,`
              `),r(43,"div",7),e(44,`
                `),r(45,"label",13),e(46,"Movement Permit Type:"),n(),e(47,`
                `),r(48,"select",14),e(49,`
                  `),r(50,"option",10),e(51,"--- Select type ---"),n(),e(52,`
                  `),d(53,Ti,2,3,"option",11),e(54,`
                `),n(),e(55,`
                `),d(56,Mi,4,1,"div",12),e(57,`
              `),n(),e(58,`
            `),n(),e(59,`
            `),d(60,qi,18,6,"div",15),e(61,`
            `),r(62,"div",16),e(63,`
              `),r(64,"div",7),e(65,`
                `),r(66,"label",13),e(67,"Movement Permit Type:"),n(),e(68,`
                `),r(69,"select",17),P("ngModelChange",function(p){return T(t.item.type_id,p)||(t.item.type_id=p),p}),e(70,`
                  `),r(71,"option",10),e(72,"--- Select type ---"),n(),e(73,`
                  `),d(74,Ai,2,3,"option",11),e(75,`
                `),n(),e(76,`
                `),d(77,Bi,4,1,"div",12),e(78,`
              `),n(),e(79,`
            `),n(),e(80,`
            `),r(81,"div",16),e(82,`
              `),r(83,"div",7),e(84,`
                `),r(85,"label",18),e(86,"Mark:"),n(),e(87,`
                `),r(88,"input",19),P("ngModelChange",function(p){return T(t.item.mark,p)||(t.item.mark=p),p}),n(),e(89,`
                `),d(90,Ri,4,1,"div",12),e(91,`
              `),n(),e(92,`
            `),n(),e(93,`
            `),r(94,"div",16),e(95,`
              `),r(96,"div",7),e(97,`
                `),r(98,"label",20),e(99,"Coffee Species:"),n(),e(100,`
                `),r(101,"select",21),P("ngModelChange",function(p){return T(t.item.coffee_species_id,p)||(t.item.coffee_species_id=p),p}),e(102,`
                  `),r(103,"option",10),e(104,"--- Select species ---"),n(),e(105,`
                  `),d(106,Li,2,3,"option",11),e(107,`
                `),n(),e(108,`
                `),d(109,ji,4,1,"div",12),e(110,`
              `),n(),e(111,`
            `),n(),e(112,`
            `),r(113,"div",16),e(114,`
              `),r(115,"div",7),e(116,`
                `),r(117,"label",22),e(118,"Coffee Form:"),n(),e(119,`
                `),r(120,"select",23),P("ngModelChange",function(p){return T(t.item.coffee_form_id,p)||(t.item.coffee_form_id=p),p}),e(121,`
                  `),r(122,"option",10),e(123,"--- Select form ---"),n(),e(124,`
                  `),d(125,Gi,2,3,"option",11),e(126,`
                `),n(),e(127,`
                `),d(128,Vi,4,1,"div",12),e(129,`
              `),n(),e(130,`
            `),n(),e(131,`
            `),r(132,"div",16),e(133,`
              `),r(134,"div",7),e(135,`
                `),r(136,"label",24),e(137,"Number of Bags (60 Kg Bags):"),n(),e(138,`
                `),r(139,"input",25),P("ngModelChange",function(p){return T(t.item.number_of_bags,p)||(t.item.number_of_bags=p),p}),n(),e(140,`
                `),d(141,$i,4,1,"div",12),e(142,`
              `),n(),e(143,`
            `),n(),e(144,`
            `),r(145,"div",16),e(146,`
              `),r(147,"div",7),e(148,`
                `),r(149,"label",26),e(150,"Moving From (Origin):"),n(),e(151,`
                `),r(152,"input",27),P("ngModelChange",function(p){return T(t.item.origin,p)||(t.item.origin=p),p}),n(),e(153,`
                `),d(154,zi,4,1,"div",12),e(155,`
              `),n(),e(156,`
            `),n(),e(157,`
            `),r(158,"div",16),e(159,`
              `),r(160,"div",7),e(161,`
                `),r(162,"label",28),e(163,"To (Destination):"),n(),e(164,`
                `),r(165,"input",29),P("ngModelChange",function(p){return T(t.item.destination,p)||(t.item.destination=p),p}),n(),e(166,`
                `),d(167,Ji,4,1,"div",12),e(168,`
              `),n(),e(169,`
            `),n(),e(170,`
            `),r(171,"div",6),e(172,`
              `),r(173,"div",7),e(174,`
                `),r(175,"label",30),e(176,"Distance (KM):"),n(),e(177,`
                `),r(178,"input",31),P("ngModelChange",function(p){return T(t.item.distance,p)||(t.item.distance=p),p}),n(),e(179,`
                `),d(180,Xi,4,1,"div",12),e(181,`
              `),n(),e(182,`
            `),n(),e(183,`
             `),r(184,"div",6),e(185,`
              `),r(186,"div",7),e(187,`
                `),r(188,"label",32),e(189,"Vehicle/Wagon Registration Number:"),n(),e(190,`
                `),r(191,"input",33),P("ngModelChange",function(p){return T(t.item.vehicle_registration_number,p)||(t.item.vehicle_registration_number=p),p}),n(),e(192,`
                `),d(193,en,4,1,"div",12),e(194,`
              `),n(),e(195,`
            `),n(),e(196,`
            `),r(197,"div",16),e(198,`
              `),r(199,"div",7),e(200,`
                `),r(201,"label",34),e(202,"Driver(s) Name:"),n(),e(203,`
                `),r(204,"input",35),P("ngModelChange",function(p){return T(t.item.driver_name,p)||(t.item.driver_name=p),p}),n(),e(205,`
                `),d(206,nn,4,1,"div",12),e(207,`
              `),n(),e(208,`
            `),n(),e(209,`
            `),r(210,"div",16),e(211,`
              `),r(212,"div",7),e(213,`
                `),r(214,"label",36),e(215,"Driver(s) ID Number:"),n(),e(216,`
                `),r(217,"input",37),P("ngModelChange",function(p){return T(t.item.driver_id_number,p)||(t.item.driver_id_number=p),p}),n(),e(218,`
                `),d(219,on,4,1,"div",12),e(220,`
              `),n(),e(221,`
            `),n(),e(222,`
            `),r(223,"div",16),e(224,`
              `),r(225,"div",7),e(226,`
                `),r(227,"label",38),e(228,"Booking Slip:"),n(),e(229,`
                `),r(230,"input",39),S("change",function(p){return t.onBookingSlipChange(p)}),P("ngModelChange",function(p){return T(t.item.booking_slip,p)||(t.item.booking_slip=p),p}),n(),e(231,`
                `),d(232,an,4,1,"div",12),e(233,`
              `),n(),e(234,`
            `),n(),e(235,`
            `),r(236,"div",16),e(237,`
              `),r(238,"div",7),e(239,`
                `),r(240,"label",40),e(241,"Booking Slip Number:"),n(),e(242,`
                `),f(243,"input",41),e(244,`
                `),d(245,dn,4,1,"div",12),e(246,`
              `),n(),e(247,`
            `),n(),e(248,`
          `),n(),e(249,`
          `),r(250,"div",42),e(251,`
            `),r(252,"button",43),e(253,"Cancel"),n(),e(254,`
            `),r(255,"button",44),e(256,"Submit"),n(),e(257,`
          `),n(),e(258,`
        `),n(),e(259,`

      `),n(),e(260,`
    `),n(),e(261,`
  `),n(),e(262,`
`),n()),i&2){let s,p,y,C,Ce,B,O,R,L,de,se;l("ngIf",t.mProgress()),a(18),l("formGroup",t.itemForm),a(11),I("ngModel",t.item.issuing_body_id),l("ngClass",c(52,F,((s=t.itemForm.get("issuing_body_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("issuing_body_id"))==null?null:s.dirty)||((s=t.itemForm.get("issuing_body_id"))==null?null:s.touched)))),a(5),l("ngForOf",t.mIssuingBodies),a(3),l("ngIf",((p=t.itemForm.get("issuing_body_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("issuing_body_id"))==null?null:p.dirty)||((p=t.itemForm.get("issuing_body_id"))==null?null:p.touched))),a(11),l("ngClass",c(54,F,((y=t.itemForm.get("type_id"))==null?null:y.invalid)&&(((y=t.itemForm.get("type_id"))==null?null:y.dirty)||((y=t.itemForm.get("type_id"))==null?null:y.touched)))),a(5),l("ngForOf",t.mMovementPermitTypes),a(3),l("ngIf",((C=t.itemForm.get("type_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("type_id"))==null?null:C.dirty)||((C=t.itemForm.get("type_id"))==null?null:C.touched))),a(4),l("ngIf",((Ce=t.itemForm.get("issuing_body_id"))==null?null:Ce.value)==2),a(9),I("ngModel",t.item.type_id),l("ngClass",c(56,F,((B=t.itemForm.get("type_id"))==null?null:B.invalid)&&(((B=t.itemForm.get("type_id"))==null?null:B.dirty)||((B=t.itemForm.get("type_id"))==null?null:B.touched)))),a(5),l("ngForOf",t.mMovementPermitTypes),a(3),l("ngIf",((O=t.itemForm.get("type_id"))==null?null:O.invalid)&&(((O=t.itemForm.get("type_id"))==null?null:O.dirty)||((O=t.itemForm.get("type_id"))==null?null:O.touched))),a(11),I("ngModel",t.item.mark),l("ngClass",c(58,F,t.itemForm.get("mark").invalid&&(t.itemForm.get("mark").dirty||t.itemForm.get("mark").touched))),a(2),l("ngIf",t.itemForm.get("mark").invalid&&(t.itemForm.get("mark").dirty||t.itemForm.get("mark").touched)),a(11),I("ngModel",t.item.coffee_species_id),l("ngClass",c(60,F,((R=t.itemForm.get("coffee_species_id"))==null?null:R.invalid)&&(((R=t.itemForm.get("coffee_species_id"))==null?null:R.dirty)||((R=t.itemForm.get("coffee_species_id"))==null?null:R.touched)))),a(5),l("ngForOf",t.mCoffeeSpecies),a(3),l("ngIf",((L=t.itemForm.get("coffee_species_id"))==null?null:L.invalid)&&(((L=t.itemForm.get("coffee_species_id"))==null?null:L.dirty)||((L=t.itemForm.get("coffee_species_id"))==null?null:L.touched))),a(11),I("ngModel",t.item.coffee_form_id),l("ngClass",c(62,F,((de=t.itemForm.get("coffee_form_id"))==null?null:de.invalid)&&(((de=t.itemForm.get("coffee_form_id"))==null?null:de.dirty)||((de=t.itemForm.get("coffee_form_id"))==null?null:de.touched)))),a(5),l("ngForOf",t.mCoffeeForms),a(3),l("ngIf",((se=t.itemForm.get("coffee_form_id"))==null?null:se.invalid)&&(((se=t.itemForm.get("coffee_form_id"))==null?null:se.dirty)||((se=t.itemForm.get("coffee_form_id"))==null?null:se.touched))),a(11),I("ngModel",t.item.number_of_bags),l("ngClass",c(64,F,t.itemForm.get("number_of_bags").invalid&&(t.itemForm.get("number_of_bags").dirty||t.itemForm.get("number_of_bags").touched))),a(2),l("ngIf",t.itemForm.get("number_of_bags").invalid&&(t.itemForm.get("number_of_bags").dirty||t.itemForm.get("number_of_bags").touched)),a(11),I("ngModel",t.item.origin),l("ngClass",c(66,F,t.itemForm.get("origin").invalid&&(t.itemForm.get("origin").dirty||t.itemForm.get("origin").touched))),a(2),l("ngIf",t.itemForm.get("origin").invalid&&(t.itemForm.get("origin").dirty||t.itemForm.get("origin").touched)),a(11),I("ngModel",t.item.destination),l("ngClass",c(68,F,t.itemForm.get("destination").invalid&&(t.itemForm.get("destination").dirty||t.itemForm.get("destination").touched))),a(2),l("ngIf",t.itemForm.get("destination").invalid&&(t.itemForm.get("destination").dirty||t.itemForm.get("destination").touched)),a(11),I("ngModel",t.item.distance),l("ngClass",c(70,F,t.itemForm.get("distance").invalid&&(t.itemForm.get("distance").dirty||t.itemForm.get("distance").touched))),a(2),l("ngIf",t.itemForm.get("distance").invalid&&(t.itemForm.get("distance").dirty||t.itemForm.get("distance").touched)),a(11),I("ngModel",t.item.vehicle_registration_number),l("ngClass",c(72,F,t.itemForm.get("vehicle_registration_number").invalid&&(t.itemForm.get("vehicle_registration_number").dirty||t.itemForm.get("vehicle_registration_number").touched))),a(2),l("ngIf",t.itemForm.get("vehicle_registration_number").invalid&&(t.itemForm.get("vehicle_registration_number").dirty||t.itemForm.get("vehicle_registration_number").touched)),a(11),I("ngModel",t.item.driver_name),l("ngClass",c(74,F,t.itemForm.get("driver_name").invalid&&(t.itemForm.get("driver_name").dirty||t.itemForm.get("driver_name").touched))),a(2),l("ngIf",t.itemForm.get("driver_name").invalid&&(t.itemForm.get("driver_name").dirty||t.itemForm.get("driver_name").touched)),a(11),I("ngModel",t.item.driver_id_number),l("ngClass",c(76,F,t.itemForm.get("driver_id_number").invalid&&(t.itemForm.get("driver_id_number").dirty||t.itemForm.get("driver_id_number").touched))),a(2),l("ngIf",t.itemForm.get("driver_id_number").invalid&&(t.itemForm.get("driver_id_number").dirty||t.itemForm.get("driver_id_number").touched)),a(11),I("ngModel",t.item.booking_slip),l("ngClass",c(78,F,t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip").invalid&&(t.itemForm.get("booking_slip").dirty||t.itemForm.get("booking_slip").touched)),a(11),l("ngClass",c(80,F,t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))),a(2),l("ngIf",t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched)),a(10),l("disabled",t.itemForm.invalid)}},dependencies:[j,G,N,q,D,V,U,ve,$,K,Q,ne,re,z,we,ie,Y,J,Z,X],encapsulation:2})}};var sn=()=>[1],pn=o=>["/movement-permits/process",o],un=(o,m,i,t,s,p,y)=>({"bg-secondary":o,"bg-warning":m,"bg-dark":i,"bg-info":t,"bg-success":s,"bg-primary":p,"bg-danger":y});function cn(o,m){o&1&&f(0,"app-progress")}function _n(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.application_number)}}function vn(o,m){if(o&1&&(r(0,"div",24),e(1,`
                  `),r(2,"span",25),e(3),n(),e(4,`
                `),n()),o&2){let i=u();a(2),l("ngClass",Te(2,un,i.item.status_id==1,i.item.status_id==2,i.item.status_id==3,i.item.status_id==4,i.item.status_id==5,i.item.status_id==6,i.item.status_id==7)),a(),_(i.item==null||i.item.status==null?null:i.item.status.name)}}function gn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.type==null?null:i.item.type.name)}}function fn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.county==null?null:i.item.county.name)}}function xn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.mark)}}function yn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.coffee_species==null?null:i.item.coffee_species.name)}}function bn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.coffee_form==null?null:i.item.coffee_form.name)}}function Sn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.number_of_bags)}}function Cn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.origin)}}function hn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.destination)}}function En(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.distance)}}function Fn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.vehicle_registration_number)}}function In(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.driver_name)}}function Tn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u();a(),_(i.item.driver_id_number)}}function Pn(o,m){if(o&1&&(r(0,"div",28),e(1,`
                  `),r(2,"a",29),e(3,"File"),n(),e(4,`
                `),n()),o&2){let i=u(2);a(2),l("href",b(i.item.booking_slip_url),Je)}}function Mn(o,m){if(o&1&&(r(0,"div",4),e(1,`
              `),r(2,"div",5),e(3,`
                `),r(4,"label",26),e(5,"Booking Slip:"),n(),e(6,`
                `),d(7,Pn,5,2,"div",27),e(8,`
              `),n(),e(9,`
            `),n()),o&2){let i=u();a(7),l("ngIf",i.item.booking_slip)}}function kn(o,m){if(o&1&&(r(0,"div",24),e(1),n()),o&2){let i=u(2);a(),_(i.item.booking_slip_number)}}function wn(o,m){if(o&1&&(r(0,"div",4),e(1,`
              `),r(2,"div",5),e(3,`
                `),r(4,"label",26),e(5,"Booking Slip Number:"),n(),e(6,`
                `),d(7,kn,2,1,"div",7),e(8,`
              `),n(),e(9,`
            `),n()),o&2){let i=u();a(7),l("ngIf",i.item.booking_slip_number)}}function Nn(o,m){if(o&1&&(r(0,"div",24),e(1,`
                  `),r(2,"span",25),e(3),n(),e(4,`
                `),n()),o&2){let i=u(2);a(2),l("ngClass",(i.item.payment==null?null:i.item.payment.status_id)===1?"bg-danger":"bg-success"),a(),_(i.item.payment==null?null:i.item.payment.status.name)}}function qn(o,m){if(o&1&&(r(0,"div",4),e(1,`
              `),r(2,"div",5),e(3,`
                `),r(4,"label",30),e(5,"Payment:"),n(),e(6,`
                `),d(7,Nn,5,2,"div",7),e(8,`
              `),n(),e(9,`
            `),n()),o&2){let i=u();a(7),l("ngIf",i.item.payment)}}var Be=class o{constructor(m,i,t,s){this.mMovementPermitService=m;this.mToastrService=i;this.mAppContextService=t;this.route=s;this.mProgress=x(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.mProgress.set(!1))},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||o)(g(E),g(A),g(h),g(H))}}static{this.\u0275cmp=k({type:o,selectors:[["app-show"]],standalone:!1,decls:187,vars:22,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","application_number"],["class","text-muted",4,"ngIf"],["for","type_id"],["for","mark",1,"col-form-label","required1"],["for","coffee_species_id"],["for","coffee_form_id"],[1,"col-md-12"],["for","number_of_bags"],["for","origin"],["for","destination"],["for","distance"],["for","vehicle_registration_number"],["for","driver_name"],["for","driver_id_number"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits",1,"btn","btn-light"],[1,"btn","btn-warning",3,"routerLink"],[1,"text-muted"],[1,"badge","rounded-pill",3,"ngClass"],["for","booking_slip"],["class","text-muted1",4,"ngIf"],[1,"text-muted1"],["target","_blank",1,"btn","btn-link","btn-sm",3,"href"],["for","payment"]],template:function(i,t){i&1&&(d(0,cn,1,0,"app-progress",0),r(1,"c-row"),e(2,`
  `),r(3,"c-col",1),e(4,`
    `),r(5,"c-card",2),e(6,`
      `),r(7,"c-card-body"),e(8,`

        `),r(9,"div"),e(10,`
          `),r(11,"div",3),e(12,`
            `),r(13,"div",4),e(14,`
              `),r(15,"div",5),e(16,`
                `),r(17,"label",6),e(18,"Application Number:"),n(),e(19,`
                `),d(20,_n,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),r(24,"div",4),e(25,`
              `),r(26,"div",5),e(27,`
                `),r(28,"label",6),e(29,"Status:"),n(),e(30,`
                `),d(31,vn,5,10,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),r(35,"div",4),e(36,`
              `),r(37,"div",5),e(38,`
                `),r(39,"label",8),e(40,"Movement Permit Type:"),n(),e(41,`
                `),d(42,gn,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),r(46,"div",4),e(47,`
              `),r(48,"div",5),e(49,`
                `),r(50,"label",8),e(51,"County:"),n(),e(52,`
                `),d(53,fn,2,1,"div",7),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),r(57,"div",4),e(58,`
              `),r(59,"div",5),e(60,`
                `),r(61,"label",9),e(62,"Mark:"),n(),e(63,`
                `),d(64,xn,2,1,"div",7),e(65,`
              `),n(),e(66,`
            `),n(),e(67,`
            `),r(68,"div",4),e(69,`
              `),r(70,"div",5),e(71,`
                `),r(72,"label",10),e(73,"Coffee Species:"),n(),e(74,`
                `),d(75,yn,2,1,"div",7),e(76,`
              `),n(),e(77,`
            `),n(),e(78,`
            `),r(79,"div",4),e(80,`
              `),r(81,"div",5),e(82,`
                `),r(83,"label",11),e(84,"Coffee Form:"),n(),e(85,`
                `),d(86,bn,2,1,"div",7),e(87,`
              `),n(),e(88,`
            `),n(),e(89,`
            `),r(90,"div",12),e(91,`
              `),r(92,"div",5),e(93,`
                `),r(94,"label",13),e(95,"Number of Bags (60 Kg Bags):"),n(),e(96,`
                `),d(97,Sn,2,1,"div",7),e(98,`
              `),n(),e(99,`
            `),n(),e(100,`
            `),r(101,"div",4),e(102,`
              `),r(103,"div",5),e(104,`
                `),r(105,"label",14),e(106,"Moving From (Origin):"),n(),e(107,`
                `),d(108,Cn,2,1,"div",7),e(109,`
              `),n(),e(110,`
            `),n(),e(111,`
            `),r(112,"div",4),e(113,`
              `),r(114,"div",5),e(115,`
                `),r(116,"label",15),e(117,"To (Destination):"),n(),e(118,`
                `),d(119,hn,2,1,"div",7),e(120,`
              `),n(),e(121,`
            `),n(),e(122,`
            `),r(123,"div",12),e(124,`
              `),r(125,"div",5),e(126,`
                `),r(127,"label",16),e(128,"Distance (KM):"),n(),e(129,`
                `),d(130,En,2,1,"div",7),e(131,`
              `),n(),e(132,`
            `),n(),e(133,`
             `),r(134,"div",12),e(135,`
              `),r(136,"div",5),e(137,`
                `),r(138,"label",17),e(139,"Vehicle/Wagon Registration Number:"),n(),e(140,`
                `),d(141,Fn,2,1,"div",7),e(142,`
              `),n(),e(143,`
            `),n(),e(144,`
            `),r(145,"div",4),e(146,`
              `),r(147,"div",5),e(148,`
                `),r(149,"label",18),e(150,"Driver(s) Name:"),n(),e(151,`
                `),d(152,In,2,1,"div",7),e(153,`
              `),n(),e(154,`
            `),n(),e(155,`
            `),r(156,"div",4),e(157,`
              `),r(158,"div",5),e(159,`
                `),r(160,"label",19),e(161,"Driver(s) ID Number:"),n(),e(162,`
                `),d(163,Tn,2,1,"div",7),e(164,`
              `),n(),e(165,`
            `),n(),e(166,`
            `),d(167,Mn,10,1,"div",20),e(168,`
            `),d(169,wn,10,1,"div",20),e(170,`
            `),d(171,qn,10,1,"div",20),e(172,`
          `),n(),e(173,`
          `),r(174,"div",21),e(175,`
            `),r(176,"button",22),e(177,"Cancel"),n(),e(178,`
            `),r(179,"button",23),e(180,"Process"),n(),e(181,`
          `),n(),e(182,`
        `),n(),e(183,`

      `),n(),e(184,`
    `),n(),e(185,`
  `),n(),e(186,`
`),n()),i&2&&(l("ngIf",t.mProgress()),a(20),l("ngIf",t.item.application_number),a(11),l("ngIf",t.item.application_number),a(11),l("ngIf",t.item.type_id),a(11),l("ngIf",t.item.county),a(11),l("ngIf",t.item.mark),a(11),l("ngIf",t.item.coffee_species),a(11),l("ngIf",t.item.coffee_form),a(11),l("ngIf",t.item.number_of_bags),a(11),l("ngIf",t.item.origin),a(11),l("ngIf",t.item.destination),a(11),l("ngIf",t.item.distance),a(11),l("ngIf",t.item.vehicle_registration_number),a(11),l("ngIf",t.item.driver_name),a(11),l("ngIf",t.item.driver_id_number),a(4),l("ngIf",t.item.booking_slip),a(2),l("ngIf",t.item.booking_slip),a(2),l("ngIf",t.item.issuing_body_id!=1),a(8),l("routerLink",t.mAppContextService.hasTypes(w(19,sn))?c(20,pn,t.item.id):null))},dependencies:[j,N,q,D,V,U,$,K],encapsulation:2})}};var yt=o=>({"is-invalid":o});function An(o,m){o&1&&f(0,"app-progress")}function Dn(o,m){if(o&1&&(r(0,"option",15),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.alias)}}function Bn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function On(o,m){if(o&1&&(r(0,"div",16),d(1,Bn,2,0,"div",0),n()),o&2){let i,t=u();a(),l("ngIf",(i=t.itemForm.get("status_id"))==null||i.errors==null?null:i.errors.required)}}function Rn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Ln(o,m){if(o&1&&(r(0,"div",16),d(1,Rn,2,0,"div",0),n()),o&2){let i,t=u();a(),l("ngIf",(i=t.itemForm.get("remarks").errors)==null?null:i.required)}}var Oe=class o{constructor(m,i,t,s,p,y){this.mToastrService=m;this.mMovementPermitService=i;this.mAppContextService=t;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.mEditor=ke;this.itemForm=this.fb.group({status_id:["",v.required],remarks:["",v.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress=x(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.getNextPreviousStatus(),this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}onSubmit(m){let i=Ee(he({},m),{id:this.id});this.mProgress=x(!0),this.mMovementPermitService.reviewApplicationItem(i).subscribe({next:t=>{t.status==="success"&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/movement-permits"),this.mProgress=x(!1))},error:t=>{t.error.message&&this.mToastrService.error(t.error.message),this.mProgress=x(!1)}})}getNextPreviousStatus(){this.mProgress=x(!0),this.mMovementPermitService.nextPreviousStatusItem(this.item.status_id).subscribe({next:m=>{m&&(this.mNextPreviousStatuses=m,this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}static{this.\u0275fac=function(i){return new(i||o)(g(A),g(E),g(h),g(te),g(oe),g(H))}}static{this.\u0275cmp=k({type:o,selectors:[["app-review"]],standalone:!1,decls:24,vars:12,consts:[[4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button","cButton","","color","light",1,"me-2"],["type","submit","cButton","","color","warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(d(0,An,1,0,"app-progress",0),r(1,"div")(2,"form",1),S("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),r(3,"div",2)(4,"div",3)(5,"div",4)(6,"label",5),e(7,"Status:"),n(),r(8,"select",6)(9,"option",7),e(10,"--- Select status ---"),n(),d(11,Dn,2,3,"option",8),n(),d(12,On,2,1,"div",9),n()(),r(13,"div",3)(14,"div",4)(15,"label",10),e(16,"Remarks:"),n(),f(17,"textarea",11),d(18,Ln,2,1,"div",9),n()()(),r(19,"div",12)(20,"button",13),e(21,"Cancel"),n(),r(22,"button",14),e(23,"Submit"),n()()()()),i&2){let s,p;l("ngIf",t.mProgress()),a(2),l("formGroup",t.itemForm),a(6),l("ngClass",c(8,yt,((s=t.itemForm.get("status_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("status_id"))==null?null:s.dirty)||((s=t.itemForm.get("status_id"))==null?null:s.touched)))),a(3),l("ngForOf",t.mNextPreviousStatuses),a(),l("ngIf",((p=t.itemForm.get("status_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("status_id"))==null?null:p.dirty)||((p=t.itemForm.get("status_id"))==null?null:p.touched))),a(5),l("ngClass",c(10,yt,t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched))),a(),l("ngIf",t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched)),a(4),l("disabled",t.itemForm.invalid)}},dependencies:[j,G,N,q,D,Me,Q,ne,re,z,ie,Y,J,Z,X],encapsulation:2})}};var Re=o=>({"is-invalid":o});function jn(o,m){o&1&&f(0,"app-progress")}function Gn(o,m){if(o&1&&(r(0,"option",16),e(1),n()),o&2){let i=m.$implicit;l("value",b(i.id)),a(),_(i.alias)}}function Hn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Vn(o,m){if(o&1&&(r(0,"div",17),d(1,Hn,2,0,"div",0),n()),o&2){let i,t=u();a(),l("ngIf",(i=t.itemForm.get("status_id"))==null||i.errors==null?null:i.errors.required)}}function Un(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function $n(o,m){if(o&1&&(r(0,"div",17),d(1,Un,2,0,"div",0),n()),o&2){let i,t=u();a(),l("ngIf",(i=t.itemForm.get("remarks").errors)==null?null:i.required)}}function Kn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function zn(o,m){if(o&1&&(r(0,"div",17),d(1,Kn,2,0,"div",0),n()),o&2){let i,t=u(2);a(),l("ngIf",(i=t.itemForm.get("date_of_issue"))==null||i.errors==null?null:i.errors.required)}}function Yn(o,m){if(o&1&&(r(0,"div",18)(1,"div",4)(2,"label",19),e(3,"Date of Issue:"),n(),f(4,"input",20),d(5,zn,2,1,"div",9),n()()),o&2){let i,t,s=u();a(4),l("ngClass",c(2,Re,((i=s.itemForm.get("date_of_issue"))==null?null:i.invalid)&&(((i=s.itemForm.get("date_of_issue"))==null?null:i.dirty)||((i=s.itemForm.get("date_of_issue"))==null?null:i.touched)))),a(),l("ngIf",((t=s.itemForm.get("date_of_issue"))==null?null:t.invalid)&&(((t=s.itemForm.get("date_of_issue"))==null?null:t.dirty)||((t=s.itemForm.get("date_of_issue"))==null?null:t.touched)))}}function Jn(o,m){o&1&&(r(0,"div"),e(1,"This field is required."),n())}function Qn(o,m){if(o&1&&(r(0,"div",17),d(1,Jn,2,0,"div",0),n()),o&2){let i,t=u(2);a(),l("ngIf",(i=t.itemForm.get("effective_date"))==null||i.errors==null?null:i.errors.required)}}function Xn(o,m){if(o&1&&(r(0,"div",18)(1,"div",4)(2,"label",21),e(3,"Effective Date:"),n(),f(4,"input",22),d(5,Qn,2,1,"div",9),n()()),o&2){let i,t,s=u();a(4),l("ngClass",c(2,Re,((i=s.itemForm.get("effective_date"))==null?null:i.invalid)&&(((i=s.itemForm.get("effective_date"))==null?null:i.dirty)||((i=s.itemForm.get("effective_date"))==null?null:i.touched)))),a(),l("ngIf",((t=s.itemForm.get("effective_date"))==null?null:t.invalid)&&(((t=s.itemForm.get("effective_date"))==null?null:t.dirty)||((t=s.itemForm.get("effective_date"))==null?null:t.touched)))}}var Le=class o{constructor(m,i,t,s,p,y){this.mToastrService=m;this.mMovementPermitService=i;this.mAppContextService=t;this.router=s;this.fb=p;this.route=y;this.mProgress=x(!1);this.item={};this.mEditor=ke;this.itemForm=this.fb.group({status_id:["",v.required],date_of_issue:["",v.nullValidator],effective_date:["",v.nullValidator],remarks:["",v.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress=x(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.getNextPreviousStatus(),this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}onSubmit(m){let i=Ee(he({},m),{id:this.id});this.mProgress=x(!0),this.mMovementPermitService.approvalApplicationItem(i).subscribe({next:t=>{t.status==="success"&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/movement-permits"),this.mProgress=x(!1))},error:t=>{t.error.message&&this.mToastrService.error(t.error.message),this.mProgress=x(!1)}})}getNextPreviousStatus(){this.mProgress=x(!0),this.mMovementPermitService.nextPreviousStatusItem(this.item.status_id).subscribe({next:m=>{m&&(this.mNextPreviousStatuses=m,this.mProgress=x(!1))},error:m=>{m.error.message&&this.mToastrService.error(m.error.message),this.mProgress=x(!1)}})}static{this.\u0275fac=function(i){return new(i||o)(g(A),g(E),g(h),g(te),g(oe),g(H))}}static{this.\u0275cmp=k({type:o,selectors:[["app-approve"]],standalone:!1,decls:26,vars:14,consts:[[4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngClass"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/movement-permits","type","button","cButton","","color","light",1,"me-2"],["type","submit","cButton","","color","warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-6"],["for","date_of_issue",1,"col-form-label","required"],["formControlName","date_of_issue","type","date",1,"form-control",3,"ngClass"],["for","effective_date",1,"col-form-label","required"],["formControlName","effective_date","type","date",1,"form-control",3,"ngClass"]],template:function(i,t){if(i&1&&(d(0,jn,1,0,"app-progress",0),r(1,"div")(2,"form",1),S("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),r(3,"div",2)(4,"div",3)(5,"div",4)(6,"label",5),e(7,"Status:"),n(),r(8,"select",6)(9,"option",7),e(10,"--- Select status ---"),n(),d(11,Gn,2,3,"option",8),n(),d(12,Vn,2,1,"div",9),n()(),r(13,"div",3)(14,"div",4)(15,"label",10),e(16,"Remarks:"),n(),f(17,"textarea",11),d(18,$n,2,1,"div",9),n()(),d(19,Yn,6,4,"div",12)(20,Xn,6,4,"div",12),n(),r(21,"div",13)(22,"button",14),e(23,"Cancel"),n(),r(24,"button",15),e(25,"Submit"),n()()()()),i&2){let s,p,y,C;l("ngIf",t.mProgress()),a(2),l("formGroup",t.itemForm),a(6),l("ngClass",c(10,Re,((s=t.itemForm.get("status_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("status_id"))==null?null:s.dirty)||((s=t.itemForm.get("status_id"))==null?null:s.touched)))),a(3),l("ngForOf",t.mNextPreviousStatuses),a(),l("ngIf",((p=t.itemForm.get("status_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("status_id"))==null?null:p.dirty)||((p=t.itemForm.get("status_id"))==null?null:p.touched))),a(5),l("ngClass",c(12,Re,t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched))),a(),l("ngIf",t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched)),a(),l("ngIf",((y=t.itemForm.get("status_id"))==null?null:y.value)==5),a(),l("ngIf",((C=t.itemForm.get("status_id"))==null?null:C.value)==5),a(4),l("disabled",t.itemForm.invalid)}},dependencies:[j,G,N,q,D,Me,Q,ne,re,z,ie,Y,J,Z,X],encapsulation:2})}};var Ke=()=>[1],er=()=>[2,4],tr=()=>[5,7],ir=()=>[12];function nr(o,m){o&1&&f(0,"app-progress")}function rr(o,m){if(o&1&&(r(0,"div",12),e(1,`
                `),r(2,"a",13),e(3),n(),e(4,`
              `),n()),o&2){let i=u();a(2),l("routerLink",me("/movement-permits/show/",i.item.id)),a(),_(i.item.application_number)}}function or(o,m){if(o&1&&(r(0,"div",12),e(1),n()),o&2){let i=u();a(),_(i.item.user==null?null:i.item.user.name)}}function mr(o,m){o&1&&(r(0,"div"),e(1,`
                    `),f(2,"app-review"),e(3,`
                  `),n())}function ar(o,m){o&1&&(r(0,"div"),e(1,`
                    `),f(2,"app-approve"),e(3,`
                  `),n())}function lr(o,m){if(o&1&&(r(0,"section"),e(1,`
                  `),e(2,`
                  `),d(3,mr,4,0,"div",0),e(4,`
                  `),e(5,`
                  `),d(6,ar,4,0,"div",0),e(7,`
                `),n()),o&2){let i=u();a(3),l("ngIf",i.item.status_id===3&&(i.mAppContextService.hasRoles(w(2,Ke))||i.mAppContextService.hasRoles(w(3,er)))),a(3),l("ngIf",i.item.status_id===4&&i.mAppContextService.hasRoles(w(4,Ke))||i.mAppContextService.hasRoles(w(5,tr)))}}function dr(o,m){o&1&&(r(0,"div"),e(1,`
                    `),f(2,"app-approve"),e(3,`
                  `),n())}function sr(o,m){if(o&1&&(r(0,"section"),e(1,`
                  `),d(2,dr,4,0,"div",0),e(3,`
                `),n()),o&2){let i=u();a(2),l("ngIf",(i.item.status_id===3||i.item.status_id===4)&&(i.mAppContextService.hasRoles(w(1,Ke))||i.mAppContextService.hasRoles(w(2,ir))))}}var We=class o{constructor(m,i,t,s){this.mMovementPermitService=m;this.mToastrService=i;this.mAppContextService=t;this.route=s;this.mProgress=x(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mMovementPermitService.getOneItem(this.id).subscribe({next:m=>{m&&(this.item=m,this.mProgress.set(!1))},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||o)(g(E),g(A),g(h),g(H))}}static{this.\u0275cmp=k({type:o,selectors:[["app-process"]],standalone:!1,decls:56,vars:5,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","name"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-2","mb-3"],[1,"float-none","w-auto"],[1,"fw-bold","text-muted"],[1,"text-muted"],[1,"text-sm",3,"routerLink"]],template:function(i,t){i&1&&(d(0,nr,1,0,"app-progress",0),r(1,"c-row"),e(2,`
  `),r(3,"c-col",1),e(4,`
    `),r(5,"c-card",2),e(6,`
      `),r(7,"c-card-body"),e(8,`

        `),r(9,"div",3),e(10,`
          `),r(11,"div",4),e(12,`
            `),r(13,"div",5),e(14,`
              `),r(15,"label",6),e(16,"Number:"),n(),e(17,`
              `),d(18,rr,5,3,"div",7),e(19,`
            `),n(),e(20,`
          `),n(),e(21,`
          `),r(22,"div",4),e(23,`
            `),r(24,"div",5),e(25,`
              `),r(26,"label",6),e(27,"Applicant:"),n(),e(28,`
              `),d(29,or,2,1,"div",7),e(30,`
            `),n(),e(31,`
          `),n(),e(32,`
          `),r(33,"div",8),e(34,`
            `),r(35,"div",5),e(36,`

              `),r(37,"fieldset",9),e(38,`
                `),r(39,"legend",10)(40,"h6",11),e(41,"Process"),n()(),e(42,`
                `),e(43,`
                `),d(44,lr,8,6,"section",0),e(45,`
                `),e(46,`
                `),d(47,sr,4,3,"section",0),e(48,`
              `),n(),e(49,`

            `),n(),e(50,`
          `),n(),e(51,`
        `),n(),e(52,`

      `),n(),e(53,`
    `),n(),e(54,`
  `),n(),e(55,`
`),n()),i&2&&(l("ngIf",t.mProgress()),a(18),l("ngIf",t.item.application_number),a(11),l("ngIf",t.item.user),a(15),l("ngIf",t.item.issuing_body_id==1),a(3),l("ngIf",t.item.issuing_body_id==2))},dependencies:[N,q,D,V,U,$,K,Oe,Le],encapsulation:2})}};var pr=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:Ne,data:{title:"Movement Permits"}},{path:"create",component:Ae,data:{title:"Movement Permits / Create"}},{path:"edit/:id",component:De,data:{title:"Movement Permits / Edit"}},{path:"show/:id",component:Be,data:{title:"Movement Permits / Show"}},{path:"process/:id",component:We,data:{title:"Movement Permits / Process"}}],je=class o{static{this.\u0275fac=function(i){return new(i||o)}}static{this.\u0275mod=Ie({type:o})}static{this.\u0275inj=Fe({imports:[Pe,Ue.forChild(pr),Ue]})}};var bt=class o{static{this.\u0275fac=function(i){return new(i||o)}}static{this.\u0275mod=Ie({type:o})}static{this.\u0275inj=Fe({imports:[Pe,je,_t,mt,at,lt,dt,st,ct,ft,ot]})}};export{bt as PermitModule};
