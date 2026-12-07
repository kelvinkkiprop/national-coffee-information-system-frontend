import{a as Ae}from"./chunk-D5MIKHAE.js";import{b as be,c as g,d as Se,e as Ce,f as ye,g as _e,h as Fe,j as Ie,k as we,o as Ee,p as Te}from"./chunk-BM53EE3Q.js";import{a as ve}from"./chunk-JOK5E7DV.js";import{a as d,c as b,e as E}from"./chunk-YB65XEJN.js";import{$ as me,Ca as fe,Da as xe,Ea as ge,G as H,Ja as he,M as ie,R as ne,X as ae,Y as oe,_ as se,c as K,d as Q,e as X,g as Z,ia as le,j as w,ka as pe,la as ce,na as de,o as ee,ta as ue,x as te,y as re}from"./chunk-CXDIAI54.js";import{Cb as l,Cc as z,Db as i,Dc as Y,Eb as n,Fb as f,Gc as J,Na as V,Ob as j,S as R,Sa as s,Sb as I,T as y,Ub as x,W as N,aa as A,ab as p,ba as D,cc as G,fb as u,gb as F,hc as e,ic as v,jc as L,lb as c,ma as _,sc as B,vc as q,wc as U,xc as W}from"./chunk-OA5LGREU.js";import{e as Ne}from"./chunk-2WH2EVR6.js";var S=class a{constructor(r,t){this.mAppContextService=r;this.http=t}allItems(){let r=`${d.base_url}/farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}createItem(r){let t=`${d.base_url}/farmers`;return this.http.post(t,r,this.mAppContextService.getHttpOptions())}getOneItem(r){let t=`${d.base_url}/farmers/${r}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}updateItem(r){let t=`${d.base_url}/farmers/${r.id}`;return this.http.put(t,r,this.mAppContextService.getHttpOptions())}deleteItem(r){let t=`${d.base_url}/farmers/${r.id}`;return this.http.delete(t,this.mAppContextService.getHttpOptions())}paginateItems(r){return this.http.get(r,this.mAppContextService.getHttpOptions())}searchItems(r){let t=`${d.base_url}/search-farmers`;return this.http.post(t,r,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let r=`${d.base_url}/unpaginated-items-farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}importRegisteredFarmersItems(r){let t=`${d.base_url}/import-farmer-items-farmers`;return this.http.post(t,r)}syncFarmerItems(){let r=`${d.base_url}/sync-farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}static{this.\u0275fac=function(t){return new(t||a)(N(b),N(ee))}}static{this.\u0275prov=R({token:a,factory:a.\u0275fac,providedIn:"root"})}};var T=class a{constructor(r,t,o,m,h){this.mFarmerService=r;this.mToastrService=t;this.mAppContextService=o;this.router=m;this.fb=h;this.mProgress=_(!1);this.itemForm=this.fb.group({email:["",g.required],name:["",g.required],role_id:["",g.required],password:["",g.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(r){this.mProgress.set(!0),this.mFarmerService.createItem(r).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/farmers"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mFarmerService.unpaginatedItems().subscribe({next:r=>{r&&(this.mFactories=r.data.factories,this.mGrowers=r.data.growers,this.mProgress.set(!1))},error:r=>{this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(p(S),p(E),p(b),p(te),p(Ee))}}static{this.\u0275cmp=u({type:a,selectors:[["app-create"]],standalone:!1,decls:2,vars:0,template:function(t,o){t&1&&(i(0,"p"),e(1,"create works!"),n())},encapsulation:2})}};var P=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=u({type:a,selectors:[["app-edit"]],standalone:!1,decls:2,vars:0,template:function(t,o){t&1&&(i(0,"p"),e(1,"edit works!"),n())},encapsulation:2})}};var Me=Ne(Ae());var He=a=>({"is-invalid":a}),$e=()=>[1],Re=(a,r)=>({active:a,disabled:r});function Ve(a,r){a&1&&f(0,"app-progress")}function Ge(a,r){a&1&&(i(0,"div"),e(1,"This field is required."),n())}function Le(a,r){if(a&1&&(i(0,"div",16),e(1,`
                  `),c(2,Ge,2,0,"div",1),e(3,`
                `),n()),a&2){let t=x();s(2),l("ngIf",t.search_term.errors==null?null:t.search_term.errors.required)}}function qe(a,r){if(a&1){let t=j();i(0,"button",28),I("click",function(){A(t);let m=x().$implicit,h=x(2);return D(h.onDelete(m))}),f(1,"i",29),n()}}function Ue(a,r){if(a&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),n(),e(4,`
                `),i(5,"td"),e(6),n(),e(7,`
                `),i(8,"td"),e(9),n(),e(10,`
                `),i(11,"td"),e(12),n(),e(13,`
                `),i(14,"td"),e(15),n(),e(16,`
                `),i(17,"td"),e(18),z(19,"date"),n(),e(20,`
                `),i(21,"td"),e(22,`
                  `),i(23,"div",22),e(24,`
                    `),i(25,"button",23),f(26,"i",24),n(),e(27,`
                    `),i(28,"button",25),e(29," "),f(30,"i",26),n(),e(31,`
                    `),c(32,qe,2,0,"button",27),e(33,`
                  `),n(),e(34,`
                `),n(),e(35,`
              `),n()),a&2){let t=r.$implicit,o=r.index,m=x(2);s(3),L("",m.mPageFrom+o,"."),s(3),v(t.name),s(3),v(t.id_number),s(3),v(t.phone_number),s(3),v(t.grower_code),s(3),v(Y(19,11,t.created_at)),s(7),l("routerLink",B("/farmers/show/",t.id)),s(3),l("routerLink",B("/farmers/edit/",t.id)),s(4),l("ngIf",m.mAppContextService.hasRoles(q(13,$e)))}}function We(a,r){if(a&1&&(i(0,"div",17),e(1,`
          `),i(2,"table",18),e(3,`
            `),i(4,"thead",19),e(5,`
              `),i(6,"tr"),e(7,`
                `),i(8,"th",20),e(9,"#"),n(),e(10,`
                `),i(11,"th",20),e(12,"Name"),n(),e(13,`
                `),i(14,"th",20),e(15,"ID Number"),n(),e(16,`
                `),i(17,"th",20),e(18,"Phone"),n(),e(19,`
                `),i(20,"th",20),e(21,"Grower Code"),n(),e(22,`
                `),i(23,"th",20),e(24,"Created"),n(),e(25,`
                `),i(26,"th",20),e(27,"Action"),n(),e(28,`
              `),n(),e(29,`
            `),n(),e(30,`
            `),i(31,"tbody"),e(32,`
              `),c(33,Ue,36,14,"tr",21),e(34,`
            `),n(),e(35,`
          `),n(),e(36,`
        `),n()),a&2){let t=x();s(33),l("ngForOf",t.mFarmers)}}function ze(a,r){if(a&1){let t=j();i(0,"li",32),e(1,`
              `),i(2,"a",33),I("click",function(){let m=A(t).$implicit,h=x(2);return D(h.onChangePage(m.url))}),n(),e(3,`
            `),n()}if(a&2){let t=r.$implicit;l("ngClass",W(2,Re,t.active,!t.url)),s(2),l("innerHTML",t.label,V)}}function Ye(a,r){if(a&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",30),e(3,`
            `),c(4,ze,4,5,"li",31),e(5,`
          `),n(),e(6,`
        `),n()),a&2){let t=x();s(4),l("ngForOf",t.links)}}function Je(a,r){a&1&&(e(0,`
          `),i(1,"p",34),e(2,"No items"),n(),e(3,`
        `))}var k=class a{constructor(r,t,o){this.mFarmerService=r;this.mToastrService=t;this.mAppContextService=o;this.mFarmers={};this.links=[];this.mProgress=_(!1)}ngOnInit(){this.index(),this.search_term=new _e("",g.required),this.itemForm=new ye({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mFarmerService.allItems().subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mFarmers=r.data,this.links=r.links),this.mProgress.set(!1)},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onChangePage(r){this.mProgress.set(!0),this.mFarmerService.paginateItems(r).subscribe({next:t=>{t&&(this.mPageFrom=t.from,this.mFarmers=t.data,this.links=t.links,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDelete(r){Me.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+r.name+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(o=>{o.isConfirmed&&(this.mProgress.set(!0),this.mFarmerService.deleteItem(r).subscribe({next:m=>{m&&(this.mFarmers=this.mFarmers.filter(h=>h.id!==r.id),this.mToastrService.warning(m.message),this.mProgress.set(!1))},error:m=>{m.error.message&&this.mToastrService.warning(m.error.message),this.mProgress.set(!1)}}))})}onSubmit(r){this.mProgress.set(!0),this.mFarmerService.searchItems(r).subscribe({next:t=>{t&&(this.mFarmers=t.salutations,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onSearch(r){this.mProgress.set(!0),this.mFarmerService.searchItems(r).subscribe({next:t=>{t&&(this.mFarmers=t.data,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}syncFarmerItems(){this.mProgress.set(!0),this.mFarmerService.syncFarmerItems().subscribe({next:r=>{r&&(r.status=="success"?this.mToastrService.success(r.message):this.mToastrService.warning(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.error(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(p(S),p(E),p(b))}}static{this.\u0275cmp=u({type:a,selectors:[["app-index"]],standalone:!1,decls:55,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/farmers/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(t,o){if(t&1&&(c(0,Ve,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),f(15,"i",7),e(16,` Add
            `),n(),e(17,`
            `),e(18,`
          `),n(),e(19,`
          `),i(20,"div"),e(21,`
            `),i(22,"form",8),I("ngSubmit",function(){return o.onSearch(o.itemForm.value)}),e(23,`
              `),i(24,"div",9),e(25,`
                `),f(26,"input",10),e(27,`
                `),i(28,"div",11),e(29,`
                  `),i(30,"button",12),e(31,`
                    `),f(32,"i",13),e(33,`
                  `),n(),e(34,`
                `),n(),e(35,`
                `),c(36,Le,4,1,"div",14),e(37,`
              `),n(),e(38,`
            `),n(),e(39,`
          `),n(),e(40,`
        `),n(),e(41,`
      `),n(),e(42,`
      `),i(43,"c-card-body"),e(44,`

        `),c(45,We,37,1,"div",15),e(46,`

        `),c(47,Ye,7,1,"div",1),e(48,`

        `),c(49,Je,4,0,"ng-template",null,0,J),e(51,`

      `),n(),e(52,`
    `),n(),e(53,`
  `),n(),e(54,`
`),n()),t&2){let m=G(50);l("ngIf",o.mProgress()),s(22),l("formGroup",o.itemForm),s(4),l("ngClass",U(7,He,o.search_term.invalid&&(o.search_term.dirty||o.search_term.touched))),s(10),l("ngIf",o.search_term.invalid&&(o.search_term.dirty||o.search_term.touched)),s(9),l("ngIf",o.mFarmers.length>0)("ngIfElse",m),s(2),l("ngIf",o.links)}},dependencies:[K,Q,X,re,ve,ae,oe,se,pe,ce,xe,fe,Fe,be,Se,Ce,we,Ie,Z],encapsulation:2})}};var M=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=u({type:a,selectors:[["app-show"]],standalone:!1,decls:2,vars:0,template:function(t,o){t&1&&(i(0,"p"),e(1,"show works!"),n())},encapsulation:2})}};var Ke=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:k,data:{title:"Farmers"}},{path:"create",component:T,data:{title:"Farmers / Create"}},{path:"edit/:id",component:P,data:{title:"Farmers / Edit"}},{path:"show/:id",component:M,data:{title:"Farmers / Show"}}],O=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=F({type:a})}static{this.\u0275inj=y({imports:[w,H.forChild(Ke),H]})}};var Oe=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=F({type:a})}static{this.\u0275inj=y({imports:[w,O,he,ne,me,le,de,ue,ge,Te,ie]})}};export{Oe as FarmerModule};
