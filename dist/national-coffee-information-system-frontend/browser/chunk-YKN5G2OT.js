import{a as rt}from"./chunk-D5MIKHAE.js";import{b as U,c as _,d as z,e as J,f as Qe,g as Xe,h as K,i as ue,j as Y,k as Q,l as ve,m as xe,n as ge,o as _e,p as Ze}from"./chunk-G3NAMMG4.js";import{a as k}from"./chunk-7T2YPSZS.js";import{a as C,c as S,e as N}from"./chunk-2KPZ36W4.js";import{$ as We,Ca as ce,Da as fe,Ea as Ke,G as Te,Ja as Ye,M as Le,R as He,X as T,Y as w,_ as pe,c as H,d as W,e as I,g as le,ia as Ue,j as ae,ka as D,la as P,na as ze,o as Ge,ta as Je,v as se,x as de,y as F}from"./chunk-XQCJFHUT.js";import{Cb as a,Cc as O,Db as t,Dc as L,Eb as i,Ec as Ve,Fb as v,Gc as $e,Na as qe,Ob as ee,S as Oe,Sa as l,Sb as x,T as te,Ub as c,W as Fe,aa as $,ab as f,ba as G,cc as Re,fb as E,gb as ie,hc as e,ic as u,jc as y,lb as s,lc as ne,ma as b,mc as re,nc as oe,rc as M,sc as me,vc as Be,wc as g,xc as je}from"./chunk-MJ23B7DY.js";import{e as nt}from"./chunk-2WH2EVR6.js";var h=class m{constructor(o,n){this.mAppContextService=o;this.http=n}allItems(){let o=`${C.base_url}/coffee-deliveries`;return this.http.get(o,this.mAppContextService.getHttpOptions())}createItem(o){let n=`${C.base_url}/coffee-deliveries`;return this.http.post(n,o,this.mAppContextService.getHttpOptions())}getOneItem(o){let n=`${C.base_url}/coffee-deliveries/${o}`;return this.http.get(n,this.mAppContextService.getHttpOptions())}updateItem(o){let n=`${C.base_url}/coffee-deliveries/${o.id}`;return this.http.put(n,o,this.mAppContextService.getHttpOptions())}deleteItem(o){let n=`${C.base_url}/coffee-deliveries/${o.id}`;return this.http.delete(n,this.mAppContextService.getHttpOptions())}paginateItems(o){return this.http.get(o,this.mAppContextService.getHttpOptions())}searchItems(o){let n=`${C.base_url}/search-coffee-deliveries`;return this.http.post(n,o,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let o=`${C.base_url}/unpaginated-items-coffee-deliveries`;return this.http.get(o,this.mAppContextService.getHttpOptions())}filterFarmerPlots(o){let n=`${C.base_url}/filter-farmer-plots-coffee-deliveries/${o}`;return this.http.get(n,this.mAppContextService.getHttpOptions())}filterFarmers(o){let n=`${C.base_url}/filter-farmers-coffee-deliveries/${o}`;return this.http.get(n,this.mAppContextService.getHttpOptions())}static{this.\u0275fac=function(n){return new(n||m)(Fe(S),Fe(Ge))}}static{this.\u0275prov=Oe({token:m,factory:m.\u0275fac,providedIn:"root"})}};var Z=m=>({"is-invalid":m});function ot(m,o){m&1&&v(0,"app-progress")}function mt(m,o){if(m&1&&(t(0,"option",39),e(1),i()),m&2){let n=o.$implicit;a("value",M(n.id)),l(),u(n.name)}}function lt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function at(m,o){if(m&1&&(t(0,"div",40),e(1,`
                  `),s(2,lt,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("user_id"))==null||n.errors==null?null:n.errors.required)}}function st(m,o){if(m&1&&(t(0,"option",39),e(1),i()),m&2){let n=o.$implicit;a("value",M(n.id)),l(),u(n.name)}}function dt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function pt(m,o){if(m&1&&(t(0,"div",40),e(1,`
                  `),s(2,dt,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("farmer_id"))==null||n.errors==null?null:n.errors.required)}}function ct(m,o){if(m&1&&(t(0,"option",39),e(1),i()),m&2){let n=o.$implicit;a("value",M(n.id)),l(),y("",n.size," ha")}}function ft(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function ut(m,o){if(m&1&&(t(0,"div",40),e(1,`
                            `),s(2,ft,2,0,"div",0),e(3,`
                          `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("plot_id"))==null||n.errors==null?null:n.errors.required)}}function vt(m,o){if(m&1&&(t(0,"option",39),e(1),i()),m&2){let n=o.$implicit;a("value",M(n.name)),l(),u(n.name)}}function xt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function gt(m,o){if(m&1&&(t(0,"div",40),e(1,`
                            `),s(2,xt,2,0,"div",0),e(3,`
                          `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.mItemForm.get("coffee_form"))==null||n.errors==null?null:n.errors.required)}}function _t(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function yt(m,o){if(m&1&&(t(0,"div",40),e(1,`
                            `),s(2,_t,2,0,"div",0),e(3,`
                          `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.mItemForm.get("weight").errors)==null?null:n.required)}}function Ct(m,o){if(m&1){let n=ee();t(0,"tr"),e(1,`
                          `),t(2,"td"),e(3),i(),e(4,`
                          `),t(5,"td"),e(6),i(),e(7,`
                          `),t(8,"td"),e(9),i(),e(10,`
                          `),t(11,"td"),e(12,`
                            `),t(13,"div",28),e(14,`
                              `),t(15,"button",46),x("click",function(){let d=$(n).$implicit,p=c(2);return G(p.editItem(d))}),v(16,"i",47),i(),e(17,`
                              `),t(18,"button",48),x("click",function(){let d=$(n).$implicit,p=c(2);return G(p.removeItem(d))}),v(19,"i",49),i(),e(20,`
                            `),i(),e(21,`
                          `),i(),e(22,`
                        `),i()}if(m&2){let n=o.$implicit,r=o.index;l(3),y("",r+1,"."),l(3),u(n.coffee_form),l(3),y("",n.weight," kg")}}function St(m,o){if(m&1&&(t(0,"div",41),e(1,`
                    `),t(2,"table",42),e(3,`
                      `),t(4,"thead",43),e(5,`
                        `),t(6,"tr"),e(7,`
                          `),t(8,"th",44),e(9,"#"),i(),e(10,`
                          `),t(11,"th",44),e(12,"Form"),i(),e(13,`
                          `),t(14,"th",44),e(15,"Weight"),i(),e(16,`
                          `),t(17,"th",44),e(18,"Action"),i(),e(19,`
                        `),i(),e(20,`
                      `),i(),e(21,`
                      `),t(22,"tbody"),e(23,`
                        `),s(24,Ct,23,3,"tr",45),e(25,`
                      `),i(),e(26,`
                    `),i(),e(27,`
                  `),i()),m&2){let n=c();l(24),a("ngForOf",n.mDeliveries)}}function ht(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function bt(m,o){if(m&1&&(t(0,"div",40),e(1,`
                  `),s(2,ht,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("delivery_date").errors)==null?null:n.required)}}var Se=class m{constructor(o,n,r,d,p){this.mCoffeeDeliveryService=o;this.mToastrService=n;this.mAppContextService=r;this.router=d;this.fb=p;this.mProgress=b(!1);this.mDeliveries=[];this.itemForm=this.fb.group({user_id:["",_.required],farmer_id:["",_.required],delivery_date:["",_.required]}),this.mItemForm=this.fb.group({plot_id:["",_.required],coffee_form:["",_.required],weight:["",_.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){let n=JSON.stringify(Object.assign({},this.mDeliveries));o.deliveries=n,this.mProgress.set(!0),this.mCoffeeDeliveryService.createItem(o).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:o=>{o&&(this.mGrowers=o.data.growers,this.mPlots=o.data.plots,this.mCoffeeForms=o.data.coffee_forms,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onFarmerChange(o){let n=o.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmerPlots(n).subscribe({next:r=>{r&&(this.mPlots=r,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onDealerChange(o){let n=o.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmers(n).subscribe({next:r=>{r&&(this.mFarmers=r,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}addItem(){let o=this.mItemForm.value;if(this.mDeliveries.some(r=>r!==this.mEditingItem&&r.coffee_form===o.coffee_form)){this.mToastrService.warning(o.coffee_form+" already exists");return}this.mEditingItem?(Object.assign(this.mEditingItem,o),this.mEditingItem=null):this.mDeliveries.push(o),this.mItemForm.reset()}resetForm(){this.mItemForm.reset()}editItem(o){this.mEditingItem=o,this.mItemForm.patchValue({plot_id:o.plot_id,coffee_form:o.coffee_form,weight:o.weight})}removeItem(o){this.mDeliveries.forEach((n,r)=>{n===o&&this.mDeliveries.splice(r,1)})}static{this.\u0275fac=function(n){return new(n||m)(f(h),f(N),f(S),f(de),f(_e))}}static{this.\u0275cmp=E({type:m,selectors:[["app-create"]],standalone:!1,decls:176,vars:35,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],[1,"mb-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","user_id",1,"col-form-label","required"],["formControlName","user_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","farmer_id",1,"col-form-label","required"],["formControlName","farmer_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"col-md-4"],["for","plot_id",1,"col-form-label","required"],["formControlName","plot_id","type","text",1,"form-control",3,"ngClass"],["for","weight",1,"col-form-label","required"],["formControlName","coffee_form","type","text",1,"form-control",3,"ngClass"],[1,"form-group"],["formControlName","weight","type","number",1,"form-control",3,"ngClass"],[1,"text-end"],[1,"text-nowrap"],["type","button",1,"btn","btn-outline-warning","btn-sm","me-1",3,"click"],["aria-hidden","true",1,"fa-solid","fa-minus"],["type","button",1,"btn","btn-outline-success","btn-sm",3,"click","disabled"],["aria-hidden","true",1,"fa-solid","fa-plus"],["class","table-responsive",4,"ngIf"],["for","delivery_date",1,"col-form-label","required"],["formControlName","delivery_date","type","date",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],["type","button",1,"btn","btn-outline-dark","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-pencil"],["type","button",1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"]],template:function(n,r){if(n&1&&(s(0,ot,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-header"),e(8,`
        `),t(9,"div",3),e(10,`
          `),t(11,"div",4),e(12,`
            `),t(13,"h6",5),e(14,"Records coffee delivered by farmers to cooperatives, collection centres or factories here."),i(),e(15,`
          `),i(),e(16,`
        `),i(),e(17,`
      `),i(),e(18,`
      `),t(19,"c-card-body"),e(20,`

        `),t(21,"form",6),x("ngSubmit",function(){return r.onSubmit(r.itemForm.value)}),e(22,`

          `),t(23,"div",7),e(24,`
            `),t(25,"div",8),e(26,`
              `),t(27,"div",9),e(28,`
                `),t(29,"label",10),e(30,"Dealer/Grower:"),i(),e(31,`
                `),t(32,"select",11),x("change",function(p){return r.onDealerChange(p.target)}),e(33,`
                  `),t(34,"option",12),e(35,"--- Select facility ---"),i(),e(36,`
                  `),s(37,mt,2,3,"option",13),e(38,`
                `),i(),e(39,`
                `),s(40,at,4,1,"div",14),e(41,`
              `),i(),e(42,`
            `),i(),e(43,`
            `),t(44,"div",8),e(45,`
              `),t(46,"div",9),e(47,`
                `),t(48,"label",15),e(49,"Farmer:"),i(),e(50,`
                `),t(51,"select",16),x("change",function(p){return r.onFarmerChange(p.target)}),e(52,`
                  `),t(53,"option",12),e(54,"--- Select farmer ---"),i(),e(55,`
                  `),s(56,st,2,3,"option",13),e(57,`
                `),i(),e(58,`
                `),s(59,pt,4,1,"div",14),e(60,`
              `),i(),e(61,`
            `),i(),e(62,`
            `),t(63,"div",8),e(64,`
              `),t(65,"fieldset",17),e(66,`
                `),t(67,"legend",18)(68,"h6",19),e(69,"Deliveries"),i()(),e(70,`
                `),t(71,"div"),e(72,`
                  `),t(73,"form",6),x("ngSubmit",function(){return r.onSubmit(r.mItemForm.value)}),e(74,`
                    `),t(75,"div",7),e(76,`
                      `),t(77,"div",20),e(78,`
                        `),t(79,"div",9),e(80,`
                          `),t(81,"label",21),e(82,"Plot:"),i(),e(83,`
                          `),t(84,"select",22),e(85,`
                            `),t(86,"option",12),e(87,"--- Select plot ---"),i(),e(88,`
                            `),s(89,ct,2,3,"option",13),e(90,`
                          `),i(),e(91,`
                          `),s(92,ut,4,1,"div",14),e(93,`
                        `),i(),e(94,`
                      `),i(),e(95,`
                      `),t(96,"div",20),e(97,`
                        `),t(98,"div",9),e(99,`
                          `),t(100,"label",23),e(101,"Coffee Form:"),i(),e(102,`
                          `),t(103,"select",24),e(104,`
                            `),t(105,"option",12),e(106,"--- Select form ---"),i(),e(107,`
                            `),s(108,vt,2,3,"option",13),e(109,`
                          `),i(),e(110,`
                          `),s(111,gt,4,1,"div",14),e(112,`
                        `),i(),e(113,`
                      `),i(),e(114,`
                      `),t(115,"div",20),e(116,`
                        `),t(117,"div",25),e(118,`
                          `),t(119,"label",23),e(120,"Weight (Kg):"),i(),e(121,`
                          `),v(122,"input",26),e(123,`
                          `),s(124,yt,4,1,"div",14),e(125,`
                        `),i(),e(126,`
                      `),i(),e(127,`
                    `),i(),e(128,`
                    `),t(129,"div",27),e(130,`
                      `),t(131,"div",28),e(132,`
                        `),t(133,"button",29),x("click",function(){return r.resetForm()}),v(134,"i",30),e(135,"Reset"),i(),e(136,`
                        `),t(137,"button",31),x("click",function(){return r.addItem()}),v(138,"i",32),e(139),i(),e(140,`
                      `),i(),e(141,`
                    `),i(),e(142,`
                  `),i(),e(143,`
                  `),s(144,St,28,1,"div",33),e(145,`
                `),i(),e(146,`
              `),i(),e(147,`
            `),i(),e(148,`
            `),t(149,"div",8),e(150,`
              `),t(151,"div",9),e(152,`
                `),t(153,"label",34),e(154,"Delivery Date:"),i(),e(155,`
                `),v(156,"input",35),e(157,`
                `),s(158,bt,4,1,"div",14),e(159,`
              `),i(),e(160,`
            `),i(),e(161,`
          `),i(),e(162,`

          `),t(163,"div",36),e(164,`
            `),t(165,"button",37),e(166,"Cancel"),i(),e(167,`
            `),t(168,"button",38),e(169,"Submit"),i(),e(170,`
          `),i(),e(171,`

        `),i(),e(172,`

      `),i(),e(173,`
    `),i(),e(174,`
  `),i(),e(175,`
`),i()),n&2){let d,p,A,q,R,B,j,V;a("ngIf",r.mProgress()),l(21),a("formGroup",r.itemForm),l(11),a("ngClass",g(23,Z,((d=r.itemForm.get("user_id"))==null?null:d.invalid)&&(((d=r.itemForm.get("user_id"))==null?null:d.dirty)||((d=r.itemForm.get("user_id"))==null?null:d.touched)))),l(5),a("ngForOf",r.mGrowers),l(3),a("ngIf",((p=r.itemForm.get("user_id"))==null?null:p.invalid)&&(((p=r.itemForm.get("user_id"))==null?null:p.dirty)||((p=r.itemForm.get("user_id"))==null?null:p.touched))),l(11),a("ngClass",g(25,Z,((A=r.itemForm.get("farmer_id"))==null?null:A.invalid)&&(((A=r.itemForm.get("farmer_id"))==null?null:A.dirty)||((A=r.itemForm.get("farmer_id"))==null?null:A.touched)))),l(5),a("ngForOf",r.mFarmers),l(3),a("ngIf",((q=r.itemForm.get("farmer_id"))==null?null:q.invalid)&&(((q=r.itemForm.get("farmer_id"))==null?null:q.dirty)||((q=r.itemForm.get("farmer_id"))==null?null:q.touched))),l(14),a("formGroup",r.mItemForm),l(11),a("ngClass",g(27,Z,((R=r.itemForm.get("plot_id"))==null?null:R.invalid)&&(((R=r.itemForm.get("plot_id"))==null?null:R.dirty)||((R=r.itemForm.get("plot_id"))==null?null:R.touched)))),l(5),a("ngForOf",r.mPlots),l(3),a("ngIf",((B=r.itemForm.get("plot_id"))==null?null:B.invalid)&&(((B=r.itemForm.get("plot_id"))==null?null:B.dirty)||((B=r.itemForm.get("plot_id"))==null?null:B.touched))),l(11),a("ngClass",g(29,Z,((j=r.mItemForm.get("coffee_form"))==null?null:j.invalid)&&(((j=r.mItemForm.get("coffee_form"))==null?null:j.dirty)||((j=r.mItemForm.get("coffee_form"))==null?null:j.touched)))),l(5),a("ngForOf",r.mCoffeeForms),l(3),a("ngIf",((V=r.mItemForm.get("coffee_form"))==null?null:V.invalid)&&(((V=r.mItemForm.get("coffee_form"))==null?null:V.dirty)||((V=r.mItemForm.get("coffee_form"))==null?null:V.touched))),l(11),a("ngClass",g(31,Z,r.mItemForm.get("weight").invalid&&(r.mItemForm.get("weight").dirty||r.mItemForm.get("weight").touched))),l(2),a("ngIf",r.mItemForm.get("weight").invalid&&(r.mItemForm.get("weight").dirty||r.mItemForm.get("weight").touched)),l(13),a("disabled",r.mItemForm.invalid),l(2),u(r.mEditingItem?"Update":"Add"),l(5),a("ngIf",r.mDeliveries.length>0),l(12),a("ngClass",g(33,Z,r.itemForm.get("delivery_date").invalid&&(r.itemForm.get("delivery_date").dirty||r.itemForm.get("delivery_date").touched))),l(2),a("ngIf",r.itemForm.get("delivery_date").invalid&&(r.itemForm.get("delivery_date").dirty||r.itemForm.get("delivery_date").touched)),l(10),a("disabled",r.itemForm.invalid)}},dependencies:[H,W,I,F,k,T,w,pe,D,P,fe,ce,K,xe,ge,U,ue,ve,z,J,Q,Y],encapsulation:2})}};var Me=m=>({"is-invalid":m});function Et(m,o){m&1&&v(0,"app-progress")}function It(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function Ft(m,o){if(m&1&&(t(0,"div",19),e(1,`
                  `),s(2,It,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("id").errors)==null?null:n.required)}}function Tt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function wt(m,o){if(m&1&&(t(0,"div",19),e(1,`
                  `),s(2,Tt,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("name").errors)==null?null:n.required)}}function Dt(m,o){if(m&1&&(t(0,"option",20),e(1),i()),m&2){let n=o.$implicit;a("value",M(n.id)),l(),u(n.name)}}function Pt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function Nt(m,o){if(m&1&&(t(0,"div",19),e(1,`
                  `),s(2,Pt,2,0,"div",0),e(3,`
                `),i()),m&2){let n,r=c();l(2),a("ngIf",(n=r.itemForm.get("type_id"))==null||n.errors==null?null:n.errors.required)}}var he=class m{constructor(o,n,r,d,p,A){this.mCoffeeDeliveryService=o;this.mToastrService=n;this.mAppContextService=r;this.router=d;this.fb=p;this.route=A;this.mProgress=b(!1);this.item={};this.itemForm=this.fb.group({id:["",_.required],name:["",_.required],type_id:["",_.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let n={id:this.item.id,name:o.name,type_id:o.type_id};this.mProgress.set(!0),this.mCoffeeDeliveryService.updateItem(n).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:o=>{o&&(this.mRoleTypes=o.data.role_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(n){return new(n||m)(f(h),f(N),f(S),f(de),f(_e),f(se))}}static{this.\u0275cmp=E({type:m,selectors:[["app-edit"]],standalone:!1,decls:72,vars:19,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","id",1,"col-form-label","required"],["formControlName","id","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(n,r){if(n&1&&(s(0,Et,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"form",3),x("ngSubmit",function(){return r.onSubmit(r.itemForm.value)}),e(10,`

          `),t(11,"div",4),e(12,`
            `),t(13,"div",5),e(14,`
              `),t(15,"div",6),e(16,`
                `),t(17,"label",7),e(18,"Id:"),i(),e(19,`
                `),t(20,"input",8),oe("ngModelChange",function(p){return re(r.item.id,p)||(r.item.id=p),p}),i(),e(21,`
                `),s(22,Ft,4,1,"div",9),e(23,`
              `),i(),e(24,`
            `),i(),e(25,`
            `),t(26,"div",5),e(27,`
              `),t(28,"div",6),e(29,`
                `),t(30,"label",10),e(31,"Name:"),i(),e(32,`
                `),t(33,"input",11),oe("ngModelChange",function(p){return re(r.item.name,p)||(r.item.name=p),p}),i(),e(34,`
                `),s(35,wt,4,1,"div",9),e(36,`
              `),i(),e(37,`
            `),i(),e(38,`
            `),t(39,"div",5),e(40,`
              `),t(41,"div",6),e(42,`
                `),t(43,"label",12),e(44,"Type:"),i(),e(45,`
                `),t(46,"select",13),oe("ngModelChange",function(p){return re(r.item.type_id,p)||(r.item.type_id=p),p}),e(47,`
                  `),t(48,"option",14),e(49,"--- Select type ---"),i(),e(50,`
                  `),s(51,Dt,2,3,"option",15),e(52,`
                `),i(),e(53,`
                `),s(54,Nt,4,1,"div",9),e(55,`
              `),i(),e(56,`
            `),i(),e(57,`
          `),i(),e(58,`

          `),t(59,"div",16),e(60,`
            `),t(61,"button",17),e(62,"Cancel"),i(),e(63,`
            `),t(64,"button",18),e(65,"Submit"),i(),e(66,`
          `),i(),e(67,`

        `),i(),e(68,`

      `),i(),e(69,`
    `),i(),e(70,`
  `),i(),e(71,`
`),i()),n&2){let d,p;a("ngIf",r.mProgress()),l(9),a("formGroup",r.itemForm),l(11),ne("ngModel",r.item.id),a("ngClass",g(13,Me,r.itemForm.get("id").invalid&&(r.itemForm.get("id").dirty||r.itemForm.get("id").touched))),l(2),a("ngIf",r.itemForm.get("id").invalid&&(r.itemForm.get("id").dirty||r.itemForm.get("id").touched)),l(11),ne("ngModel",r.item.name),a("ngClass",g(15,Me,r.itemForm.get("name").invalid&&(r.itemForm.get("name").dirty||r.itemForm.get("name").touched))),l(2),a("ngIf",r.itemForm.get("name").invalid&&(r.itemForm.get("name").dirty||r.itemForm.get("name").touched)),l(11),ne("ngModel",r.item.type_id),a("ngClass",g(17,Me,((d=r.itemForm.get("type_id"))==null?null:d.invalid)&&(((d=r.itemForm.get("type_id"))==null?null:d.dirty)||((d=r.itemForm.get("type_id"))==null?null:d.touched)))),l(5),a("ngForOf",r.mRoleTypes),l(3),a("ngIf",((p=r.itemForm.get("type_id"))==null?null:p.invalid)&&(((p=r.itemForm.get("type_id"))==null?null:p.dirty)||((p=r.itemForm.get("type_id"))==null?null:p.touched))),l(10),a("disabled",r.itemForm.invalid)}},dependencies:[H,W,I,F,k,T,w,D,P,K,xe,ge,U,ue,ve,z,J,Q,Y],encapsulation:2})}};var tt=nt(rt());var kt=m=>({"is-invalid":m}),At=()=>[1],Mt=(m,o)=>({active:m,disabled:o});function Ot(m,o){m&1&&v(0,"app-progress")}function qt(m,o){m&1&&(t(0,"div"),e(1,"This field is required."),i())}function Rt(m,o){if(m&1&&(t(0,"div",16),e(1,`
                  `),s(2,qt,2,0,"div",1),e(3,`
                `),i()),m&2){let n=c();l(2),a("ngIf",n.search_term.errors==null?null:n.search_term.errors.required)}}function Bt(m,o){if(m&1){let n=ee();t(0,"button",29),x("click",function(){$(n);let d=c().$implicit,p=c(2);return G(p.onDelete(d))}),v(1,"i",30),i()}}function jt(m,o){if(m&1&&(t(0,"tr"),e(1,`
                `),t(2,"td"),e(3),i(),e(4,`
                `),t(5,"td")(6,"a",22),e(7),i()(),e(8,`
                `),t(9,"td"),e(10),i(),e(11,`
                `),t(12,"td"),e(13),i(),e(14,`
                `),t(15,"td"),e(16),i(),e(17,`
                `),t(18,"td"),e(19),O(20,"date"),i(),e(21,`
                `),t(22,"td"),e(23),i(),e(24,`
                `),t(25,"td"),e(26),O(27,"date"),i(),e(28,`
                `),t(29,"td"),e(30,`
                  `),t(31,"div",23),e(32,`
                    `),t(33,"button",24),v(34,"i",25),i(),e(35,`
                    `),t(36,"button",26),e(37," "),v(38,"i",27),i(),e(39,`
                    `),s(40,Bt,2,0,"button",28),e(41,`
                  `),i(),e(42,`
                `),i(),e(43,`
              `),i()),m&2){let n=o.$implicit,r=o.index,d=c(2);l(3),y("",d.mPageFrom+r,"."),l(3),a("routerLink",me("/coffee-deliveries/show/",n.id)),l(),u(n.delivery_number),l(3),u(n.user==null?null:n.user.name),l(3),y("",n.weight," kg"),l(3),u(n.coffee_form==null?null:n.coffee_form.name),l(3),u(Ve(20,15,n.delivery_date,"dd/MM/yyyy")),l(4),u(n.farmer==null?null:n.farmer.name),l(3),u(L(27,18,n.created_at)),l(7),a("routerLink",me("/coffee-deliveries/show/",n.id)),l(3),a("routerLink",me("/coffee-deliveries/edit/",n.id)),l(4),a("ngIf",d.mAppContextService.hasRoles(Be(20,At)))}}function Vt(m,o){if(m&1&&(t(0,"div",17),e(1,`
          `),t(2,"table",18),e(3,`
            `),t(4,"thead",19),e(5,`
              `),t(6,"tr"),e(7,`
                `),t(8,"th",20),e(9,"#"),i(),e(10,`
                `),t(11,"th",20),e(12,"Delivery No."),i(),e(13,`
                `),t(14,"th",20),e(15,"Delivered To"),i(),e(16,`
                `),t(17,"th",20),e(18,"Weight"),i(),e(19,`
                `),t(20,"th",20),e(21,"Form"),i(),e(22,`
                `),t(23,"th",20),e(24,"Delivery Date"),i(),e(25,`
                `),t(26,"th",20),e(27,"Farmer"),i(),e(28,`
                `),t(29,"th",20),e(30,"Created"),i(),e(31,`
                `),t(32,"th",20),e(33,"Action"),i(),e(34,`
              `),i(),e(35,`
            `),i(),e(36,`
            `),t(37,"tbody"),e(38,`
              `),s(39,jt,44,21,"tr",21),e(40,`
            `),i(),e(41,`
          `),i(),e(42,`
        `),i()),m&2){let n=c();l(39),a("ngForOf",n.mDeliveries)}}function $t(m,o){if(m&1){let n=ee();t(0,"li",33),e(1,`
              `),t(2,"a",34),x("click",function(){let d=$(n).$implicit,p=c(2);return G(p.onChangePage(d.url))}),i(),e(3,`
            `),i()}if(m&2){let n=o.$implicit;a("ngClass",je(2,Mt,n.active,!n.url)),l(2),a("innerHTML",n.label,qe)}}function Gt(m,o){if(m&1&&(t(0,"div"),e(1,`
          `),t(2,"ul",31),e(3,`
            `),s(4,$t,4,5,"li",32),e(5,`
          `),i(),e(6,`
        `),i()),m&2){let n=c();l(4),a("ngForOf",n.links)}}function Lt(m,o){m&1&&(e(0,`
          `),t(1,"p",35),e(2,"No items"),i(),e(3,`
        `))}var be=class m{constructor(o,n,r){this.mCoffeeDeliveryService=o;this.mToastrService=n;this.mAppContextService=r;this.mDeliveries={};this.links=[];this.mProgress=b(!1)}ngOnInit(){this.index(),this.search_term=new Xe("",_.required),this.itemForm=new Qe({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeDeliveryService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mDeliveries=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mCoffeeDeliveryService.paginateItems(o).subscribe({next:n=>{n&&(this.mPageFrom=n.from,this.mDeliveries=n.data,this.links=n.links,this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onDelete(o){tt.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.delivery_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(r=>{r.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeDeliveryService.deleteItem(o).subscribe({next:d=>{d&&(this.mDeliveries=this.mDeliveries.filter(p=>p.id!==o.id),this.mToastrService.warning(d.message),this.mProgress.set(!1))},error:d=>{d.error.message&&this.mToastrService.warning(d.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(o).subscribe({next:n=>{n&&(this.mDeliveries=n.salutations,this.mToastrService.success(n.message),this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(o).subscribe({next:n=>{n&&(this.mDeliveries=n.data,this.mToastrService.success(n.message),this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(n){return new(n||m)(f(h),f(N),f(S))}}static{this.\u0275cmp=E({type:m,selectors:[["app-index"]],standalone:!1,decls:54,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-deliveries/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(n,r){if(n&1&&(s(0,Ot,1,0,"app-progress",1),t(1,"c-row"),e(2,`
  `),t(3,"c-col",2),e(4,`
    `),t(5,"c-card",3),e(6,`
      `),t(7,"c-card-header"),e(8,`
        `),t(9,"div",4),e(10,`
          `),t(11,"div",5),e(12,`
            `),t(13,"a",6),e(14,`
              `),v(15,"i",7),e(16,` Add
            `),i(),e(17,`
          `),i(),e(18,`
          `),t(19,"div"),e(20,`
            `),t(21,"form",8),x("ngSubmit",function(){return r.onSearch(r.itemForm.value)}),e(22,`
              `),t(23,"div",9),e(24,`
                `),v(25,"input",10),e(26,`
                `),t(27,"div",11),e(28,`
                  `),t(29,"button",12),e(30,`
                    `),v(31,"i",13),e(32,`
                  `),i(),e(33,`
                `),i(),e(34,`
                `),s(35,Rt,4,1,"div",14),e(36,`
              `),i(),e(37,`
            `),i(),e(38,`
          `),i(),e(39,`
        `),i(),e(40,`
      `),i(),e(41,`
      `),t(42,"c-card-body"),e(43,`

        `),s(44,Vt,43,1,"div",15),e(45,`

        `),s(46,Gt,7,1,"div",1),e(47,`

        `),s(48,Lt,4,0,"ng-template",null,0,$e),e(50,`

      `),i(),e(51,`
    `),i(),e(52,`
  `),i(),e(53,`
`),i()),n&2){let d=Re(49);a("ngIf",r.mProgress()),l(21),a("formGroup",r.itemForm),l(4),a("ngClass",g(7,kt,r.search_term.invalid&&(r.search_term.dirty||r.search_term.touched))),l(10),a("ngIf",r.search_term.invalid&&(r.search_term.dirty||r.search_term.touched)),l(9),a("ngIf",r.mDeliveries.length>0)("ngIfElse",d),l(2),a("ngIf",r.links)}},dependencies:[H,W,I,F,k,T,w,pe,D,P,fe,ce,K,U,z,J,Q,Y,le],encapsulation:2})}};function Ht(m,o){m&1&&v(0,"app-progress")}function Wt(m,o){if(m&1&&(t(0,"div",14),e(1),i()),m&2){let n=c();l(),u(n.item.user==null?null:n.item.user.name)}}function Ut(m,o){if(m&1&&(t(0,"div",14),e(1),i()),m&2){let n=c();l(),u(n.item.farmer==null?null:n.item.farmer.name)}}function zt(m,o){if(m&1&&(t(0,"div",14),e(1),i()),m&2){let n=c();l(),y("",n.item.plot==null?null:n.item.plot.size," ha")}}function Jt(m,o){if(m&1&&(t(0,"div",14),e(1),i()),m&2){let n=c();l(),y("",n.item.weight," kg")}}function Kt(m,o){if(m&1&&(t(0,"div",14),e(1),i()),m&2){let n=c();l(),u(n.item.coffee_form==null?null:n.item.coffee_form.name)}}function Yt(m,o){if(m&1&&(t(0,"div",14),e(1),O(2,"date"),i()),m&2){let n=c();l(),u(L(2,1,n.item.delivery_date))}}function Qt(m,o){if(m&1&&(t(0,"div",14),e(1),O(2,"date"),i()),m&2){let n=c();l(),u(L(2,1,n.item.created_at))}}function Xt(m,o){if(m&1&&(t(0,"div",14),e(1),O(2,"date"),i()),m&2){let n=c();l(),u(L(2,1,n.item.updated_at))}}var Ee=class m{constructor(o,n,r,d){this.mCoffeeDeliveryService=o;this.mToastrService=n;this.mAppContextService=r;this.route=d;this.mProgress=b(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(n){return new(n||m)(f(h),f(N),f(S),f(se))}}static{this.\u0275cmp=E({type:m,selectors:[["app-show"]],standalone:!1,decls:128,vars:10,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto","border"],[1,"fw-bold"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],[1,"text-muted"]],template:function(n,r){n&1&&(s(0,Ht,1,0,"app-progress",0),t(1,"c-row"),e(2,`
  `),t(3,"c-col",1),e(4,`
    `),t(5,"c-card",2),e(6,`
      `),t(7,"c-card-body"),e(8,`

        `),t(9,"div"),e(10,`
          `),t(11,"div",3),e(12,`
            `),t(13,"div",4),e(14,`
              `),t(15,"div",5),e(16,`
                `),t(17,"label",6),e(18,"Delivered To:"),i(),e(19,`
                `),s(20,Wt,2,1,"div",7),e(21,`
              `),i(),e(22,`
            `),i(),e(23,`
            `),t(24,"div",4),e(25,`
              `),t(26,"div",5),e(27,`
                `),t(28,"label",6),e(29,"Farmer:"),i(),e(30,`
                `),s(31,Ut,2,1,"div",7),e(32,`
              `),i(),e(33,`
            `),i(),e(34,`
            `),t(35,"div",8),e(36,`
              `),t(37,"fieldset",9),e(38,`
                `),t(39,"legend",10)(40,"h6",11),e(41),i()(),e(42,`
                `),t(43,"div"),e(44,`
                  `),t(45,"div",3),e(46,`
                    `),t(47,"div",4),e(48,`
                      `),t(49,"div",5),e(50,`
                        `),t(51,"label",6),e(52,"Plot:"),i(),e(53,`
                        `),s(54,zt,2,1,"div",7),e(55,`
                      `),i(),e(56,`
                    `),i(),e(57,`
                    `),t(58,"div",4),e(59,`
                      `),t(60,"div",5),e(61,`
                        `),t(62,"label",6),e(63,"Weight:"),i(),e(64,`
                        `),s(65,Jt,2,1,"div",7),e(66,`
                      `),i(),e(67,`
                    `),i(),e(68,`
                    `),t(69,"div",4),e(70,`
                      `),t(71,"div",5),e(72,`
                        `),t(73,"label",6),e(74,"Form:"),i(),e(75,`
                        `),s(76,Kt,2,1,"div",7),e(77,`
                      `),i(),e(78,`
                    `),i(),e(79,`
                    `),t(80,"div",4),e(81,`
                      `),t(82,"div",5),e(83,`
                        `),t(84,"label",6),e(85,"Delivery Date:"),i(),e(86,`
                        `),s(87,Yt,3,3,"div",7),e(88,`
                      `),i(),e(89,`
                    `),i(),e(90,`
                  `),i(),e(91,`
                `),i(),e(92,`
              `),i(),e(93,`
            `),i(),e(94,`
            `),t(95,"div",4),e(96,`
              `),t(97,"div",5),e(98,`
                `),t(99,"label",6),e(100,"Created At:"),i(),e(101,`
                `),s(102,Qt,3,3,"div",7),e(103,`
              `),i(),e(104,`
            `),i(),e(105,`
            `),t(106,"div",4),e(107,`
              `),t(108,"div",5),e(109,`
                `),t(110,"label",6),e(111,"Updated At:"),i(),e(112,`
                `),s(113,Xt,3,3,"div",7),e(114,`
              `),i(),e(115,`
            `),i(),e(116,`
          `),i(),e(117,`
          `),t(118,"div",12),e(119,`
            `),t(120,"button",13),e(121,"Cancel"),i(),e(122,`
          `),i(),e(123,`
        `),i(),e(124,`

      `),i(),e(125,`
    `),i(),e(126,`
  `),i(),e(127,`
`),i()),n&2&&(a("ngIf",r.mProgress()),l(20),a("ngIf",r.item.user),l(11),a("ngIf",r.item.farmer),l(10),y("\xA0",r.item.delivery_number,"\xA0"),l(13),a("ngIf",r.item.plot),l(11),a("ngIf",r.item.weight),l(11),a("ngIf",r.item.coffee_form),l(11),a("ngIf",r.item.delivery_date),l(15),a("ngIf",r.item.created_at),l(11),a("ngIf",r.item.updated_at))},dependencies:[I,F,k,T,w,D,P,le],encapsulation:2})}};var Zt=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:be,data:{title:"Coffee Deliveries"}},{path:"create",component:Se,data:{title:"Coffee Deliveries / Create"}},{path:"edit/:id",component:he,data:{title:"Coffee Deliveries / Edit"}},{path:"show/:id",component:Ee,data:{title:"Coffee Deliveries / Show"}}],Ie=class m{static{this.\u0275fac=function(n){return new(n||m)}}static{this.\u0275mod=ie({type:m})}static{this.\u0275inj=te({imports:[ae,Te.forChild(Zt),Te]})}};var it=class m{static{this.\u0275fac=function(n){return new(n||m)}}static{this.\u0275mod=ie({type:m})}static{this.\u0275inj=te({imports:[ae,Ie,Ye,He,We,Ue,ze,Je,Ke,Ze,Le]})}};export{it as CoffeeDeliveryModule};
