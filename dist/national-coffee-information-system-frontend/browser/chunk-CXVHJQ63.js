import{a as ft}from"./chunk-D5MIKHAE.js";import{b as ie,c as x,d as ne,e as re,f as lt,g as mt,h as oe,i as Ce,k as le,l as me,m as Se,n as he,o as be,p as Ee,q as at}from"./chunk-Z54Z24M2.js";import{a as U}from"./chunk-C7Q3AUQ5.js";import{a as P,c as M,e as $}from"./chunk-6L4C3RMD.js";import{$ as et,Ca as xe,Da as ye,Ea as rt,G as qe,Ja as ot,M as Xe,R as Ze,X as G,Y as L,_ as te,c as Z,d as ee,e as W,g as ue,h as Ke,ia as tt,j as _e,ka as V,la as H,n as Ye,na as it,o as Qe,ta as nt,v as ve,x as ge,y as j}from"./chunk-LJGUVRCI.js";import{Cb as a,Db as i,Dc as B,Eb as n,Ec as X,Fb as v,Fc as fe,Hc as Je,Na as Ve,Ob as de,S as Le,Sa as m,Sb as _,T as se,Ub as c,W as Ne,aa as Y,ab as u,ba as Q,cc as He,fb as R,gb as pe,hc as e,ic as f,jc as y,lb as d,lc as q,ma as A,mc as k,nc as O,rc as S,sc as ce,vc as $e,wc as g,xc as Ue,yc as ze}from"./chunk-XTMRHOEK.js";import{a as je,b as Ge,e as ct}from"./chunk-2WH2EVR6.js";var N=class o{constructor(l,r){this.mAppContextService=l;this.http=r}allItems(){let l=`${P.base_url}/coffee-deliveries`;return this.http.get(l,this.mAppContextService.getHttpOptions())}createItem(l){let r=`${P.base_url}/coffee-deliveries`;return this.http.post(r,l,this.mAppContextService.getHttpOptions())}getOneItem(l){let r=`${P.base_url}/coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}updateItem(l){let r=`${P.base_url}/coffee-deliveries/${l.id}`;return this.http.put(r,l,this.mAppContextService.getHttpOptions())}deleteItem(l){let r=`${P.base_url}/coffee-deliveries/${l.id}`;return this.http.delete(r,this.mAppContextService.getHttpOptions())}paginateItems(l){return this.http.get(l,this.mAppContextService.getHttpOptions())}searchItems(l){let r=`${P.base_url}/search-coffee-deliveries`;return this.http.post(r,l,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let l=`${P.base_url}/unpaginated-items-coffee-deliveries`;return this.http.get(l,this.mAppContextService.getHttpOptions())}filterFactories(l){let r=`${P.base_url}/filter-factories-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}filterFarmerPlots(l){let r=`${P.base_url}/filter-farmer-plots-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}filterFarmers(l){let r=`${P.base_url}/filter-farmers-coffee-deliveries/${l}`;return this.http.get(r,this.mAppContextService.getHttpOptions())}onDownloadReceipt(l){let r=new Ye;r=r.set("Accept","application/pdf");let t=`${P.base_url}/receipt-in-pdf-coffee-deliveries/${l.id}`;return this.http.get(t,{headers:r,responseType:"blob"})}static{this.\u0275fac=function(r){return new(r||o)(Ne(M),Ne(Qe))}}static{this.\u0275prov=Le({token:o,factory:o.\u0275fac,providedIn:"root"})}};var z=o=>({"is-invalid":o});function ut(o,l){o&1&&v(0,"app-progress")}function _t(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function vt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function gt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                  `),d(2,vt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("grower_id"))==null||r.errors==null?null:r.errors.required)}}function xt(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function yt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ct(o,l){if(o&1&&(i(0,"div",42),e(1,`
                  `),d(2,yt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("factory_id"))==null||r.errors==null?null:r.errors.required)}}function St(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function ht(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function bt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                  `),d(2,ht,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("farmer_id"))==null||r.errors==null?null:r.errors.required)}}function Et(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),y("",r.size," ha")}}function Ft(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function It(o,l){if(o&1&&(i(0,"div",42),e(1,`
                            `),d(2,Ft,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("plot_id"))==null||r.errors==null?null:r.errors.required)}}function wt(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.name)),m(),f(r.name)}}function Tt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Dt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                            `),d(2,Tt,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.mItemForm.get("coffee_species"))==null||r.errors==null?null:r.errors.required)}}function Pt(o,l){if(o&1&&(i(0,"option",41),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.name)),m(),f(r.name)}}function Mt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Nt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                            `),d(2,Mt,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.mItemForm.get("coffee_form"))==null||r.errors==null?null:r.errors.required)}}function qt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function kt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                            `),d(2,qt,2,0,"div",0),e(3,`
                          `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.mItemForm.get("weight").errors)==null?null:r.required)}}function Ot(o,l){if(o&1){let r=de();i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3),n(),e(4,`
                          `),i(5,"td"),e(6),n(),e(7,`
                          `),i(8,"td"),e(9),n(),e(10,`
                          `),i(11,"td"),e(12),n(),e(13,`
                          `),i(14,"td"),e(15,`
                            `),i(16,"div",30),e(17,`
                              `),i(18,"button",48),_("click",function(){let p=Y(r).$implicit,s=c(2);return Q(s.editItem(p))}),v(19,"i",49),n(),e(20,`
                              `),i(21,"button",50),_("click",function(){let p=Y(r).$implicit,s=c(2);return Q(s.removeItem(p))}),v(22,"i",51),n(),e(23,`
                            `),n(),e(24,`
                          `),n(),e(25,`
                        `),n()}if(o&2){let r=l.$implicit,t=l.index;m(3),y("",t+1,"."),m(3),f(r.coffee_species),m(3),f(r.coffee_form),m(3),y("",r.weight," kg")}}function At(o,l){if(o&1&&(i(0,"div",43),e(1,`
                    `),i(2,"table",44),e(3,`
                      `),i(4,"thead",45),e(5,`
                        `),i(6,"tr"),e(7,`
                          `),i(8,"th",46),e(9,"#"),n(),e(10,`
                          `),i(11,"th",46),e(12,"Species"),n(),e(13,`
                          `),i(14,"th",46),e(15,"Form"),n(),e(16,`
                          `),i(17,"th",46),e(18,"Weight"),n(),e(19,`
                          `),i(20,"th",46),e(21,"Action"),n(),e(22,`
                        `),n(),e(23,`
                      `),n(),e(24,`
                      `),i(25,"tbody"),e(26,`
                        `),d(27,Ot,26,4,"tr",47),e(28,`
                      `),n(),e(29,`
                    `),n(),e(30,`
                  `),n()),o&2){let r=c();m(27),a("ngForOf",r.mDeliveries)}}function Rt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Bt(o,l){if(o&1&&(i(0,"div",42),e(1,`
                  `),d(2,Rt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("delivery_date").errors)==null?null:r.required)}}var we=class o{constructor(l,r,t,p,s){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=s;this.mProgress=A(!1);this.mDeliveries=[];this.itemForm=this.fb.group({grower_id:["",x.required],factory_id:["",x.required],farmer_id:["",x.required],delivery_date:["",x.required]}),this.mItemForm=this.fb.group({plot_id:["",x.required],coffee_species:["",x.required],coffee_form:["",x.required],weight:["",x.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(l){let r=JSON.stringify(Object.assign({},this.mDeliveries));l.deliveries=r,this.mProgress.set(!0),this.mCoffeeDeliveryService.createItem(l).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:l=>{l&&(this.mGrowers=l.data.growers,this.mPlots=l.data.plots,this.mCoffeeSpecies=l.data.coffee_species,this.mCoffeeForms=l.data.coffee_forms,this.mProgress.set(!1))},error:l=>{this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onFarmerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmerPlots(r).subscribe({next:t=>{t&&(this.mPlots=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGrowerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFactories(r).subscribe({next:t=>{t&&(this.mFactories=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onFactoryChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmers(r).subscribe({next:t=>{t&&(this.mFarmers=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}addItem(){let l=this.mItemForm.value;if(this.mDeliveries.some(t=>t!==this.mEditingItem&&t.coffee_form===l.coffee_form&&t.plot_id===l.plot_id)){this.mToastrService.warning(l.coffee_form+" already exists");return}this.mEditingItem?(Object.assign(this.mEditingItem,l),this.mEditingItem=null):this.mDeliveries.push(l),this.mItemForm.reset()}resetForm(){this.mItemForm.reset()}editItem(l){this.mEditingItem=l,this.mItemForm.patchValue({plot_id:l.plot_id,coffee_form:l.coffee_form,weight:l.weight})}removeItem(l){this.mDeliveries.forEach((r,t)=>{r===l&&this.mDeliveries.splice(t,1)})}static{this.\u0275fac=function(r){return new(r||o)(u(N),u($),u(M),u(ge),u(Ee))}}static{this.\u0275cmp=R({type:o,selectors:[["app-create"]],standalone:!1,decls:208,vars:45,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"card-title","text-muted"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"change","ngClass"],[1,"col-md-12"],["for","farmer_id",1,"col-form-label","required"],["formControlName","farmer_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"col-md-3"],["for","plot_id",1,"col-form-label","required"],["formControlName","plot_id","type","text",1,"form-control",3,"ngClass"],["for","weight",1,"col-form-label","required"],["formControlName","coffee_species","type","text",1,"form-control",3,"ngClass"],["formControlName","coffee_form","type","text",1,"form-control",3,"ngClass"],[1,"form-group"],["formControlName","weight","type","number",1,"form-control",3,"ngClass"],[1,"text-end"],[1,"text-nowrap"],["type","button",1,"btn","btn-outline-warning","btn-sm","me-1",3,"click"],["aria-hidden","true",1,"fa-solid","fa-minus"],["type","button",1,"btn","btn-outline-success","btn-sm",3,"click","disabled"],["aria-hidden","true",1,"fa-solid","fa-plus"],["class","table-responsive",4,"ngIf"],["for","delivery_date",1,"col-form-label","required"],["formControlName","delivery_date","type","datetime-local",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],["type","button",1,"btn","btn-outline-dark","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-pencil"],["type","button",1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"]],template:function(r,t){if(r&1&&(d(0,ut,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",3),e(10,"Records coffee delivered by farmers to cooperatives, collection centres or factories here."),n(),e(11,`
      `),n(),e(12,`
      `),i(13,"c-card-body"),e(14,`

        `),i(15,"form",4),_("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(16,`

          `),i(17,"div",5),e(18,`
            `),i(19,"div",6),e(20,`
              `),i(21,"div",7),e(22,`
                `),i(23,"label",8),e(24,"Grower:"),n(),e(25,`
                `),i(26,"select",9),_("change",function(s){return t.onGrowerChange(s.target)}),e(27,`
                  `),i(28,"option",10),e(29,"--- Select grower ---"),n(),e(30,`
                  `),d(31,_t,2,3,"option",11),e(32,`
                `),n(),e(33,`
                `),d(34,gt,4,1,"div",12),e(35,`
              `),n(),e(36,`
            `),n(),e(37,`
            `),i(38,"div",6),e(39,`
              `),i(40,"div",7),e(41,`
                `),i(42,"label",13),e(43,"Factory:"),n(),e(44,`
                `),i(45,"select",14),_("change",function(s){return t.onFactoryChange(s.target)}),e(46,`
                  `),i(47,"option",10),e(48,"--- Select factory ---"),n(),e(49,`
                  `),d(50,xt,2,3,"option",11),e(51,`
                `),n(),e(52,`
                `),d(53,Ct,4,1,"div",12),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),i(57,"div",15),e(58,`
              `),i(59,"div",7),e(60,`
                `),i(61,"label",16),e(62,"Farmer:"),n(),e(63,`
                `),i(64,"select",17),_("change",function(s){return t.onFarmerChange(s.target)}),e(65,`
                  `),i(66,"option",10),e(67,"--- Select farmer ---"),n(),e(68,`
                  `),d(69,St,2,3,"option",11),e(70,`
                `),n(),e(71,`
                `),d(72,bt,4,1,"div",12),e(73,`
              `),n(),e(74,`
            `),n(),e(75,`
            `),i(76,"div",15),e(77,`
              `),i(78,"fieldset",18),e(79,`
                `),i(80,"legend",19)(81,"h6",20),e(82,"Deliveries"),n()(),e(83,`
                `),i(84,"div"),e(85,`
                  `),i(86,"form",4),_("ngSubmit",function(){return t.onSubmit(t.mItemForm.value)}),e(87,`
                    `),i(88,"div",5),e(89,`
                      `),i(90,"div",21),e(91,`
                        `),i(92,"div",7),e(93,`
                          `),i(94,"label",22),e(95,"Plot:"),n(),e(96,`
                          `),i(97,"select",23),e(98,`
                            `),i(99,"option",10),e(100,"--- Select plot ---"),n(),e(101,`
                            `),d(102,Et,2,3,"option",11),e(103,`
                          `),n(),e(104,`
                          `),d(105,It,4,1,"div",12),e(106,`
                        `),n(),e(107,`
                      `),n(),e(108,`
                      `),i(109,"div",21),e(110,`
                        `),i(111,"div",7),e(112,`
                          `),i(113,"label",24),e(114,"Coffee Species:"),n(),e(115,`
                          `),i(116,"select",25),e(117,`
                            `),i(118,"option",10),e(119,"--- Select species ---"),n(),e(120,`
                            `),d(121,wt,2,3,"option",11),e(122,`
                          `),n(),e(123,`
                          `),d(124,Dt,4,1,"div",12),e(125,`
                        `),n(),e(126,`
                      `),n(),e(127,`
                      `),i(128,"div",21),e(129,`
                        `),i(130,"div",7),e(131,`
                          `),i(132,"label",24),e(133,"Coffee Form:"),n(),e(134,`
                          `),i(135,"select",26),e(136,`
                            `),i(137,"option",10),e(138,"--- Select form ---"),n(),e(139,`
                            `),d(140,Pt,2,3,"option",11),e(141,`
                          `),n(),e(142,`
                          `),d(143,Nt,4,1,"div",12),e(144,`
                        `),n(),e(145,`
                      `),n(),e(146,`
                      `),i(147,"div",21),e(148,`
                        `),i(149,"div",27),e(150,`
                          `),i(151,"label",24),e(152,"Weight (Kg):"),n(),e(153,`
                          `),v(154,"input",28),e(155,`
                          `),d(156,kt,4,1,"div",12),e(157,`
                        `),n(),e(158,`
                      `),n(),e(159,`
                    `),n(),e(160,`
                    `),i(161,"div",29),e(162,`
                      `),i(163,"div",30),e(164,`
                        `),i(165,"button",31),_("click",function(){return t.resetForm()}),v(166,"i",32),e(167,"Reset"),n(),e(168,`
                        `),i(169,"button",33),_("click",function(){return t.addItem()}),v(170,"i",34),e(171),n(),e(172,`
                      `),n(),e(173,`
                    `),n(),e(174,`
                  `),n(),e(175,`
                  `),d(176,At,31,1,"div",35),e(177,`
                `),n(),e(178,`
              `),n(),e(179,`
            `),n(),e(180,`
            `),i(181,"div",15),e(182,`
              `),i(183,"div",7),e(184,`
                `),i(185,"label",36),e(186,"Delivery Date:"),n(),e(187,`
                `),v(188,"input",37),e(189,`
                `),d(190,Bt,4,1,"div",12),e(191,`
              `),n(),e(192,`
            `),n(),e(193,`
          `),n(),e(194,`

          `),i(195,"div",38),e(196,`
            `),i(197,"button",39),e(198,"Cancel"),n(),e(199,`
            `),i(200,"button",40),e(201,"Submit"),n(),e(202,`
          `),n(),e(203,`

        `),n(),e(204,`

      `),n(),e(205,`
    `),n(),e(206,`
  `),n(),e(207,`
`),n()),r&2){let p,s,C,h,b,E,F,I,w,T,D,K;a("ngIf",t.mProgress()),m(15),a("formGroup",t.itemForm),m(11),a("ngClass",g(29,z,((p=t.itemForm.get("grower_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("grower_id"))==null?null:p.dirty)||((p=t.itemForm.get("grower_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mGrowers),m(3),a("ngIf",((s=t.itemForm.get("grower_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("grower_id"))==null?null:s.dirty)||((s=t.itemForm.get("grower_id"))==null?null:s.touched))),m(11),a("ngClass",g(31,z,((C=t.itemForm.get("factory_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("factory_id"))==null?null:C.dirty)||((C=t.itemForm.get("factory_id"))==null?null:C.touched)))),m(5),a("ngForOf",t.mFactories),m(3),a("ngIf",((h=t.itemForm.get("factory_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("factory_id"))==null?null:h.dirty)||((h=t.itemForm.get("factory_id"))==null?null:h.touched))),m(11),a("ngClass",g(33,z,((b=t.itemForm.get("farmer_id"))==null?null:b.invalid)&&(((b=t.itemForm.get("farmer_id"))==null?null:b.dirty)||((b=t.itemForm.get("farmer_id"))==null?null:b.touched)))),m(5),a("ngForOf",t.mFarmers),m(3),a("ngIf",((E=t.itemForm.get("farmer_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("farmer_id"))==null?null:E.dirty)||((E=t.itemForm.get("farmer_id"))==null?null:E.touched))),m(14),a("formGroup",t.mItemForm),m(11),a("ngClass",g(35,z,((F=t.itemForm.get("plot_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("plot_id"))==null?null:F.dirty)||((F=t.itemForm.get("plot_id"))==null?null:F.touched)))),m(5),a("ngForOf",t.mPlots),m(3),a("ngIf",((I=t.itemForm.get("plot_id"))==null?null:I.invalid)&&(((I=t.itemForm.get("plot_id"))==null?null:I.dirty)||((I=t.itemForm.get("plot_id"))==null?null:I.touched))),m(11),a("ngClass",g(37,z,((w=t.mItemForm.get("coffee_species"))==null?null:w.invalid)&&(((w=t.mItemForm.get("coffee_species"))==null?null:w.dirty)||((w=t.mItemForm.get("coffee_species"))==null?null:w.touched)))),m(5),a("ngForOf",t.mCoffeeSpecies),m(3),a("ngIf",((T=t.mItemForm.get("coffee_species"))==null?null:T.invalid)&&(((T=t.mItemForm.get("coffee_species"))==null?null:T.dirty)||((T=t.mItemForm.get("coffee_species"))==null?null:T.touched))),m(11),a("ngClass",g(39,z,((D=t.mItemForm.get("coffee_form"))==null?null:D.invalid)&&(((D=t.mItemForm.get("coffee_form"))==null?null:D.dirty)||((D=t.mItemForm.get("coffee_form"))==null?null:D.touched)))),m(5),a("ngForOf",t.mCoffeeForms),m(3),a("ngIf",((K=t.mItemForm.get("coffee_form"))==null?null:K.invalid)&&(((K=t.mItemForm.get("coffee_form"))==null?null:K.dirty)||((K=t.mItemForm.get("coffee_form"))==null?null:K.touched))),m(11),a("ngClass",g(41,z,t.mItemForm.get("weight").invalid&&(t.mItemForm.get("weight").dirty||t.mItemForm.get("weight").touched))),m(2),a("ngIf",t.mItemForm.get("weight").invalid&&(t.mItemForm.get("weight").dirty||t.mItemForm.get("weight").touched)),m(13),a("disabled",t.mItemForm.invalid),m(2),f(t.mEditingItem?"Update":"Add"),m(5),a("ngIf",t.mDeliveries.length>0),m(12),a("ngClass",g(43,z,t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched))),m(2),a("ngIf",t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched)),m(10),a("disabled",t.itemForm.invalid)}},dependencies:[Z,ee,W,j,U,G,L,te,V,H,ye,xe,oe,he,be,ie,Ce,Se,ne,re,me,le],encapsulation:2})}};var J=o=>({"is-invalid":o});function Wt(o,l){o&1&&v(0,"app-progress")}function jt(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function Gt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Lt(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,Gt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("grower_id"))==null||r.errors==null?null:r.errors.required)}}function Vt(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function Ht(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function $t(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,Ht,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("factory_id"))==null||r.errors==null?null:r.errors.required)}}function Ut(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function zt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Jt(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,zt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("farmer_id"))==null||r.errors==null?null:r.errors.required)}}function Kt(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),y("",r.size," ha")}}function Yt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function Qt(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,Yt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("plot_id").errors)==null?null:r.required)}}function Xt(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.name)),m(),f(r.name)}}function Zt(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function ei(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,Zt,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("coffee_species_id"))==null||r.errors==null?null:r.errors.required)}}function ti(o,l){if(o&1&&(i(0,"option",30),e(1),n()),o&2){let r=l.$implicit;a("value",S(r.id)),m(),f(r.name)}}function ii(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function ni(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,ii,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("coffee_form_id"))==null||r.errors==null?null:r.errors.required)}}function ri(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function oi(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,ri,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("weight").errors)==null?null:r.required)}}function li(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function mi(o,l){if(o&1&&(i(0,"div",31),e(1,`
                  `),d(2,li,2,0,"div",0),e(3,`
                `),n()),o&2){let r,t=c();m(2),a("ngIf",(r=t.itemForm.get("delivery_date").errors)==null?null:r.required)}}var Te=class o{constructor(l,r,t,p,s,C){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=s;this.route=C;this.mProgress=A(!1);this.item={};this.itemForm=this.fb.group({grower_id:["",x.required],factory_id:["",x.required],farmer_id:["",x.required],plot_id:["",x.required],coffee_species_id:["",x.required],coffee_form_id:["",x.required],weight:["",x.required],delivery_date:["",x.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:l=>{l&&(this.item=l,this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onSubmit(l){let r=Ge(je({},l),{id:this.item.id});this.mProgress.set(!0),this.mCoffeeDeliveryService.updateItem(r).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-deliveries"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeDeliveryService.unpaginatedItems().subscribe({next:l=>{l&&(this.mGrowers=l.data.growers,this.mFactories=l.data.factories,this.mCoffeeSpecies=l.data.coffee_species,this.mCoffeeForms=l.data.coffee_forms,this.mProgress.set(!1))},error:l=>{this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onFarmerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmerPlots(r).subscribe({next:t=>{t&&(this.mPlots=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGrowerChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFactories(r).subscribe({next:t=>{t&&(this.mFactories=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onFactoryChange(l){let r=l.value;this.mProgress.set(!0),this.mCoffeeDeliveryService.filterFarmers(r).subscribe({next:t=>{t&&(this.mFarmers=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(N),u($),u(M),u(ge),u(Ee),u(ve))}}static{this.\u0275cmp=R({type:o,selectors:[["app-edit"]],standalone:!1,decls:173,vars:49,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"card-title","text-muted"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","farmer_id",1,"col-form-label","required"],["formControlName","farmer_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["for","plot_id",1,"col-form-label","required"],["formControlName","plot_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","weight",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_form_id",1,"col-form-label","required"],["formControlName","coffee_form_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","weight","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","delivery_date",1,"col-form-label","required"],["formControlName","delivery_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(r,t){if(r&1&&(d(0,Wt,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",3),e(10,"Records coffee delivered by farmers to cooperatives, collection centres or factories here."),n(),e(11,`
      `),n(),e(12,`
      `),i(13,"c-card-body"),e(14,`

        `),i(15,"form",4),_("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(16,`

          `),i(17,"div",5),e(18,`
            `),i(19,"div",6),e(20,`
              `),i(21,"div",7),e(22,`
                `),i(23,"label",8),e(24,"Grower:"),n(),e(25,`
                `),i(26,"select",9),O("ngModelChange",function(s){return k(t.item.grower_id,s)||(t.item.grower_id=s),s}),_("change",function(s){return t.onGrowerChange(s.target)}),e(27,`
                  `),i(28,"option",10),e(29,"--- Select grower ---"),n(),e(30,`
                  `),d(31,jt,2,3,"option",11),e(32,`
                `),n(),e(33,`
                `),d(34,Lt,4,1,"div",12),e(35,`
              `),n(),e(36,`
            `),n(),e(37,`
            `),i(38,"div",6),e(39,`
              `),i(40,"div",7),e(41,`
                `),i(42,"label",13),e(43,"Factory:"),n(),e(44,`
                `),i(45,"select",14),O("ngModelChange",function(s){return k(t.item.factory_id,s)||(t.item.factory_id=s),s}),_("change",function(s){return t.onFactoryChange(s.target)}),e(46,`
                  `),i(47,"option",10),e(48,"--- Select factory ---"),n(),e(49,`
                  `),d(50,Vt,2,3,"option",11),e(51,`
                `),n(),e(52,`
                `),d(53,$t,4,1,"div",12),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),i(57,"div",15),e(58,`
              `),i(59,"div",7),e(60,`
                `),i(61,"label",16),e(62,"Farmer:"),n(),e(63,`
                `),i(64,"select",17),O("ngModelChange",function(s){return k(t.item.farmer_id,s)||(t.item.farmer_id=s),s}),_("change",function(s){return t.onFarmerChange(s.target)}),e(65,`
                  `),i(66,"option",10),e(67,"--- Select farmer ---"),n(),e(68,`
                  `),d(69,Ut,2,3,"option",11),e(70,`
                `),n(),e(71,`
                `),d(72,Jt,4,1,"div",12),e(73,`
              `),n(),e(74,`
            `),n(),e(75,`
            `),i(76,"div",6),e(77,`
              `),i(78,"div",7),e(79,`
                `),i(80,"label",18),e(81,"Plot:"),n(),e(82,`
                `),i(83,"select",19),O("ngModelChange",function(s){return k(t.item.plot_id,s)||(t.item.plot_id=s),s}),e(84,`
                  `),i(85,"option",10),e(86,"--- Select plot ---"),n(),e(87,`
                  `),d(88,Kt,2,3,"option",11),e(89,`
                `),n(),e(90,`
                `),d(91,Qt,4,1,"div",12),e(92,`
              `),n(),e(93,`
            `),n(),e(94,`
            `),i(95,"div",6),e(96,`
              `),i(97,"div",7),e(98,`
                `),i(99,"label",20),e(100,"Coffee Species:"),n(),e(101,`
                `),i(102,"select",21),O("ngModelChange",function(s){return k(t.item.coffee_species_id,s)||(t.item.coffee_species_id=s),s}),e(103,`
                  `),i(104,"option",10),e(105,"--- Select species ---"),n(),e(106,`
                  `),d(107,Xt,2,3,"option",11),e(108,`
                `),n(),e(109,`
                `),d(110,ei,4,1,"div",12),e(111,`
              `),n(),e(112,`
            `),n(),e(113,`
            `),i(114,"div",6),e(115,`
              `),i(116,"div",7),e(117,`
                `),i(118,"label",22),e(119,"Coffee Form:"),n(),e(120,`
                `),i(121,"select",23),O("ngModelChange",function(s){return k(t.item.coffee_form_id,s)||(t.item.coffee_form_id=s),s}),e(122,`
                  `),i(123,"option",10),e(124,"--- Select form ---"),n(),e(125,`
                  `),d(126,ti,2,3,"option",11),e(127,`
                `),n(),e(128,`
                `),d(129,ni,4,1,"div",12),e(130,`
              `),n(),e(131,`
            `),n(),e(132,`
            `),i(133,"div",6),e(134,`
              `),i(135,"div",7),e(136,`
                `),i(137,"label",20),e(138,"Weight (Kg):"),n(),e(139,`
                `),i(140,"input",24),O("ngModelChange",function(s){return k(t.item.weight,s)||(t.item.weight=s),s}),n(),e(141,`
                `),d(142,oi,4,1,"div",12),e(143,`
              `),n(),e(144,`
            `),n(),e(145,`
            `),i(146,"div",15),e(147,`
              `),i(148,"div",7),e(149,`
                `),i(150,"label",25),e(151,"Delivery Date:"),n(),e(152,`
                `),i(153,"input",26),O("ngModelChange",function(s){return k(t.item.delivery_date,s)||(t.item.delivery_date=s),s}),n(),e(154,`
                `),d(155,mi,4,1,"div",12),e(156,`
              `),n(),e(157,`
            `),n(),e(158,`
          `),n(),e(159,`

          `),i(160,"div",27),e(161,`
            `),i(162,"button",28),e(163,"Cancel"),n(),e(164,`
            `),i(165,"button",29),e(166,"Submit"),n(),e(167,`
          `),n(),e(168,`

        `),n(),e(169,`

      `),n(),e(170,`
    `),n(),e(171,`
  `),n(),e(172,`
`),n()),r&2){let p,s,C,h,b,E,F,I,w,T,D;a("ngIf",t.mProgress()),m(15),a("formGroup",t.itemForm),m(11),q("ngModel",t.item.grower_id),a("ngClass",g(33,J,((p=t.itemForm.get("grower_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("grower_id"))==null?null:p.dirty)||((p=t.itemForm.get("grower_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mGrowers),m(3),a("ngIf",((s=t.itemForm.get("grower_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("grower_id"))==null?null:s.dirty)||((s=t.itemForm.get("grower_id"))==null?null:s.touched))),m(11),q("ngModel",t.item.factory_id),a("ngClass",g(35,J,((C=t.itemForm.get("factory_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("factory_id"))==null?null:C.dirty)||((C=t.itemForm.get("factory_id"))==null?null:C.touched)))),m(5),a("ngForOf",t.mFactories),m(3),a("ngIf",((h=t.itemForm.get("factory_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("factory_id"))==null?null:h.dirty)||((h=t.itemForm.get("factory_id"))==null?null:h.touched))),m(11),q("ngModel",t.item.farmer_id),a("ngClass",g(37,J,((b=t.itemForm.get("farmer_id"))==null?null:b.invalid)&&(((b=t.itemForm.get("farmer_id"))==null?null:b.dirty)||((b=t.itemForm.get("farmer_id"))==null?null:b.touched)))),m(5),a("ngForOf",t.mFarmers),m(3),a("ngIf",((E=t.itemForm.get("farmer_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("farmer_id"))==null?null:E.dirty)||((E=t.itemForm.get("farmer_id"))==null?null:E.touched))),m(11),q("ngModel",t.item.plot_id),a("ngClass",g(39,J,((F=t.itemForm.get("plot_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("plot_id"))==null?null:F.dirty)||((F=t.itemForm.get("plot_id"))==null?null:F.touched)))),m(5),a("ngForOf",t.mPlots),m(3),a("ngIf",t.itemForm.get("plot_id").invalid&&(t.itemForm.get("plot_id").dirty||t.itemForm.get("plot_id").touched)),m(11),q("ngModel",t.item.coffee_species_id),a("ngClass",g(41,J,((I=t.itemForm.get("coffee_species_id"))==null?null:I.invalid)&&(((I=t.itemForm.get("coffee_species_id"))==null?null:I.dirty)||((I=t.itemForm.get("coffee_species_id"))==null?null:I.touched)))),m(5),a("ngForOf",t.mCoffeeSpecies),m(3),a("ngIf",((w=t.itemForm.get("coffee_species_id"))==null?null:w.invalid)&&(((w=t.itemForm.get("coffee_species_id"))==null?null:w.dirty)||((w=t.itemForm.get("coffee_species_id"))==null?null:w.touched))),m(11),q("ngModel",t.item.coffee_form_id),a("ngClass",g(43,J,((T=t.itemForm.get("coffee_form_id"))==null?null:T.invalid)&&(((T=t.itemForm.get("coffee_form_id"))==null?null:T.dirty)||((T=t.itemForm.get("coffee_form_id"))==null?null:T.touched)))),m(5),a("ngForOf",t.mCoffeeForms),m(3),a("ngIf",((D=t.itemForm.get("coffee_form_id"))==null?null:D.invalid)&&(((D=t.itemForm.get("coffee_form_id"))==null?null:D.dirty)||((D=t.itemForm.get("coffee_form_id"))==null?null:D.touched))),m(11),q("ngModel",t.item.weight),a("ngClass",g(45,J,t.itemForm.get("weight").invalid&&(t.itemForm.get("weight").dirty||t.itemForm.get("weight").touched))),m(2),a("ngIf",t.itemForm.get("weight").invalid&&(t.itemForm.get("weight").dirty||t.itemForm.get("weight").touched)),m(11),q("ngModel",t.item.delivery_date),a("ngClass",g(47,J,t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched))),m(2),a("ngIf",t.itemForm.get("delivery_date").invalid&&(t.itemForm.get("delivery_date").dirty||t.itemForm.get("delivery_date").touched)),m(10),a("disabled",t.itemForm.invalid)}},dependencies:[Z,ee,W,j,U,G,L,te,V,H,oe,he,be,ie,Ce,Se,ne,re,me,le],encapsulation:2})}};var st=ct(ft());var ai=o=>({"is-invalid":o}),di=(o,l,r)=>({"bg-danger":o,"bg-success":l,"bg-warning":r}),si=()=>[1],pi=(o,l)=>({active:o,disabled:l});function ci(o,l){o&1&&v(0,"app-progress")}function fi(o,l){o&1&&(i(0,"div"),e(1,"This field is required."),n())}function ui(o,l){if(o&1&&(i(0,"div",16),e(1,`
                  `),d(2,fi,2,0,"div",1),e(3,`
                `),n()),o&2){let r=c();m(2),a("ngIf",r.search_term.errors==null?null:r.search_term.errors.required)}}function _i(o,l){if(o&1){let r=de();i(0,"button",30),_("click",function(){Y(r);let p=c().$implicit,s=c(2);return Q(s.onDelete(p))}),v(1,"i",31),n()}}function vi(o,l){if(o&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),B(4,"number"),n(),e(5,`
                `),i(6,"td")(7,"a",22),e(8),B(9,"date"),i(10,"sup"),e(11),n()()(),e(12,`
                `),i(13,"td"),e(14),n(),e(15,`
                `),i(16,"td"),e(17),n(),e(18,`
                `),i(19,"td"),e(20),n(),e(21,`
                `),i(22,"td"),e(23),n(),e(24,`
                `),i(25,"td"),e(26),n(),e(27,`
                `),i(28,"td")(29,"span",23),e(30),n()(),e(31,`
                `),i(32,"td"),e(33),B(34,"date"),n(),e(35,`
                `),i(36,"td"),e(37,`
                  `),i(38,"div",24),e(39,`
                    `),i(40,"button",25),v(41,"i",26),n(),e(42,`
                    `),i(43,"button",27),e(44," "),v(45,"i",28),n(),e(46,`
                    `),d(47,_i,2,0,"button",29),e(48,`
                  `),n(),e(49,`
                `),n(),e(50,`
              `),n()),o&2){let r=l.$implicit,t=l.index,p=c(2);m(3),y("",X(4,18,p.mPageFrom+t),"."),m(4),a("routerLink",ce("/coffee-deliveries/show/",r.id)),m(),y("",fe(9,20,r.delivery_date,"dd/MM/yyyy")," "),m(3),y("(",r.delivery_number,")"),m(3),f(r.grower==null?null:r.grower.name),m(3),f(r.factory==null?null:r.factory.name),m(3),y("",r.weight," kg"),m(3),f(r.farmer==null?null:r.farmer.name),m(3),f(r.coffee_species==null?null:r.coffee_species.name),m(3),a("ngClass",ze(25,di,r.coffee_form_id==1,r.coffee_form_id==2,r.coffee_form_id==3)),m(),f(r.coffee_form==null?null:r.coffee_form.name),m(3),f(X(34,23,r.created_at)),m(7),a("routerLink",ce("/coffee-deliveries/show/",r.id)),m(3),a("routerLink",ce("/coffee-deliveries/edit/",r.id)),m(4),a("ngIf",p.mAppContextService.hasRoles($e(29,si)))}}function gi(o,l){if(o&1&&(i(0,"div",17),e(1,`
          `),i(2,"table",18),e(3,`
            `),i(4,"thead",19),e(5,`
              `),i(6,"tr"),e(7,`
                `),i(8,"th",20),e(9,"#"),n(),e(10,`
                `),i(11,"th",20),e(12,"Delivery Date"),n(),e(13,`
                `),i(14,"th",20),e(15,"Grower"),n(),e(16,`
                `),i(17,"th",20),e(18,"Factory"),n(),e(19,`
                `),i(20,"th",20),e(21,"Weight"),n(),e(22,`
                `),i(23,"th",20),e(24,"Farmer"),n(),e(25,`
                `),i(26,"th",20),e(27,"Species"),n(),e(28,`
                `),i(29,"th",20),e(30,"Form"),n(),e(31,`
                `),i(32,"th",20),e(33,"Created"),n(),e(34,`
                `),i(35,"th",20),e(36,"Action"),n(),e(37,`
              `),n(),e(38,`
            `),n(),e(39,`
            `),i(40,"tbody"),e(41,`
              `),d(42,vi,51,30,"tr",21),e(43,`
            `),n(),e(44,`
          `),n(),e(45,`
        `),n()),o&2){let r=c();m(42),a("ngForOf",r.mDeliveries)}}function xi(o,l){if(o&1){let r=de();i(0,"li",34),e(1,`
              `),i(2,"a",35),_("click",function(){let p=Y(r).$implicit,s=c(2);return Q(s.onChangePage(p.url))}),n(),e(3,`
            `),n()}if(o&2){let r=l.$implicit;a("ngClass",Ue(2,pi,r.active,!r.url)),m(2),a("innerHTML",r.label,Ve)}}function yi(o,l){if(o&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",32),e(3,`
            `),d(4,xi,4,5,"li",33),e(5,`
          `),n(),e(6,`
        `),n()),o&2){let r=c();m(4),a("ngForOf",r.links)}}function Ci(o,l){o&1&&(e(0,`
          `),i(1,"p",36),e(2,"No items"),n(),e(3,`
        `))}var De=class o{constructor(l,r,t){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.mDeliveries={};this.links=[];this.mProgress=A(!1)}ngOnInit(){this.index(),this.search_term=new mt("",x.required),this.itemForm=new lt({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeDeliveryService.allItems().subscribe({next:l=>{l&&(this.mPageFrom=l.from,this.mDeliveries=l.data,this.links=l.links),this.mProgress.set(!1)},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onChangePage(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.paginateItems(l).subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mDeliveries=r.data,this.links=r.links,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onDelete(l){st.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+l.delivery_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeDeliveryService.deleteItem(l).subscribe({next:p=>{p&&(this.mDeliveries=this.mDeliveries.filter(s=>s.id!==l.id),this.mToastrService.warning(p.message),this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}}))})}onSubmit(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(l).subscribe({next:r=>{r&&(this.mDeliveries=r.salutations,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onSearch(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.searchItems(l).subscribe({next:r=>{r&&(this.mDeliveries=r.data,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(N),u($),u(M))}}static{this.\u0275cmp=R({type:o,selectors:[["app-index"]],standalone:!1,decls:54,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-deliveries/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(r,t){if(r&1&&(d(0,ci,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),v(15,"i",7),e(16,` Add
            `),n(),e(17,`
          `),n(),e(18,`
          `),i(19,"div"),e(20,`
            `),i(21,"form",8),_("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),i(23,"div",9),e(24,`
                `),v(25,"input",10),e(26,`
                `),i(27,"div",11),e(28,`
                  `),i(29,"button",12),e(30,`
                    `),v(31,"i",13),e(32,`
                  `),n(),e(33,`
                `),n(),e(34,`
                `),d(35,ui,4,1,"div",14),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
          `),n(),e(39,`
        `),n(),e(40,`
      `),n(),e(41,`
      `),i(42,"c-card-body"),e(43,`

        `),d(44,gi,46,1,"div",15),e(45,`

        `),d(46,yi,7,1,"div",1),e(47,`

        `),d(48,Ci,4,0,"ng-template",null,0,Je),e(50,`

      `),n(),e(51,`
    `),n(),e(52,`
  `),n(),e(53,`
`),n()),r&2){let p=He(49);a("ngIf",t.mProgress()),m(21),a("formGroup",t.itemForm),m(4),a("ngClass",g(7,ai,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(10),a("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),a("ngIf",t.mDeliveries.length>0)("ngIfElse",p),m(2),a("ngIf",t.links)}},dependencies:[Z,ee,W,j,U,G,L,te,V,H,ye,xe,oe,ie,ne,re,me,le,Ke,ue],encapsulation:2})}};function Si(o,l){o&1&&v(0,"app-progress")}function hi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.grower==null?null:r.item.grower.name)}}function bi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.factory==null?null:r.item.factory.name)}}function Ei(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.farmer==null?null:r.item.farmer.name)}}function Fi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.farmer==null?null:r.item.farmer.grower_code)}}function Ii(o,l){if(o&1&&(i(0,"div",15),e(1),B(2,"date"),n()),o&2){let r=c();m(),f(fe(2,1,r.item.delivery_date,"dd/MM/yyyy hh:mm a"))}}function wi(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),y("",r.item.weight," kg")}}function Ti(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.coffee_form==null?null:r.item.coffee_form.name)}}function Di(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),y("",r.item.plot==null?null:r.item.plot.size," ha")}}function Pi(o,l){if(o&1&&(i(0,"div",15),e(1),B(2,"date"),n()),o&2){let r=c();m(),f(X(2,1,r.item.created_at))}}function Mi(o,l){if(o&1&&(i(0,"div",15),e(1),B(2,"date"),n()),o&2){let r=c();m(),f(X(2,1,r.item.updated_at))}}function Ni(o,l){if(o&1&&(i(0,"div",15),e(1),n()),o&2){let r=c();m(),f(r.item.recorded_by==null?null:r.item.recorded_by.name)}}var Pe=class o{constructor(l,r,t,p){this.mCoffeeDeliveryService=l;this.mToastrService=r;this.mAppContextService=t;this.route=p;this.mProgress=A(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({next:l=>{l&&(this.item=l,this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onDownloadReceipt(l){this.mProgress.set(!0),this.mCoffeeDeliveryService.onDownloadReceipt(l).subscribe({next:r=>{if(r){this.mToastrService.success(r.message);let p=r;var t=URL.createObjectURL(p);window.open(t,"_blank"),this.mProgress.set(!1)}},error:r=>{r.error.message&&this.mToastrService.error(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||o)(u(N),u($),u(M),u(ve))}}static{this.\u0275cmp=R({type:o,selectors:[["app-show"]],standalone:!1,decls:164,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto","border"],[1,"fw-bold"],[1,"mt-3","text-end"],["routerLink","/coffee-deliveries","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"click"],[1,"text-muted"]],template:function(r,t){r&1&&(d(0,Si,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",3),e(12,`
            `),i(13,"div",4),e(14,`
              `),i(15,"div",5),e(16,`
                `),i(17,"label",6),e(18,"Grower:"),n(),e(19,`
                `),d(20,hi,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),i(24,"div",4),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"label",6),e(29,"Factory:"),n(),e(30,`
                `),d(31,bi,2,1,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),i(35,"div",4),e(36,`
              `),i(37,"div",5),e(38,`
                `),i(39,"label",6),e(40,"Farmer:"),n(),e(41,`
                `),d(42,Ei,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),i(46,"div",4),e(47,`
              `),i(48,"div",5),e(49,`
                `),i(50,"label",6),e(51,"Grower Code:"),n(),e(52,`
                `),d(53,Fi,2,1,"div",7),e(54,`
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
                        `),d(76,Ii,3,4,"div",7),e(77,`
                      `),n(),e(78,`
                    `),n(),e(79,`
                    `),i(80,"div",4),e(81,`
                      `),i(82,"div",5),e(83,`
                        `),i(84,"label",6),e(85,"Weight:"),n(),e(86,`
                        `),d(87,wi,2,1,"div",7),e(88,`
                      `),n(),e(89,`
                    `),n(),e(90,`
                    `),i(91,"div",4),e(92,`
                      `),i(93,"div",5),e(94,`
                        `),i(95,"label",6),e(96,"Form:"),n(),e(97,`
                        `),d(98,Ti,2,1,"div",7),e(99,`
                      `),n(),e(100,`
                    `),n(),e(101,`
                    `),i(102,"div",4),e(103,`
                      `),i(104,"div",5),e(105,`
                        `),i(106,"label",6),e(107,"Plot:"),n(),e(108,`
                        `),d(109,Di,2,1,"div",7),e(110,`
                      `),n(),e(111,`
                    `),n(),e(112,`
                  `),n(),e(113,`
                `),n(),e(114,`
              `),n(),e(115,`
            `),n(),e(116,`
            `),i(117,"div",4),e(118,`
              `),i(119,"div",5),e(120,`
                `),i(121,"label",6),e(122,"Created At:"),n(),e(123,`
                `),d(124,Pi,3,3,"div",7),e(125,`
              `),n(),e(126,`
            `),n(),e(127,`
            `),i(128,"div",4),e(129,`
              `),i(130,"div",5),e(131,`
                `),i(132,"label",6),e(133,"Updated At:"),n(),e(134,`
                `),d(135,Mi,3,3,"div",7),e(136,`
              `),n(),e(137,`
            `),n(),e(138,`
            `),i(139,"div",8),e(140,`
              `),i(141,"div",5),e(142,`
                `),i(143,"label",6),e(144,"Recorded By:"),n(),e(145,`
                `),d(146,Ni,2,1,"div",7),e(147,`
              `),n(),e(148,`
            `),n(),e(149,`
          `),n(),e(150,`
          `),i(151,"div",12),e(152,`
            `),i(153,"button",13),e(154,"Cancel"),n(),e(155,`
            `),i(156,"button",14),_("click",function(){return t.onDownloadReceipt(t.item)}),e(157,"Print"),n(),e(158,`
          `),n(),e(159,`
        `),n(),e(160,`

      `),n(),e(161,`
    `),n(),e(162,`
  `),n(),e(163,`
`),n()),r&2&&(a("ngIf",t.mProgress()),m(20),a("ngIf",t.item.grower),m(11),a("ngIf",t.item.factory),m(11),a("ngIf",t.item.farmer),m(11),a("ngIf",t.item.farmer),m(10),y("\xA0",t.item.delivery_number,"\xA0"),m(13),a("ngIf",t.item.delivery_date),m(11),a("ngIf",t.item.weight),m(11),a("ngIf",t.item.coffee_form),m(11),a("ngIf",t.item.plot),m(15),a("ngIf",t.item.created_at),m(11),a("ngIf",t.item.updated_at),m(11),a("ngIf",t.item.recorded_by))},dependencies:[W,j,U,G,L,V,H,ue],encapsulation:2})}};var qi=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:De,data:{title:"Coffee Deliveries"}},{path:"create",component:we,data:{title:"Coffee Deliveries / Create"}},{path:"edit/:id",component:Te,data:{title:"Coffee Deliveries / Edit"}},{path:"show/:id",component:Pe,data:{title:"Coffee Deliveries / Show"}}],Me=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=pe({type:o})}static{this.\u0275inj=se({imports:[_e,qe.forChild(qi),qe]})}};var pt=class o{static{this.\u0275fac=function(r){return new(r||o)}}static{this.\u0275mod=pe({type:o})}static{this.\u0275inj=se({imports:[_e,Me,ot,Ze,et,tt,it,nt,rt,at,Xe]})}};export{pt as CoffeeDeliveryModule};
