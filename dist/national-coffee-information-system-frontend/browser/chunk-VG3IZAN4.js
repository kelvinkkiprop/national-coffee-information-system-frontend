import{a as Be}from"./chunk-D5MIKHAE.js";import{b as ye,c as h,d as Ie,e as Ee,f as Fe,g as we,h as Te,k as Pe,l as Ae,p as Me,q as Ne}from"./chunk-Z54Z24M2.js";import{a as D}from"./chunk-C7Q3AUQ5.js";import{a as f,c as g,e as C}from"./chunk-6L4C3RMD.js";import{$ as fe,Ca as he,Da as be,Ea as _e,G as Y,Ja as Ce,M as ce,R as xe,X as M,Y as N,_ as ue,c as w,d as me,e as T,g as oe,h as se,ia as ve,j as P,ka as k,la as O,na as ge,o as le,ta as Se,v as pe,x as de,y as A}from"./chunk-LJGUVRCI.js";import{Cb as s,Db as i,Dc as W,Eb as n,Ec as z,Fb as u,Hc as ae,Na as Z,Ob as q,S as X,Sa as m,Sb as F,T as I,Ub as p,W as G,aa as L,ab as x,ba as V,cc as ee,fb as v,gb as E,hc as e,ic as d,jc as te,lb as l,ma as _,sc as U,vc as ie,wc as ne,xc as re}from"./chunk-XTMRHOEK.js";import{e as Re}from"./chunk-2WH2EVR6.js";var S=class a{constructor(r,t){this.mAppContextService=r;this.http=t}allItems(){let r=`${f.base_url}/farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}createItem(r){let t=`${f.base_url}/farmers`;return this.http.post(t,r,this.mAppContextService.getHttpOptions())}getOneItem(r){let t=`${f.base_url}/farmers/${r}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}updateItem(r){let t=`${f.base_url}/farmers/${r.id}`;return this.http.put(t,r,this.mAppContextService.getHttpOptions())}deleteItem(r){let t=`${f.base_url}/farmers/${r.id}`;return this.http.delete(t,this.mAppContextService.getHttpOptions())}paginateItems(r){return this.http.get(r,this.mAppContextService.getHttpOptions())}searchItems(r){let t=`${f.base_url}/search-farmers`;return this.http.post(t,r,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let r=`${f.base_url}/unpaginated-items-farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}importRegisteredFarmersItems(r){let t=`${f.base_url}/import-farmer-items-farmers`;return this.http.post(t,r)}syncFarmerItems(){let r=`${f.base_url}/sync-farmers`;return this.http.get(r,this.mAppContextService.getHttpOptions())}static{this.\u0275fac=function(t){return new(t||a)(G(g),G(le))}}static{this.\u0275prov=X({token:a,factory:a.\u0275fac,providedIn:"root"})}};var j=class a{constructor(r,t,o,c,b){this.mFarmerService=r;this.mToastrService=t;this.mAppContextService=o;this.router=c;this.fb=b;this.mProgress=_(!1);this.itemForm=this.fb.group({email:["",h.required],name:["",h.required],role_id:["",h.required],password:["",h.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(r){this.mProgress.set(!0),this.mFarmerService.createItem(r).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/farmers"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mFarmerService.unpaginatedItems().subscribe({next:r=>{r&&(this.mFactories=r.data.factories,this.mGrowers=r.data.growers,this.mProgress.set(!1))},error:r=>{this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(x(S),x(C),x(g),x(de),x(Me))}}static{this.\u0275cmp=v({type:a,selectors:[["app-create"]],standalone:!1,decls:2,vars:0,template:function(t,o){t&1&&(i(0,"p"),e(1,"create works!"),n())},encapsulation:2})}};var R=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=v({type:a,selectors:[["app-edit"]],standalone:!1,decls:2,vars:0,template:function(t,o){t&1&&(i(0,"p"),e(1,"edit works!"),n())},encapsulation:2})}};var De=Re(Be());var Ve=a=>({"is-invalid":a}),qe=()=>[1],Ue=(a,r)=>({active:a,disabled:r});function We(a,r){a&1&&u(0,"app-progress")}function ze(a,r){a&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ye(a,r){if(a&1&&(i(0,"div",16),e(1,`
                  `),l(2,ze,2,0,"div",1),e(3,`
                `),n()),a&2){let t=p();m(2),s("ngIf",t.search_term.errors==null?null:t.search_term.errors.required)}}function Je(a,r){if(a&1){let t=q();i(0,"button",28),F("click",function(){L(t);let c=p().$implicit,b=p(2);return V(b.onDelete(c))}),u(1,"i",29),n()}}function Ke(a,r){if(a&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),W(4,"number"),n(),e(5,`
                `),i(6,"td"),e(7),n(),e(8,`
                `),i(9,"td"),e(10),n(),e(11,`
                `),i(12,"td"),e(13),n(),e(14,`
                `),i(15,"td"),e(16),n(),e(17,`
                `),i(18,"td"),e(19),W(20,"date"),n(),e(21,`
                `),i(22,"td"),e(23,`
                  `),i(24,"div",22),e(25,`
                    `),i(26,"button",23),u(27,"i",24),n(),e(28,`
                    `),i(29,"button",25),e(30," "),u(31,"i",26),n(),e(32,`
                    `),l(33,Je,2,0,"button",27),e(34,`
                  `),n(),e(35,`
                `),n(),e(36,`
              `),n()),a&2){let t=r.$implicit,o=r.index,c=p(2);m(3),te("",z(4,11,c.mPageFrom+o),"."),m(4),d(t.name),m(3),d(t.id_number),m(3),d(t.phone_number),m(3),d(t.grower_code),m(3),d(z(20,13,t.created_at)),m(7),s("routerLink",U("/farmers/show/",t.id)),m(3),s("routerLink",U("/farmers/edit/",t.id)),m(4),s("ngIf",c.mAppContextService.hasRoles(ie(15,qe)))}}function Qe(a,r){if(a&1&&(i(0,"div",17),e(1,`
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
              `),l(33,Ke,37,16,"tr",21),e(34,`
            `),n(),e(35,`
          `),n(),e(36,`
        `),n()),a&2){let t=p();m(33),s("ngForOf",t.mFarmers)}}function Xe(a,r){if(a&1){let t=q();i(0,"li",32),e(1,`
              `),i(2,"a",33),F("click",function(){let c=L(t).$implicit,b=p(2);return V(b.onChangePage(c.url))}),n(),e(3,`
            `),n()}if(a&2){let t=r.$implicit;s("ngClass",re(2,Ue,t.active,!t.url)),m(2),s("innerHTML",t.label,Z)}}function Ze(a,r){if(a&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",30),e(3,`
            `),l(4,Xe,4,5,"li",31),e(5,`
          `),n(),e(6,`
        `),n()),a&2){let t=p();m(4),s("ngForOf",t.links)}}function et(a,r){a&1&&(e(0,`
          `),i(1,"p",34),e(2,"No items"),n(),e(3,`
        `))}var B=class a{constructor(r,t,o){this.mFarmerService=r;this.mToastrService=t;this.mAppContextService=o;this.mFarmers={};this.links=[];this.mProgress=_(!1)}ngOnInit(){this.index(),this.search_term=new we("",h.required),this.itemForm=new Fe({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mFarmerService.allItems().subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mFarmers=r.data,this.links=r.links),this.mProgress.set(!1)},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onChangePage(r){this.mProgress.set(!0),this.mFarmerService.paginateItems(r).subscribe({next:t=>{t&&(this.mPageFrom=t.from,this.mFarmers=t.data,this.links=t.links,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDelete(r){De.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+r.name+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(o=>{o.isConfirmed&&(this.mProgress.set(!0),this.mFarmerService.deleteItem(r).subscribe({next:c=>{c&&(this.mFarmers=this.mFarmers.filter(b=>b.id!==r.id),this.mToastrService.warning(c.message),this.mProgress.set(!1))},error:c=>{c.error.message&&this.mToastrService.warning(c.error.message),this.mProgress.set(!1)}}))})}onSubmit(r){this.mProgress.set(!0),this.mFarmerService.searchItems(r).subscribe({next:t=>{t&&(this.mFarmers=t.salutations,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onSearch(r){this.mProgress.set(!0),this.mFarmerService.searchItems(r).subscribe({next:t=>{t&&(this.mFarmers=t.data,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}syncFarmerItems(){this.mProgress.set(!0),this.mFarmerService.syncFarmerItems().subscribe({next:r=>{r&&(r.status=="success"?this.mToastrService.success(r.message):this.mToastrService.warning(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.error(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(x(S),x(C),x(g))}}static{this.\u0275cmp=v({type:a,selectors:[["app-index"]],standalone:!1,decls:55,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/farmers/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(t,o){if(t&1&&(l(0,We,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),u(15,"i",7),e(16,` Add
            `),n(),e(17,`
            `),e(18,`
          `),n(),e(19,`
          `),i(20,"div"),e(21,`
            `),i(22,"form",8),F("ngSubmit",function(){return o.onSearch(o.itemForm.value)}),e(23,`
              `),i(24,"div",9),e(25,`
                `),u(26,"input",10),e(27,`
                `),i(28,"div",11),e(29,`
                  `),i(30,"button",12),e(31,`
                    `),u(32,"i",13),e(33,`
                  `),n(),e(34,`
                `),n(),e(35,`
                `),l(36,Ye,4,1,"div",14),e(37,`
              `),n(),e(38,`
            `),n(),e(39,`
          `),n(),e(40,`
        `),n(),e(41,`
      `),n(),e(42,`
      `),i(43,"c-card-body"),e(44,`

        `),l(45,Qe,37,1,"div",15),e(46,`

        `),l(47,Ze,7,1,"div",1),e(48,`

        `),l(49,et,4,0,"ng-template",null,0,ae),e(51,`

      `),n(),e(52,`
    `),n(),e(53,`
  `),n(),e(54,`
`),n()),t&2){let c=ee(50);s("ngIf",o.mProgress()),m(22),s("formGroup",o.itemForm),m(4),s("ngClass",ne(7,Ve,o.search_term.invalid&&(o.search_term.dirty||o.search_term.touched))),m(10),s("ngIf",o.search_term.invalid&&(o.search_term.dirty||o.search_term.touched)),m(9),s("ngIf",o.mFarmers.length>0)("ngIfElse",c),m(2),s("ngIf",o.links)}},dependencies:[w,me,T,A,D,M,N,ue,k,O,be,he,Te,ye,Ie,Ee,Ae,Pe,se,oe],encapsulation:2})}};function tt(a,r){a&1&&u(0,"app-progress")}function it(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.name)}}function nt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.id_number)}}function rt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.phone_number)}}function at(a,r){if(a&1&&(i(0,"div",12),e(1,`
                  `),i(2,"span",13),e(3),n(),e(4,`
                `),n()),a&2){let t=p();m(2),s("ngClass",(t.item==null?null:t.item.gender_id)===1?"bg-success":"bg-warning"),m(),d(t.item==null||t.item.gender==null?null:t.item.gender.name)}}function mt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.grower==null?null:t.item.grower.name)}}function ot(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.grower_type==null?null:t.item.grower_type.name)}}function st(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.grower_code)}}function lt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.factory==null?null:t.item.factory.name)}}function pt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.country==null?null:t.item.country.name)}}function dt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.region==null?null:t.item.region.name)}}function ct(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.county==null?null:t.item.county.name)}}function xt(a,r){if(a&1&&(i(0,"div",12),e(1),n()),a&2){let t=p();m(),d(t.item.ward==null?null:t.item.ward.name)}}var H=class a{constructor(r,t,o,c){this.mFarmerService=r;this.mToastrService=t;this.mAppContextService=o;this.route=c;this.mProgress=_(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mFarmerService.getOneItem(this.id).subscribe({next:r=>{r&&(this.item=r,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(x(S),x(C),x(g),x(pe))}}static{this.\u0275cmp=v({type:a,selectors:[["app-show"]],standalone:!1,decls:156,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","name"],["class","text-muted",4,"ngIf"],["for","role_id"],["for","investor_id"],[1,"mt-3","text-end"],["routerLink","/farmers","type","button",1,"btn","btn-light"],[1,"text-muted"],[1,"badge","rounded-pill",3,"ngClass"]],template:function(t,o){t&1&&(l(0,tt,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",3),e(12,`
            `),i(13,"div",4),e(14,`
              `),i(15,"div",5),e(16,`
                `),i(17,"label",6),e(18,"Name:"),n(),e(19,`
                `),l(20,it,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),i(24,"div",4),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"label",6),e(29,"ID Number:"),n(),e(30,`
                `),l(31,nt,2,1,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),i(35,"div",4),e(36,`
              `),i(37,"div",5),e(38,`
                `),i(39,"label",8),e(40,"Phone Number:"),n(),e(41,`
                `),l(42,rt,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),i(46,"div",4),e(47,`
              `),i(48,"div",5),e(49,`
                `),i(50,"label",9),e(51,"Gender:"),n(),e(52,`
                `),l(53,at,5,2,"div",7),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),i(57,"div",4),e(58,`
              `),i(59,"div",5),e(60,`
                `),i(61,"label",8),e(62,"Grower:"),n(),e(63,`
                `),l(64,mt,2,1,"div",7),e(65,`
              `),n(),e(66,`
            `),n(),e(67,`
            `),i(68,"div",4),e(69,`
              `),i(70,"div",5),e(71,`
                `),i(72,"label",8),e(73,"Grower Type:"),n(),e(74,`
                `),l(75,ot,2,1,"div",7),e(76,`
              `),n(),e(77,`
            `),n(),e(78,`
            `),i(79,"div",4),e(80,`
              `),i(81,"div",5),e(82,`
                `),i(83,"label",8),e(84,"Grower Code:"),n(),e(85,`
                `),l(86,st,2,1,"div",7),e(87,`
              `),n(),e(88,`
            `),n(),e(89,`
            `),i(90,"div",4),e(91,`
              `),i(92,"div",5),e(93,`
                `),i(94,"label",8),e(95,"Factory:"),n(),e(96,`
                `),l(97,lt,2,1,"div",7),e(98,`
              `),n(),e(99,`
            `),n(),e(100,`
            `),i(101,"div",4),e(102,`
              `),i(103,"div",5),e(104,`
                `),i(105,"label",8),e(106,"Country:"),n(),e(107,`
                `),l(108,pt,2,1,"div",7),e(109,`
              `),n(),e(110,`
            `),n(),e(111,`
            `),i(112,"div",4),e(113,`
              `),i(114,"div",5),e(115,`
                `),i(116,"label",8),e(117,"Region:"),n(),e(118,`
                `),l(119,dt,2,1,"div",7),e(120,`
              `),n(),e(121,`
            `),n(),e(122,`
            `),i(123,"div",4),e(124,`
              `),i(125,"div",5),e(126,`
                `),i(127,"label",8),e(128,"County:"),n(),e(129,`
                `),l(130,ct,2,1,"div",7),e(131,`
              `),n(),e(132,`
            `),n(),e(133,`
            `),i(134,"div",4),e(135,`
              `),i(136,"div",5),e(137,`
                `),i(138,"label",8),e(139,"Ward:"),n(),e(140,`
                `),l(141,xt,2,1,"div",7),e(142,`
              `),n(),e(143,`
            `),n(),e(144,`
          `),n(),e(145,`
          `),i(146,"div",10),e(147,`
            `),i(148,"button",11),e(149,"Cancel"),n(),e(150,`
          `),n(),e(151,`
        `),n(),e(152,`

      `),n(),e(153,`
    `),n(),e(154,`
  `),n(),e(155,`
`),n()),t&2&&(s("ngIf",o.mProgress()),m(20),s("ngIf",o.item.name),m(11),s("ngIf",o.item.id_number),m(11),s("ngIf",o.item.phone_number),m(11),s("ngIf",o.item.gender),m(11),s("ngIf",o.item.grower),m(11),s("ngIf",o.item.grower_type),m(11),s("ngIf",o.item.grower_code),m(11),s("ngIf",o.item.factory),m(11),s("ngIf",o.item.country),m(11),s("ngIf",o.item.region),m(11),s("ngIf",o.item.county),m(11),s("ngIf",o.item.ward))},dependencies:[w,T,A,D,M,N,k,O],encapsulation:2})}};var ut=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:B,data:{title:"Farmers"}},{path:"create",component:j,data:{title:"Farmers / Create"}},{path:"edit/:id",component:R,data:{title:"Farmers / Edit"}},{path:"show/:id",component:H,data:{title:"Farmers / Show"}}],$=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=E({type:a})}static{this.\u0275inj=I({imports:[P,Y.forChild(ut),Y]})}};var je=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=E({type:a})}static{this.\u0275inj=I({imports:[P,$,Ce,xe,fe,ve,ge,Se,_e,Ne,ce]})}};export{je as FarmerModule};
