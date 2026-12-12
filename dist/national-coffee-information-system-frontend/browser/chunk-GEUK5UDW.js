import{a as pt}from"./chunk-D5MIKHAE.js";import{b as Z,c as x,d as ee,e as te,f as rt,g as ot,h as ie,i as xe,j as ne,k as re,l as ye,m as Ce,n as he,o as Se,p as lt}from"./chunk-BM53EE3Q.js";import{a as H}from"./chunk-JOK5E7DV.js";import{a as T,c as D,e as V}from"./chunk-YB65XEJN.js";import{$ as Xe,Ca as _e,Da as ge,Ea as it,G as Me,Ja as nt,M as Ye,R as Qe,X as j,Y as G,_ as ve,c as Q,d as X,e as R,g as pe,h as ze,ia as Ze,j as ce,ka as W,la as L,n as Je,na as et,o as Ke,ta as tt,v as fe,x as ue,y as B}from"./chunk-CXDIAI54.js";import{Cb as a,Cc as O,Db as i,Dc as Y,Eb as n,Ec as se,Fb as _,Gc as Ue,Na as We,Ob as le,S as Ge,Sa as m,Sb as v,T as me,Ub as c,W as Pe,aa as J,ab as u,ba as K,cc as Le,fb as N,gb as ae,hc as e,ic as f,jc as y,lb as d,lc as k,ma as M,mc as q,nc as A,rc as w,sc as de,vc as Ve,wc as g,xc as He,yc as $e}from"./chunk-OA5LGREU.js";import{a as Be,b as je,e as st}from"./chunk-2WH2EVR6.js";var P=class o{constructor(l,r){this.mAppContextService=l;this.http=r}allItems(){let l=`${T.base_url}/coffee-deliveries`;return this.http.get(l,this.mAppContextService.getHttpOptions())}createItem(l){let r=`${T.base_url}/coffee-deliveries`;return this.http.post(r,l,this.mAppContextService.getHttpOptions())}getOneItem(l){let r=`${T.base_url}/coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}updateItem(l){let r=`${T.base_url}/coffee-deliveries/${l.id}`;return this.http.put(r,l,this.mAppContextService.getHttpOptions())}deleteItem(l){let r=`${T.base_url}/coffee-deliveries/${l.id}`;return this.http.delete(r,this.mAppContextService.getHttpOptions())}paginateItems(l){return this.http.get(l,this.mAppContextService.getHttpOptions())}searchItems(l){let r=`${T.base_url}/search-coffee-deliveries`;return this.http.post(r,l,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let l=`${T.base_url}/unpaginated-items-coffee-deliveries`;return this.http.get(l,this.mAppContextService.getHttpOptions())}filterFactories(l){let r=`${T.base_url}/filter-factories-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}filterFarmerPlots(l){let r=`${T.base_url}/filter-farmer-plots-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}filterFarmers(l){let r=`${T.base_url}/filter-farmers-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}onDownloadReceipt(l){let r=new Je;r=r.set("Accept","application/pdf");let t=`${T.base_url}/receipt-in-pdf-coffee-deliveries/${l.id}`;return this.http.get(t,{headers:r,responseType:"blob"})}static{this.\u0275fac=function(r){return new(r||o)(Pe(D),Pe(Ke))}}static{this.\u0275prov=Ge({token:o,factory:o.\u0275fac,providedIn:"root"})}};var $=o=>({"is-invalid":o});function ct(o,l){o&1&&_(0,"app-progress")}function ft(o,l){if(o&1&&(i(0,"option",42),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function ut(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function vt(o,l){if(o&1&&(i(0,"div",43),e(1,`
                  `),d(2,ut,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("grower_id"))==null||r.errors==null?null:r.errors.required)}}function _t(o,l){if(o&1&&(i(0,"option",42),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function gt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function xt(o,l){if(o&1&&(i(0,"div",43),e(1,`
                  `),d(2,gt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("factory_id"))==null||r.errors==null?null:r.errors.required)}}function yt(o,l){if(o&1&&(i(0,"option",42),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function Ct(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function ht(o,l){if(o&1&&(i(0,"div",43),e(1,`
                  `),d(2,Ct,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("farmer_id"))==null||r.errors==null?null:r.errors.required)}}function St(o,l){if(o&1&&(i(0,"option",42),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),y("",r.size," ha")}}function bt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Et(o,l){if(o&1&&(i(0,"div",43),e(1,`
                            `),d(2,bt,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("plot_id"))==null||r.errors==null?null:r.errors.required)}}function Ft(o,l){if(o&1&&(i(0,"option",42),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.name)),m(),f(r.name)}}function It(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function wt(o,l){if(o&1&&(i(0,"div",43),e(1,`
                            `),d(2,It,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.mItemForm.get("coffee_form"))==null||r.errors==null?null:r.errors.required)}}function Tt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Dt(o,l){if(o&1&&(i(0,"div",43),e(1,`
                            `),d(2,Tt,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.mItemForm.get("weight").errors)==null?null:r.required)}}function Pt(o,l){if(o&1){let r=le();i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3),n(),e(4,`
                          `),i(5,"td"),e(6),n(),e(7,`
                          `),i(8,"td"),e(9),n(),e(10,`
                          `),i(11,"td"),e(12,`
                            `),i(13,"div",31),e(14,`
                              `),i(15,"button",49),v("click",function(){let p=J(r).$implicit,s=c(2);return K(s.editItem(p))}),_(16,"i",50),n(),e(17,`
                              `),i(18,"button",51),v("click",function(){let p=J(r).$implicit,s=c(2);return K(s.removeItem(p))}),_(19,"i",52),n(),e(20,`
                            `),n(),e(21,`
                          `),n(),e(22,`
                        `),n()}if(o&2){let r=l.$implicit,t=l.index;m(3),y("",t+1,"."),m(3),f(r.coffee_form),m(3),y("",r.weight," kg")}}function Mt(o,l){if(o&1&&(i(0,"div",44),e(1,`
                    `),i(2,"table",45),e(3,`
                      `),i(4,"thead",46),e(5,`
                        `),i(6,"tr"),e(7,`
                          `),i(8,"th",47),e(9,"#"),n(),e(10,`
                          `),i(11,"th",47),e(12,"Form"),n(),e(13,`
                          `),i(14,"th",47),e(15,"Weight"),n(),e(16,`
                          `),i(17,"th",47),e(18,"Action"),n(),e(19,`
                        `),n(),e(20,`
                      `),n(),e(21,`
                      `),i(22,"tbody"),e(23,`
                        `),d(24,Pt,23,3,"tr",48),e(25,`
                      `),n(),e(26,`
                    `),n(),e(27,`
                  `),n()),o&2){let r=c();m(24),a("ngForOf",r.mDeliveries)}}function Nt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function kt(o,l){if(o&1&&(i(0,"div",43),e(1,`
                  `),d(2,Nt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("delivery_date").errors)==null?null:r.required)}}var Fe=class o{constructor(l,r,t,p,s){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=s;this.mProgress=M(!1);this.mDeliveries=[];this.itemForm=this.fb.group({grower_id:["",x.required],factory_id:["",x.required],farmer_id:["",x.required],delivery_date:["",x.required]}),this.mItemForm=this.fb.group({plot_id:["",x.required],coffee_form:["",x.required],weight:["",x.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(l){let r=JSON.stringify(Object.assign({},this.mDeliveries));l.deliveries=r,this.mProgress.set(!0),this.mCoffeeDeliveryService.createItem(l).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:l=>{l&&(this.mGrowers=l.data.growers,this.mPlots=l.data.plots,this.mCoffeeForms=l.data.coffee_forms,this.mProgress.set(!1))},error:l=>{this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onFarmerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmerPlots(r).subscribe({next:t=>{t&&(this.mPlots=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGrowerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFactories(r).subscribe({next:t=>{t&&(this.mFactories=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onFactoryChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmers(r).subscribe({next:t=>{t&&(this.mFarmers=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}addItem(){let l=this.mItemForm.value;if(this.mDeliveries.some(t=>t!==this.mEditingItem&&t.coffee_form===l.coffee_form)){this.mToastrService.warning(l.coffee_form+" already exists");return}this.mEditingItem?(Object.assign(this.mEditingItem,l),this.mEditingItem=null):this.mDeliveries.push(l),this.mItemForm.reset()}resetForm(){this.mItemForm.reset()}editItem(l){this.mEditingItem=l,this.mItemForm.patchValue({plot_id:l.plot_id,coffee_form:l.coffee_form,weight:l.weight})}removeItem(l){this.mDeliveries.forEach((r,t)=>{r===l&&this.mDeliveries.splice(t,1)})}static{this.\u0275fac=function(r){return new(r||o)(u(P),u(V),u(D),u(ue),u(Se))}}static{this.\u0275cmp=N({type:o,selectors:[["app-create"]],standalone:!1,decls:195,vars:40,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],[1,"mb-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"change","ngClass"],[1,"col-md-12"],["for","farmer_id",1,"col-form-label","required"],["formControlName","farmer_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"col-md-4"],["for","plot_id",1,"col-form-label","required"],["formControlName","plot_id","type","text",1,"form-control",3,"ngClass"],["for","weight",1,"col-form-label","required"],["formControlName","coffee_form","type","text",1,"form-control",3,"ngClass"],[1,"form-group"],["formControlName","weight","type","number",1,"form-control",3,"ngClass"],[1,"text-end"],[1,"text-nowrap"],["type","button",1,"btn","btn-outline-warning","btn-sm","me-1",3,"click"],["aria-hidden","true",1,"fa-solid","fa-minus"],["type","button",1,"btn","btn-outline-success","btn-sm",3,"click","disabled"],["aria-hidden","true",1,"fa-solid","fa-plus"],["class","table-responsive",4,"ngIf"],["for","delivery_date",1,"col-form-label","required"],["formControlName","delivery_date","type","datetime-local",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],["type","button",1,"btn","btn-outline-dark","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-pencil"],["type","button",1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"]],template:function(r,t){if(r&1&&(d(0,ct,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",3),e(10,`
          `),i(11,"div",4),e(12,`
            `),i(13,"h6",5),e(14,"Records coffee delivered by farmers to cooperatives, collection centres or factories here."),n(),e(15,`
          `),n(),e(16,`
        `),n(),e(17,`
      `),n(),e(18,`
      `),i(19,"c-card-body"),e(20,`

        `),i(21,"form",6),v("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(22,`

          `),i(23,"div",7),e(24,`
            `),i(25,"div",8),e(26,`
              `),i(27,"div",9),e(28,`
                `),i(29,"label",10),e(30,"Grower:"),n(),e(31,`
                `),i(32,"select",11),v("change",function(s){return t.onGrowerChange(s.target)}),e(33,`
                  `),i(34,"option",12),e(35,"--- Select grower ---"),n(),e(36,`
                  `),d(37,ft,2,3,"option",13),e(38,`
                `),n(),e(39,`
                `),d(40,vt,4,1,"div",14),e(41,`
              `),n(),e(42,`
            `),n(),e(43,`
            `),i(44,"div",8),e(45,`
              `),i(46,"div",9),e(47,`
                `),i(48,"label",15),e(49,"Factory:"),n(),e(50,`
                `),i(51,"select",16),v("change",function(s){return t.onFactoryChange(s.target)}),e(52,`
                  `),i(53,"option",12),e(54,"--- Select factory ---"),n(),e(55,`
                  `),d(56,_t,2,3,"option",13),e(57,`
                `),n(),e(58,`
                `),d(59,xt,4,1,"div",14),e(60,`
              `),n(),e(61,`
            `),n(),e(62,`
            `),i(63,"div",17),e(64,`
              `),i(65,"div",9),e(66,`
                `),i(67,"label",18),e(68,"Farmer:"),n(),e(69,`
                `),i(70,"select",19),v("change",function(s){return t.onFarmerChange(s.target)}),e(71,`
                  `),i(72,"option",12),e(73,"--- Select farmer ---"),n(),e(74,`
                  `),d(75,yt,2,3,"option",13),e(76,`
                `),n(),e(77,`
                `),d(78,ht,4,1,"div",14),e(79,`
              `),n(),e(80,`
            `),n(),e(81,`
            `),i(82,"div",17),e(83,`
              `),i(84,"fieldset",20),e(85,`
                `),i(86,"legend",21)(87,"h6",22),e(88,"Deliveries"),n()(),e(89,`
                `),i(90,"div"),e(91,`
                  `),i(92,"form",6),v("ngSubmit",function(){return t.onSubmit(t.mItemForm.value)}),e(93,`
                    `),i(94,"div",7),e(95,`
                      `),i(96,"div",23),e(97,`
                        `),i(98,"div",9),e(99,`
                          `),i(100,"label",24),e(101,"Plot:"),n(),e(102,`
                          `),i(103,"select",25),e(104,`
                            `),i(105,"option",12),e(106,"--- Select plot ---"),n(),e(107,`
                            `),d(108,St,2,3,"option",13),e(109,`
                          `),n(),e(110,`
                          `),d(111,Et,4,1,"div",14),e(112,`
                        `),n(),e(113,`
                      `),n(),e(114,`
                      `),i(115,"div",23),e(116,`
                        `),i(117,"div",9),e(118,`
                          `),i(119,"label",26),e(120,"Coffee Form:"),n(),e(121,`
                          `),i(122,"select",27),e(123,`
                            `),i(124,"option",12),e(125,"--- Select form ---"),n(),e(126,`
                            `),d(127,Ft,2,3,"option",13),e(128,`
                          `),n(),e(129,`
                          `),d(130,wt,4,1,"div",14),e(131,`
                        `),n(),e(132,`
                      `),n(),e(133,`
                      `),i(134,"div",23),e(135,`
                        `),i(136,"div",28),e(137,`
                          `),i(138,"label",26),e(139,"Weight (Kg):"),n(),e(140,`
                          `),_(141,"input",29),e(142,`
                          `),d(143,Dt,4,1,"div",14),e(144,`
                        `),n(),e(145,`
                      `),n(),e(146,`
                    `),n(),e(147,`
                    `),i(148,"div",30),e(149,`
                      `),i(150,"div",31),e(151,`
                        `),i(152,"button",32),v("click",function(){return t.resetForm()}),_(153,"i",33),e(154,"Reset"),n(),e(155,`
                        `),i(156,"button",34),v("click",function(){return t.addItem()}),_(157,"i",35),e(158),n(),e(159,`
                      `),n(),e(160,`
                    `),n(),e(161,`
                  `),n(),e(162,`
                  `),d(163,Mt,28,1,"div",36),e(164,`
                `),n(),e(165,`
              `),n(),e(166,`
            `),n(),e(167,`
            `),i(168,"div",17),e(169,`
              `),i(170,"div",9),e(171,`
                `),i(172,"label",37),e(173,"Delivery Date:"),n(),e(174,`
                `),_(175,"input",38),e(176,`
                `),d(177,kt,4,1,"div",14),e(178,`
              `),n(),e(179,`
            `),n(),e(180,`
          `),n(),e(181,`

          `),i(182,"div",39),e(183,`
            `),i(184,"button",40),e(185,"Cancel"),n(),e(186,`
            `),i(187,"button",41),e(188,"Submit"),n(),e(189,`
          `),n(),e(190,`

        `),n(),e(191,`

      `),n(),e(192,`
    `),n(),e(193,`
  `),n(),e(194,`
`),n()),r&2){let p,s,C,h,S,b,E,F,I,z;a("ngIf",t.mProgress()),m(21),a("formGroup",t.itemForm),m(11),a("ngClass",g(26,$,((p=t.itemForm.get("grower_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("grower_id"))==null?null:p.dirty)||((p=t.itemForm.get("grower_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mGrowers),m(3),a("ngIf",((s=t.itemForm.get("grower_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("grower_id"))==null?null:s.dirty)||((s=t.itemForm.get("grower_id"))==null?null:s.touched))),m(11),a("ngClass",g(28,$,((C=t.itemForm.get("factory_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("factory_id"))==null?null:C.dirty)||((C=t.itemForm.get("factory_id"))==null?null:C.touched)))),m(5),a("ngForOf",t.mFactories),m(3),a("ngIf",((h=t.itemForm.get("factory_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("factory_id"))==null?null:h.dirty)||((h=t.itemForm.get("factory_id"))==null?null:h.touched))),m(11),a("ngClass",g(30,$,((S=t.itemForm.get("farmer_id"))==null?null:S.invalid)&&(((S=t.itemForm.get("farmer_id"))==null?null:S.dirty)||((S=t.itemForm.get("farmer_id"))==null?null:S.touched)))),m(5),a("ngForOf",t.mFarmers),m(3),a("ngIf",((b=t.itemForm.get("farmer_id"))==null?null:b.invalid)&&(((b=t.itemForm.get("farmer_id"))==null?null:b.dirty)||((b=t.itemForm.get("farmer_id"))==null?null:b.touched))),m(14),a("formGroup",t.mItemForm),m(11),a("ngClass",g(32,$,((E=t.itemForm.get("plot_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("plot_id"))==null?null:E.dirty)||((E=t.itemForm.get("plot_id"))==null?null:E.touched)))),m(5),a("ngForOf",t.mPlots),m(3),a("ngIf",((F=t.itemForm.get("plot_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("plot_id"))==null?null:F.dirty)||((F=t.itemForm.get("plot_id"))==null?null:F.touched))),m(11),a("ngClass",g(34,$,((I=t.mItemForm.get("coffee_form"))==null?null:I.invalid)&&(((I=t.mItemForm.get("coffee_form"))==null?null:I.dirty)||((I=t.mItemForm.get("coffee_form"))==null?null:I.touched)))),m(5),a("ngForOf",t.mCoffeeForms),m(3),a("ngIf",((z=t.mItemForm.get("coffee_form"))==null?null:z.invalid)&&(((z=t.mItemForm.get("coffee_form"))==null?null:z.dirty)||((z=t.mItemForm.get("coffee_form"))==null?null:z.touched))),m(11),a("ngClass",g(36,$,t.mItemForm.get("weight").invalid&&(t.mItemForm.get("weight").dirty||t.mItemForm.get("weight").touched))),m(2),a("ngIf",t.mItemForm.get("weight").invalid&&(t.mItemForm.get("weight").dirty||t.mItemForm.get("weight").touched)),m(13),a("disabled",t.mItemForm.invalid),m(2),f(t.mEditingItem?"Update":"Add"),m(5),a("ngIf",t.mDeliveries.length>0),m(12),a("ngClass",g(38,$,t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched))),m(2),a("ngIf",t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched)),m(10),a("disabled",t.itemForm.invalid)}},dependencies:[Q,X,R,B,H,j,G,ve,W,L,ge,_e,ie,Ce,he,Z,xe,ye,ee,te,re,ne],encapsulation:2})}};var U=o=>({"is-invalid":o});function qt(o,l){o&1&&_(0,"app-progress")}function At(o,l){if(o&1&&(i(0,"option",28),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function Ot(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Rt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,Ot,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("grower_id"))==null||r.errors==null?null:r.errors.required)}}function Bt(o,l){if(o&1&&(i(0,"option",28),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function jt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Gt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,jt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("factory_id"))==null||r.errors==null?null:r.errors.required)}}function Wt(o,l){if(o&1&&(i(0,"option",28),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function Lt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Vt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,Lt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("farmer_id"))==null||r.errors==null?null:r.errors.required)}}function Ht(o,l){if(o&1&&(i(0,"option",28),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),y("",r.size," ha")}}function $t(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ut(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,$t,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("plot_id").errors)==null?null:r.required)}}function zt(o,l){if(o&1&&(i(0,"option",28),e(1),n()),o&2){let r=l.$implicit;a("value",w(r.id)),m(),f(r.name)}}function Jt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Kt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,Jt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("coffee_form_id"))==null||r.errors==null?null:r.errors.required)}}function Yt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Qt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,Yt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("weight").errors)==null?null:r.required)}}function Xt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Zt(o,l){if(o&1&&(i(0,"div",29),e(1,`
                  `),d(2,Xt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("delivery_date").errors)==null?null:r.required)}}var Ie=class o{constructor(l,r,t,p,s,C){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=s;this.route=C;this.mProgress=M(!1);this.item={};this.itemForm=this.fb.group({grower_id:["",x.required],factory_id:["",x.required],farmer_id:["",x.required],plot_id:["",x.required],coffee_form_id:["",x.required],weight:["",x.required],delivery_date:["",x.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:l=>{l&&(this.item=l,this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onSubmit(l){let r=je(Be({},l),{id:this.item.id});this.mProgress.set(!0),this.mCoffeeDeliveryService.updateItem(r).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:l=>{l&&(this.mGrowers=l.data.growers,this.mFactories=l.data.factories,this.mCoffeeForms=l.data.coffee_forms,this.mProgress.set(!1))},error:l=>{this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onFarmerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmerPlots(r).subscribe({next:t=>{t&&(this.mPlots=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGrowerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFactories(r).subscribe({next:t=>{t&&(this.mFactories=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onFactoryChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmers(r).subscribe({next:t=>{t&&(this.mFarmers=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(P),u(V),u(D),u(ue),u(Se),u(fe))}}static{this.\u0275cmp=N({type:o,selectors:[["app-edit"]],standalone:!1,decls:148,vars:43,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","farmer_id",1,"col-form-label","required"],["formControlName","farmer_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["for","plot_id",1,"col-form-label","required"],["formControlName","plot_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","weight",1,"col-form-label","required"],["formControlName","weight","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","delivery_date",1,"col-form-label","required"],["formControlName","delivery_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(r,t){if(r&1&&(d(0,qt,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),v("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Grower:"),n(),e(19,`
                `),i(20,"select",8),A("ngModelChange",function(s){return q(t.item.grower_id,s)||(t.item.grower_id=s),s}),v("change",function(s){return t.onGrowerChange(s.target)}),e(21,`
                  `),i(22,"option",9),e(23,"--- Select grower ---"),n(),e(24,`
                  `),d(25,At,2,3,"option",10),e(26,`
                `),n(),e(27,`
                `),d(28,Rt,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),i(32,"div",5),e(33,`
              `),i(34,"div",6),e(35,`
                `),i(36,"label",12),e(37,"Factory:"),n(),e(38,`
                `),i(39,"select",13),A("ngModelChange",function(s){return q(t.item.factory_id,s)||(t.item.factory_id=s),s}),v("change",function(s){return t.onFactoryChange(s.target)}),e(40,`
                  `),i(41,"option",9),e(42,"--- Select factory ---"),n(),e(43,`
                  `),d(44,Bt,2,3,"option",10),e(45,`
                `),n(),e(46,`
                `),d(47,Gt,4,1,"div",11),e(48,`
              `),n(),e(49,`
            `),n(),e(50,`
            `),i(51,"div",14),e(52,`
              `),i(53,"div",6),e(54,`
                `),i(55,"label",15),e(56,"Farmer:"),n(),e(57,`
                `),i(58,"select",16),A("ngModelChange",function(s){return q(t.item.farmer_id,s)||(t.item.farmer_id=s),s}),v("change",function(s){return t.onFarmerChange(s.target)}),e(59,`
                  `),i(60,"option",9),e(61,"--- Select farmer ---"),n(),e(62,`
                  `),d(63,Wt,2,3,"option",10),e(64,`
                `),n(),e(65,`
                `),d(66,Vt,4,1,"div",11),e(67,`
              `),n(),e(68,`
            `),n(),e(69,`
            `),i(70,"div",14),e(71,`
              `),i(72,"div",6),e(73,`
                `),i(74,"label",17),e(75,"Plot:"),n(),e(76,`
                `),i(77,"select",18),A("ngModelChange",function(s){return q(t.item.plot_id,s)||(t.item.plot_id=s),s}),e(78,`
                  `),i(79,"option",9),e(80,"--- Select plot ---"),n(),e(81,`
                  `),d(82,Ht,2,3,"option",10),e(83,`
                `),n(),e(84,`
                `),d(85,Ut,4,1,"div",11),e(86,`
              `),n(),e(87,`
            `),n(),e(88,`
            `),i(89,"div",14),e(90,`
              `),i(91,"div",6),e(92,`
                `),i(93,"label",19),e(94,"Coffee Form:"),n(),e(95,`
                `),i(96,"select",20),A("ngModelChange",function(s){return q(t.item.coffee_form_id,s)||(t.item.coffee_form_id=s),s}),e(97,`
                  `),i(98,"option",9),e(99,"--- Select form ---"),n(),e(100,`
                  `),d(101,zt,2,3,"option",10),e(102,`
                `),n(),e(103,`
                `),d(104,Kt,4,1,"div",11),e(105,`
              `),n(),e(106,`
            `),n(),e(107,`
            `),i(108,"div",14),e(109,`
              `),i(110,"div",6),e(111,`
                `),i(112,"label",21),e(113,"Weight (Kg):"),n(),e(114,`
                `),i(115,"input",22),A("ngModelChange",function(s){return q(t.item.weight,s)||(t.item.weight=s),s}),n(),e(116,`
                `),d(117,Qt,4,1,"div",11),e(118,`
              `),n(),e(119,`
            `),n(),e(120,`
            `),i(121,"div",14),e(122,`
              `),i(123,"div",6),e(124,`
                `),i(125,"label",23),e(126,"Delivery Date:"),n(),e(127,`
                `),i(128,"input",24),A("ngModelChange",function(s){return q(t.item.delivery_date,s)||(t.item.delivery_date=s),s}),n(),e(129,`
                `),d(130,Zt,4,1,"div",11),e(131,`
              `),n(),e(132,`
            `),n(),e(133,`
          `),n(),e(134,`

          `),i(135,"div",25),e(136,`
            `),i(137,"button",26),e(138,"Cancel"),n(),e(139,`
            `),i(140,"button",27),e(141,"Submit"),n(),e(142,`
          `),n(),e(143,`

        `),n(),e(144,`

      `),n(),e(145,`
    `),n(),e(146,`
  `),n(),e(147,`
`),n()),r&2){let p,s,C,h,S,b,E,F,I;a("ngIf",t.mProgress()),m(9),a("formGroup",t.itemForm),m(11),k("ngModel",t.item.grower_id),a("ngClass",g(29,U,((p=t.itemForm.get("grower_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("grower_id"))==null?null:p.dirty)||((p=t.itemForm.get("grower_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mGrowers),m(3),a("ngIf",((s=t.itemForm.get("grower_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("grower_id"))==null?null:s.dirty)||((s=t.itemForm.get("grower_id"))==null?null:s.touched))),m(11),k("ngModel",t.item.factory_id),a("ngClass",g(31,U,((C=t.itemForm.get("factory_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("factory_id"))==null?null:C.dirty)||((C=t.itemForm.get("factory_id"))==null?null:C.touched)))),m(5),a("ngForOf",t.mFactories),m(3),a("ngIf",((h=t.itemForm.get("factory_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("factory_id"))==null?null:h.dirty)||((h=t.itemForm.get("factory_id"))==null?null:h.touched))),m(11),k("ngModel",t.item.farmer_id),a("ngClass",g(33,U,((S=t.itemForm.get("farmer_id"))==null?null:S.invalid)&&(((S=t.itemForm.get("farmer_id"))==null?null:S.dirty)||((S=t.itemForm.get("farmer_id"))==null?null:S.touched)))),m(5),a("ngForOf",t.mFarmers),m(3),a("ngIf",((b=t.itemForm.get("farmer_id"))==null?null:b.invalid)&&(((b=t.itemForm.get("farmer_id"))==null?null:b.dirty)||((b=t.itemForm.get("farmer_id"))==null?null:b.touched))),m(11),k("ngModel",t.item.plot_id),a("ngClass",g(35,U,((E=t.itemForm.get("plot_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("plot_id"))==null?null:E.dirty)||((E=t.itemForm.get("plot_id"))==null?null:E.touched)))),m(5),a("ngForOf",t.mPlots),m(3),a("ngIf",t.itemForm.get("plot_id").invalid&&(t.itemForm.get("plot_id").dirty||t.itemForm.get("plot_id").touched)),m(11),k("ngModel",t.item.coffee_form_id),a("ngClass",g(37,U,((F=t.itemForm.get("coffee_form_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("coffee_form_id"))==null?null:F.dirty)||((F=t.itemForm.get("coffee_form_id"))==null?null:F.touched)))),m(5),a("ngForOf",t.mCoffeeForms),m(3),a("ngIf",((I=t.itemForm.get("coffee_form_id"))==null?null:I.invalid)&&(((I=t.itemForm.get("coffee_form_id"))==null?null:I.dirty)||((I=t.itemForm.get("coffee_form_id"))==null?null:I.touched))),m(11),k("ngModel",t.item.weight),a("ngClass",g(39,U,t.itemForm.get("weight").invalid&&(t.itemForm.get("weight").dirty||t.itemForm.get("weight").touched))),m(2),a("ngIf",t.itemForm.get("weight").invalid&&(t.itemForm.get("weight").dirty||t.itemForm.get("weight").touched)),m(11),k("ngModel",t.item.delivery_date),a("ngClass",g(41,U,t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched))),m(2),a("ngIf",t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched)),m(10),a("disabled",t.itemForm.invalid)}},dependencies:[Q,X,R,B,H,j,G,W,L,ie,Ce,he,Z,xe,ye,ee,te,re,ne],encapsulation:2})}};var at=st(pt());var ei=o=>({"is-invalid":o}),ti=(o,l,r)=>({"bg-danger":o,"bg-success":l,"bg-warning":r}),ii=()=>[1],ni=(o,l)=>({active:o,disabled:l});function ri(o,l){o&1&&_(0,"app-progress")}function oi(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function li(o,l){if(o&1&&(i(0,"div",16),e(1,`
                  `),d(2,oi,2,0,"div",1),e(3,`
                `),n()),o&2){let r=c();m(2),a("ngIf",r.search_term.errors==null?null:r.search_term.errors.required)}}function mi(o,l){if(o&1){let r=le();i(0,"button",30),v("click",function(){J(r);let p=c().$implicit,s=c(2);return K(s.onDelete(p))}),_(1,"i",31),n()}}function ai(o,l){if(o&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),O(4,"number"),n(),e(5,`
                `),i(6,"td")(7,"a",22),e(8),O(9,"date"),i(10,"sup"),e(11),n()()(),e(12,`
                `),i(13,"td"),e(14),n(),e(15,`
                `),i(16,"td"),e(17),n(),e(18,`
                `),i(19,"td")(20,"span",23),e(21),n()(),e(22,`
                `),i(23,"td"),e(24),n(),e(25,`
                `),i(26,"td"),e(27),n(),e(28,`
                `),i(29,"td"),e(30),O(31,"date"),n(),e(32,`
                `),i(33,"td"),e(34,`
                  `),i(35,"div",24),e(36,`
                    `),i(37,"button",25),_(38,"i",26),n(),e(39,`
                    `),i(40,"button",27),e(41," "),_(42,"i",28),n(),e(43,`
                    `),d(44,mi,2,0,"button",29),e(45,`
                  `),n(),e(46,`
                `),n(),e(47,`
              `),n()),o&2){let r=l.$implicit,t=l.index,p=c(2);m(3),y("",Y(4,17,p.mPageFrom+t),"."),m(4),a("routerLink",de("/coffee-deliveries/show/",r.id)),m(),y("",se(9,19,r.delivery_date,"dd/MM/yyyy")," "),m(3),y("(",r.delivery_number,")"),m(3),f(r.grower==null?null:r.grower.name),m(3),f(r.factory==null?null:r.factory.name),m(3),a("ngClass",$e(24,ti,r.coffee_form_id==1,r.coffee_form_id==2,r.coffee_form_id==3)),m(),f(r.coffee_form==null?null:r.coffee_form.name),m(3),y("",r.weight," kg"),m(3),f(r.farmer==null?null:r.farmer.name),m(3),f(Y(31,22,r.created_at)),m(7),a("routerLink",de("/coffee-deliveries/show/",r.id)),m(3),a("routerLink",de("/coffee-deliveries/edit/",r.id)),m(4),a("ngIf",p.mAppContextService.hasRoles(Ve(28,ii)))}}function di(o,l){if(o&1&&(i(0,"div",17),e(1,`
          `),i(2,"table",18),e(3,`
            `),i(4,"thead",19),e(5,`
              `),i(6,"tr"),e(7,`
                `),i(8,"th",20),e(9,"#"),n(),e(10,`
                `),i(11,"th",20),e(12,"Delivery Date"),n(),e(13,`
                `),i(14,"th",20),e(15,"Grower"),n(),e(16,`
                `),i(17,"th",20),e(18,"Factory"),n(),e(19,`
                `),i(20,"th",20),e(21,"Form"),n(),e(22,`
                `),i(23,"th",20),e(24,"Weight"),n(),e(25,`
                `),i(26,"th",20),e(27,"Farmer"),n(),e(28,`
                `),i(29,"th",20),e(30,"Created"),n(),e(31,`
                `),i(32,"th",20),e(33,"Action"),n(),e(34,`
              `),n(),e(35,`
            `),n(),e(36,`
            `),i(37,"tbody"),e(38,`
              `),d(39,ai,48,29,"tr",21),e(40,`
            `),n(),e(41,`
          `),n(),e(42,`
        `),n()),o&2){let r=c();m(39),a("ngForOf",r.mDeliveries)}}function si(o,l){if(o&1){let r=le();i(0,"li",34),e(1,`
              `),i(2,"a",35),v("click",function(){let p=J(r).$implicit,s=c(2);return K(s.onChangePage(p.url))}),n(),e(3,`
            `),n()}if(o&2){let r=l.$implicit;a("ngClass",He(2,ni,r.active,!r.url)),m(2),a("innerHTML",r.label,We)}}function pi(o,l){if(o&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",32),e(3,`
            `),d(4,si,4,5,"li",33),e(5,`
          `),n(),e(6,`
        `),n()),o&2){let r=c();m(4),a("ngForOf",r.links)}}function ci(o,l){o&1&&(e(0,`
          `),i(1,"p",36),e(2,"No items"),n(),e(3,`
        `))}var we=class o{constructor(l,r,t){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.mDeliveries={};this.links=[];this.mProgress=M(!1)}ngOnInit(){this.index(),this.search_term=new ot("",x.required),this.itemForm=new rt({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeDeliveryService.allItems().subscribe({next:l=>{l&&(this.mPageFrom=l.from,this.mDeliveries=l.data,this.links=l.links),this.mProgress.set(!1)},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onChangePage(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.paginateItems(l).subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mDeliveries=r.data,this.links=r.links,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onDelete(l){at.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+l.delivery_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeDeliveryService.deleteItem(l).subscribe({next:p=>{p&&(this.mDeliveries=this.mDeliveries.filter(s=>s.id!==l.id),this.mToastrService.warning(p.message),this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}}))})}onSubmit(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(l).subscribe({next:r=>{r&&(this.mDeliveries=r.salutations,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onSearch(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(l).subscribe({next:r=>{r&&(this.mDeliveries=r.data,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(P),u(V),u(D))}}static{this.\u0275cmp=N({type:o,selectors:[["app-index"]],standalone:!1,decls:54,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-deliveries/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(r,t){if(r&1&&(d(0,ri,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),_(15,"i",7),e(16,` Add
            `),n(),e(17,`
          `),n(),e(18,`
          `),i(19,"div"),e(20,`
            `),i(21,"form",8),v("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),i(23,"div",9),e(24,`
                `),_(25,"input",10),e(26,`
                `),i(27,"div",11),e(28,`
                  `),i(29,"button",12),e(30,`
                    `),_(31,"i",13),e(32,`
                  `),n(),e(33,`
                `),n(),e(34,`
                `),d(35,li,4,1,"div",14),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
          `),n(),e(39,`
        `),n(),e(40,`
      `),n(),e(41,`
      `),i(42,"c-card-body"),e(43,`

        `),d(44,di,43,1,"div",15),e(45,`

        `),d(46,pi,7,1,"div",1),e(47,`

        `),d(48,ci,4,0,"ng-template",null,0,Ue),e(50,`

      `),n(),e(51,`
    `),n(),e(52,`
  `),n(),e(53,`
`),n()),r&2){let p=Le(49);a("ngIf",t.mProgress()),m(21),a("formGroup",t.itemForm),m(4),a("ngClass",g(7,ei,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(10),a("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),a("ngIf",t.mDeliveries.length>0)("ngIfElse",p),m(2),a("ngIf",t.links)}},dependencies:[Q,X,R,B,H,j,G,ve,W,L,ge,_e,ie,Z,ee,te,re,ne,ze,pe],encapsulation:2})}};function fi(o,l){o&1&&_(0,"app-progress")}function ui(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.grower==null?null:r.item.grower.name)}}function vi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.factory==null?null:r.item.factory.name)}}function _i(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.farmer==null?null:r.item.farmer.name)}}function gi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.farmer==null?null:r.item.farmer.grower_code)}}function xi(o,l){if(o&1&&(i(0,"div",15),e(1),O(2,"date"),n()),o&2){let r=c();m(),f(se(2,1,r.item.delivery_date,"dd/MM/yyyy hh:mm a"))}}function yi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),y("",r.item.weight," kg")}}function Ci(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.coffee_form==null?null:r.item.coffee_form.name)}}function hi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),y("",r.item.plot==null?null:r.item.plot.size," ha")}}function Si(o,l){if(o&1&&(i(0,"div",15),e(1),O(2,"date"),n()),o&2){let r=c();m(),f(Y(2,1,r.item.created_at))}}function bi(o,l){if(o&1&&(i(0,"div",15),e(1),O(2,"date"),n()),o&2){let r=c();m(),f(Y(2,1,r.item.updated_at))}}function Ei(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.recorded_by==null?null:r.item.recorded_by.name)}}var Te=class o{constructor(l,r,t,p){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.route=p;this.mProgress=M(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:l=>{l&&(this.item=l,this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onDownloadReceipt(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.onDownloadReceipt(l).subscribe({next:r=>{if(r){this.mToastrService.success(r.message);let p=r;var t=URL.createObjectURL(p);window.open(t,"_blank"),this.mProgress.set(!1)}},error:r=>{r.error.message&&this.mToastrService.error(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(P),u(V),u(D),u(fe))}}static{this.\u0275cmp=N({type:o,selectors:[["app-show"]],standalone:!1,decls:164,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto","border"],[1,"fw-bold"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"click"],[1,"text-muted"]],template:function(r,t){r&1&&(d(0,fi,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",3),e(12,`
            `),i(13,"div",4),e(14,`
              `),i(15,"div",5),e(16,`
                `),i(17,"label",6),e(18,"Grower:"),n(),e(19,`
                `),d(20,ui,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),i(24,"div",4),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"label",6),e(29,"Factory:"),n(),e(30,`
                `),d(31,vi,2,1,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),i(35,"div",4),e(36,`
              `),i(37,"div",5),e(38,`
                `),i(39,"label",6),e(40,"Farmer:"),n(),e(41,`
                `),d(42,_i,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),i(46,"div",4),e(47,`
              `),i(48,"div",5),e(49,`
                `),i(50,"label",6),e(51,"Grower Code:"),n(),e(52,`
                `),d(53,gi,2,1,"div",7),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),i(57,"div",8),e(58,`
              `),i(59,"fieldset",9),e(60,`
                `),i(61,"legend",10)(62,"h6",11),e(63),n()(),e(64,`
                `),i(65,"div"),e(66,`
                  `),i(67,"div",3),e(68,`
                    `),i(69,"div",4),e(70,`
                      `),i(71,"div",5),e(72,`
                        `),i(73,"label",6),e(74,"Delivered At:"),n(),e(75,`
                        `),d(76,xi,3,4,"div",7),e(77,`
                      `),n(),e(78,`
                    `),n(),e(79,`
                    `),i(80,"div",4),e(81,`
                      `),i(82,"div",5),e(83,`
                        `),i(84,"label",6),e(85,"Weight:"),n(),e(86,`
                        `),d(87,yi,2,1,"div",7),e(88,`
                      `),n(),e(89,`
                    `),n(),e(90,`
                    `),i(91,"div",4),e(92,`
                      `),i(93,"div",5),e(94,`
                        `),i(95,"label",6),e(96,"Form:"),n(),e(97,`
                        `),d(98,Ci,2,1,"div",7),e(99,`
                      `),n(),e(100,`
                    `),n(),e(101,`
                    `),i(102,"div",4),e(103,`
                      `),i(104,"div",5),e(105,`
                        `),i(106,"label",6),e(107,"Plot:"),n(),e(108,`
                        `),d(109,hi,2,1,"div",7),e(110,`
                      `),n(),e(111,`
                    `),n(),e(112,`
                  `),n(),e(113,`
                `),n(),e(114,`
              `),n(),e(115,`
            `),n(),e(116,`
            `),i(117,"div",4),e(118,`
              `),i(119,"div",5),e(120,`
                `),i(121,"label",6),e(122,"Created At:"),n(),e(123,`
                `),d(124,Si,3,3,"div",7),e(125,`
              `),n(),e(126,`
            `),n(),e(127,`
            `),i(128,"div",4),e(129,`
              `),i(130,"div",5),e(131,`
                `),i(132,"label",6),e(133,"Updated At:"),n(),e(134,`
                `),d(135,bi,3,3,"div",7),e(136,`
              `),n(),e(137,`
            `),n(),e(138,`
            `),i(139,"div",8),e(140,`
              `),i(141,"div",5),e(142,`
                `),i(143,"label",6),e(144,"Recorded By:"),n(),e(145,`
                `),d(146,Ei,2,1,"div",7),e(147,`
              `),n(),e(148,`
            `),n(),e(149,`
          `),n(),e(150,`
          `),i(151,"div",12),e(152,`
            `),i(153,"button",13),e(154,"Cancel"),n(),e(155,`
            `),i(156,"button",14),v("click",function(){return t.onDownloadReceipt(t.item)}),e(157,"Print"),n(),e(158,`
          `),n(),e(159,`
        `),n(),e(160,`

      `),n(),e(161,`
    `),n(),e(162,`
  `),n(),e(163,`
`),n()),r&2&&(a("ngIf",t.mProgress()),m(20),a("ngIf",t.item.grower),m(11),a("ngIf",t.item.factory),m(11),a("ngIf",t.item.farmer),m(11),a("ngIf",t.item.farmer),m(10),y("\xA0",t.item.delivery_number,"\xA0"),m(13),a("ngIf",t.item.delivery_date),m(11),a("ngIf",t.item.weight),m(11),a("ngIf",t.item.coffee_form),m(11),a("ngIf",t.item.plot),m(15),a("ngIf",t.item.created_at),m(11),a("ngIf",t.item.updated_at),m(11),a("ngIf",t.item.recorded_by))},dependencies:[R,B,H,j,G,W,L,pe],encapsulation:2})}};var Fi=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:we,data:{title:"Coffee Deliveries"}},{path:"create",component:Fe,data:{title:"Coffee Deliveries / Create"}},{path:"edit/:id",component:Ie,data:{title:"Coffee Deliveries / Edit"}},{path:"show/:id",component:Te,data:{title:"Coffee Deliveries / Show"}}],De=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=ae({type:o})}static{this.\u0275inj=me({imports:[ce,Me.forChild(Fi),Me]})}};var dt=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=ae({type:o})}static{this.\u0275inj=me({imports:[ce,De,nt,Qe,Xe,Ze,et,tt,it,lt,Ye]})}};export{dt as CoffeeDeliveryModule};
