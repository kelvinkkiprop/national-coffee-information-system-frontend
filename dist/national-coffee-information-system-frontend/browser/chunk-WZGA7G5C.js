import{a as O}from"./chunk-LCKCBS5T.js";import{a as Yi}from"./chunk-D5MIKHAE.js";import{b as te,c as g,d as z,e as K,f as Gi,g as ji,h as J,i as be,j as Y,k as Q,l as Se,m as Fe,n as Me,o as ie,p as Vi}from"./chunk-23CE7JWP.js";import{a as H}from"./chunk-JAYZ5T5X.js";import{c as De,e as L}from"./chunk-43EP33IB.js";import{$ as ki,Ca as Hi,Da as Oi,Ea as Ri,G as Ci,Ja as Di,M as Ni,R as Bi,X as A,Y as k,_ as Ai,c as V,d as $,e as B,f as Ii,g as Re,h as Pi,ia as Wi,j as ai,ka as W,la as q,na as qi,ta as Li,v as U,x as ee,y as G}from"./chunk-TH6KB4EO.js";import{Ac as wi,Cb as d,Db as n,Dc as Ce,Eb as l,Ec as Oe,Fb as M,Fc as Ti,Hc as ni,Jb as ei,Kb as ti,Na as Fi,Ob as Pe,Sa as m,Sb as C,T as li,Ub as p,aa as fe,ab as y,ba as ve,cc as $t,fb as N,gb as ri,hc as e,ic as b,jc as j,kc as He,lb as _,lc as Mi,ma as P,mc as f,nc as v,oc as h,sc as E,tc as ii,uc as oi,wc as Ei,xc as u,yc as xi}from"./chunk-3FRFLAYL.js";import{e as Ji}from"./chunk-2WH2EVR6.js";var ye=r=>({"is-invalid":r}),Qi=(r,o)=>i=>{let t=fe(o).$implicit;return ve(i.id===t.id)};function Xi(r,o){r&1&&M(0,"app-progress")}function Zi(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function $i(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function en(r,o){if(r&1&&(n(0,"div",25),e(1,`
                  `),_(2,$i,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("grower_id"))==null||i.errors==null?null:i.errors.required)}}function tn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function nn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ln(r,o){if(r&1&&(n(0,"div",25),e(1,`
                  `),_(2,nn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("stage_id"))==null||i.errors==null?null:i.errors.required)}}function rn(r,o){if(r&1){let i=Pe();n(0,"div",29),e(1,`
                            `),n(2,"input",30),C("change",function(s){let a=fe(i).$implicit,c=p(2);return ve(c.onDeliveryChange(a,s))}),l(),e(3,`
                            `),n(4,"label",31),e(5),Ce(6,"date"),n(7,"span",32),e(8),l()(),e(9,`
                          `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","delivery_"+i.id)("checked",t.mSelectedDeliveries.includes(i.id)),m(2),d("for","delivery_"+i.id),m(),j("",Ti(6,7,i.delivery_date,"dd-MM-yyyy")," "),m(3),Mi("(",i.factory==null?null:i.factory.name,"-",i.delivery_number,"/",i.coffee_form==null?null:i.coffee_form.name,")")}}function on(r,o){if(r&1&&(n(0,"div",5),e(1,`
                      `),n(2,"div",6),e(3,`
                        `),n(4,"label",26),e(5,"Coffee Deliveries:"),l(),e(6,`
                        `),n(7,"div",27),e(8,`
                          `),_(9,rn,10,10,"div",28),e(10,`
                        `),l(),e(11,`
                      `),l(),e(12,`
                    `),l()),r&2){let i=p();m(9),d("ngForOf",i.mDeliveries)}}function an(r,o){if(r&1&&(n(0,"span",32),e(1),l()),r&2){let i=p().$implicit;m(),He("(",i.grower==null?null:i.grower.name,"-",i.coffee_form==null?null:i.coffee_form.name,")")}}function mn(r,o){if(r&1){let i=Pe();n(0,"div",29),e(1,`
                            `),n(2,"input",30),C("change",function(s){let a=fe(i).$implicit,c=p(2);return ve(c.onBatchChange(a,s))}),l(),e(3,`
                            `),n(4,"label",31),e(5),_(6,an,2,2,"span",33),l(),e(7,`
                          `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","batch_"+i.id)("checked",t.mSelectedBatches.some(oi(5,Qi,o))),m(2),d("for","batch_"+i.id),m(),j("",i.batch_number," "),m(),d("ngIf",i.coffee_form)}}function dn(r,o){if(r&1&&(n(0,"div",5),e(1,`
                      `),n(2,"div",6),e(3,`
                        `),n(4,"label",26),e(5,"Coffee Batches:"),l(),e(6,`
                        `),n(7,"div",27),e(8,`
                          `),_(9,mn,8,6,"div",28),e(10,`
                        `),l(),e(11,`
                      `),l(),e(12,`
                    `),l()),r&2){let i=p();m(9),d("ngForOf",i.mBatches)}}function _n(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function sn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function pn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,sn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("factory_id"))==null||i.errors==null?null:i.errors.required)}}function un(r,o){if(r&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"div",6),e(5,`
                        `),n(6,"label",34),e(7,"Factory:"),l(),e(8,`
                        `),n(9,"select",35),e(10,`
                          `),n(11,"option",9),e(12,"--- Select factory ---"),l(),e(13,`
                          `),_(14,_n,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),_(17,pn,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                  `),l()),r&2){let i,t,s=p();m(9),d("ngClass",u(3,ye,((i=s.itemForm.get("factory_id"))==null?null:i.invalid)&&(((i=s.itemForm.get("factory_id"))==null?null:i.dirty)||((i=s.itemForm.get("factory_id"))==null?null:i.touched)))),m(5),d("ngForOf",s.mFactories),m(3),d("ngIf",((t=s.itemForm.get("factory_id"))==null?null:t.invalid)&&(((t=s.itemForm.get("factory_id"))==null?null:t.dirty)||((t=s.itemForm.get("factory_id"))==null?null:t.touched)))}}function gn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function cn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function fn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,cn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("miller_id"))==null||i.errors==null?null:i.errors.required)}}function vn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),He("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function hn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function yn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,hn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("mill_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}function xn(r,o){if(r&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",36),e(3,`
                      `),n(4,"div",6),e(5,`
                        `),n(6,"label",37),e(7,"Miller:"),l(),e(8,`
                        `),n(9,"select",38),e(10,`
                          `),n(11,"option",9),e(12,"--- Select miller ---"),l(),e(13,`
                          `),_(14,gn,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),_(17,fn,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                    `),n(21,"div",36),e(22,`
                      `),n(23,"div",6),e(24,`
                        `),n(25,"label",39),e(26,"Mill Movement Permit:"),l(),e(27,`
                        `),n(28,"select",40),e(29,`
                          `),n(30,"option",9),e(31,"--- Select permit ---"),l(),e(32,`
                          `),_(33,vn,2,4,"option",10),e(34,`
                        `),l(),e(35,`
                        `),_(36,yn,4,1,"div",11),e(37,`
                      `),l(),e(38,`
                    `),l(),e(39,`
                  `),l()),r&2){let i,t,s,a,c=p();m(9),d("ngClass",u(6,ye,((i=c.itemForm.get("miller_id"))==null?null:i.invalid)&&(((i=c.itemForm.get("miller_id"))==null?null:i.dirty)||((i=c.itemForm.get("miller_id"))==null?null:i.touched)))),m(5),d("ngForOf",c.mCoffeeMillers),m(3),d("ngIf",((t=c.itemForm.get("miller_id"))==null?null:t.invalid)&&(((t=c.itemForm.get("miller_id"))==null?null:t.dirty)||((t=c.itemForm.get("miller_id"))==null?null:t.touched))),m(11),d("ngClass",u(8,ye,((s=c.itemForm.get("mill_movement_permit_id"))==null?null:s.invalid)&&(((s=c.itemForm.get("mill_movement_permit_id"))==null?null:s.dirty)||((s=c.itemForm.get("mill_movement_permit_id"))==null?null:s.touched)))),m(5),d("ngForOf",c.mMillMovementPermits),m(3),d("ngIf",((a=c.itemForm.get("mill_movement_permit_id"))==null?null:a.invalid)&&(((a=c.itemForm.get("mill_movement_permit_id"))==null?null:a.dirty)||((a=c.itemForm.get("mill_movement_permit_id"))==null?null:a.touched)))}}function Cn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function bn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Sn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,bn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("warehouse_id"))==null||i.errors==null?null:i.errors.required)}}function Fn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),He("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function Mn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function En(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,Mn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("warehouse_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}function wn(r,o){if(r&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",36),e(3,`
                      `),n(4,"div",6),e(5,`
                        `),n(6,"label",41),e(7,"Warehouse:"),l(),e(8,`
                        `),n(9,"select",42),e(10,`
                          `),n(11,"option",9),e(12,"--- Select warehouse ---"),l(),e(13,`
                          `),_(14,Cn,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),_(17,Sn,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                    `),n(21,"div",36),e(22,`
                      `),n(23,"div",6),e(24,`
                        `),n(25,"label",43),e(26,"Warehouse Movement Permit:"),l(),e(27,`
                        `),n(28,"select",44),e(29,`
                          `),n(30,"option",9),e(31,"--- Select permit ---"),l(),e(32,`
                          `),_(33,Fn,2,4,"option",10),e(34,`
                        `),l(),e(35,`
                        `),_(36,En,4,1,"div",11),e(37,`
                      `),l(),e(38,`
                    `),l(),e(39,`
                  `),l()),r&2){let i,t,s,a,c=p();m(9),d("ngClass",u(6,ye,((i=c.itemForm.get("warehouse_id"))==null?null:i.invalid)&&(((i=c.itemForm.get("warehouse_id"))==null?null:i.dirty)||((i=c.itemForm.get("warehouse_id"))==null?null:i.touched)))),m(5),d("ngForOf",c.mWarehouses),m(3),d("ngIf",((t=c.itemForm.get("warehouse_id"))==null?null:t.invalid)&&(((t=c.itemForm.get("warehouse_id"))==null?null:t.dirty)||((t=c.itemForm.get("warehouse_id"))==null?null:t.touched))),m(11),d("ngClass",u(8,ye,((s=c.itemForm.get("warehouse_movement_permit_id"))==null?null:s.invalid)&&(((s=c.itemForm.get("warehouse_movement_permit_id"))==null?null:s.dirty)||((s=c.itemForm.get("warehouse_movement_permit_id"))==null?null:s.touched)))),m(5),d("ngForOf",c.mWarehouseMovementPermits),m(3),d("ngIf",((a=c.itemForm.get("warehouse_movement_permit_id"))==null?null:a.invalid)&&(((a=c.itemForm.get("warehouse_movement_permit_id"))==null?null:a.dirty)||((a=c.itemForm.get("warehouse_movement_permit_id"))==null?null:a.touched)))}}function Tn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function In(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Pn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,In,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("trading_method_id"))==null||i.errors==null?null:i.errors.required)}}function Nn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),He("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function Bn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function An(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,Bn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("trading_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}function kn(r,o){if(r&1&&(n(0,"option",24),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Wn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function qn(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,Wn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("buyer_id"))==null||i.errors==null?null:i.errors.required)}}function Ln(r,o){if(r&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",36),e(3,`
                      `),n(4,"div",6),e(5,`
                        `),n(6,"label",45),e(7,"Trading Method:"),l(),e(8,`
                        `),n(9,"select",46),e(10,`
                          `),n(11,"option",9),e(12,"--- Select method ---"),l(),e(13,`
                          `),_(14,Tn,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),_(17,Pn,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                    `),n(21,"div",36),e(22,`
                      `),n(23,"div",6),e(24,`
                        `),n(25,"label",47),e(26,"Trading Movement Permit:"),l(),e(27,`
                        `),n(28,"select",48),e(29,`
                          `),n(30,"option",9),e(31,"--- Select permit ---"),l(),e(32,`
                          `),_(33,Nn,2,4,"option",10),e(34,`
                        `),l(),e(35,`
                        `),_(36,An,4,1,"div",11),e(37,`
                      `),l(),e(38,`
                    `),l(),e(39,`
                    `),n(40,"div",5),e(41,`
                      `),n(42,"div",6),e(43,`
                        `),n(44,"label",49),e(45,"Buyer:"),l(),e(46,`
                        `),n(47,"select",50),e(48,`
                          `),n(49,"option",9),e(50,"--- Select buyer ---"),l(),e(51,`
                          `),_(52,kn,2,3,"option",10),e(53,`
                        `),l(),e(54,`
                        `),_(55,qn,4,1,"div",11),e(56,`
                      `),l(),e(57,`
                    `),l(),e(58,`
                  `),l()),r&2){let i,t,s,a,c,F,S=p();m(9),d("ngClass",u(9,ye,((i=S.itemForm.get("trading_method_id"))==null?null:i.invalid)&&(((i=S.itemForm.get("trading_method_id"))==null?null:i.dirty)||((i=S.itemForm.get("trading_method_id"))==null?null:i.touched)))),m(5),d("ngForOf",S.mTradingMethods),m(3),d("ngIf",((t=S.itemForm.get("trading_method_id"))==null?null:t.invalid)&&(((t=S.itemForm.get("trading_method_id"))==null?null:t.dirty)||((t=S.itemForm.get("trading_method_id"))==null?null:t.touched))),m(11),d("ngClass",u(11,ye,((s=S.itemForm.get("trading_movement_permit_id"))==null?null:s.invalid)&&(((s=S.itemForm.get("trading_movement_permit_id"))==null?null:s.dirty)||((s=S.itemForm.get("trading_movement_permit_id"))==null?null:s.touched)))),m(5),d("ngForOf",S.mTradingMovementPermits),m(3),d("ngIf",((a=S.itemForm.get("trading_movement_permit_id"))==null?null:a.invalid)&&(((a=S.itemForm.get("trading_movement_permit_id"))==null?null:a.dirty)||((a=S.itemForm.get("trading_movement_permit_id"))==null?null:a.touched))),m(11),d("ngClass",u(13,ye,((c=S.itemForm.get("buyer_id"))==null?null:c.invalid)&&(((c=S.itemForm.get("buyer_id"))==null?null:c.dirty)||((c=S.itemForm.get("buyer_id"))==null?null:c.touched)))),m(5),d("ngForOf",S.mBuyers),m(3),d("ngIf",((F=S.itemForm.get("buyer_id"))==null?null:F.invalid)&&(((F=S.itemForm.get("buyer_id"))==null?null:F.dirty)||((F=S.itemForm.get("buyer_id"))==null?null:F.touched)))}}function Hn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function On(r,o){if(r&1&&(n(0,"div",25),e(1,`
                          `),_(2,Hn,2,0,"div",0),e(3,`
                        `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("input_weight").errors)==null?null:i.required)}}var mi=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.mAppContextService=t;this.router=s;this.fb=a;this.mProgress=P(!1);this.mSelectedDeliveries=[];this.mSelectedBatches=[];this.itemForm=this.fb.group({grower_id:["",g.required],stage_id:["",g.required],deliveries:[[]],batches:[[]],moisture_content:["",g.nullValidator],input_weight:["",g.required],coffee_form_id:["",g.nullValidator],factory_id:["",g.nullValidator],miller_id:["",g.nullValidator],mill_movement_permit_id:["",g.nullValidator],warehouse_id:["",g.nullValidator],warehouse_movement_permit_id:["",g.nullValidator],trading_method_id:["",g.nullValidator],buyer_id:["",g.nullValidator],trading_movement_permit_id:["",g.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){this.mProgress.set(!0),o.deliveries=this.mSelectedDeliveries,o.batches=this.mSelectedBatches,this.mCoffeeOperationService.createItem(o).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mGrowers=o.data.dealers,this.mOperationStages=o.data.operation_stages,this.mProcessingMethods=o.data.processing_methods,this.mCoffeeMillers=o.data.coffee_millers,this.mWarehouses=o.data.warehouses,this.mMillMovementPermits=o.data.mill_movement_permits,this.mWarehouseMovementPermits=o.data.warehouse_movement_permits,this.mTradingMethods=o.data.coffee_trading_methods,this.mBuyers=o.data.buyers,this.mTradingMovementPermits=o.data.trading_movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onDealerStageChange(o,i){if(!o||!i)return;this.mSelectedDeliveries=[];let t={dealer_id:o,stage_id:i};this.mProgress.set(!0),this.mCoffeeOperationService.filterBatchesAndDeliveries(t).subscribe({next:s=>{s&&(this.mFactories=s.data.factories,this.mDeliveries=s.data.coffee_deliveries,this.mBatches=s.data.coffee_batches,this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}})}onDeliveryChange(o,i){if(i.target.checked){if(this.mSelectedDeliveries.some(c=>String(c.coffee_form_id)!==String(o.coffee_form_id))){this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedDeliveries[0].coffee_form?.name}`),i.target.checked=!1;return}this.mSelectedDeliveries.some(c=>c.id===o.id)||this.mSelectedDeliveries.push(o)}else this.mSelectedDeliveries=this.mSelectedDeliveries.filter(a=>a.id!==o.id);this.itemForm.patchValue({delivery_id:this.mSelectedDeliveries.map(a=>a.id),coffee_form_id:this.mSelectedDeliveries[0].coffee_form?.id});let s=this.mSelectedDeliveries.reduce((a,c)=>a+Number(c.weight||0),0);this.itemForm.patchValue({input_weight:s})}onBatchChange(o,i){i.target.checked?this.mSelectedBatches.some(a=>a.id===o.id)||this.mSelectedBatches.push(o):this.mSelectedBatches=this.mSelectedBatches.filter(a=>a.id!==o.id);let s=this.mSelectedBatches.reduce((a,c)=>a+Number(c.input_weight||0),0);this.itemForm.patchValue({input_weight:s,coffee_form_id:this.mSelectedBatches[0].coffee_form?.id??null})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(De),y(ee),y(ie))}}static{this.\u0275cmp=N({type:r,selectors:[["app-create"]],standalone:!1,decls:114,vars:23,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","stage_id",1,"col-form-label","required"],["formControlName","stage_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],["class","col-md-12",4,"ngIf"],["class","row",4,"ngIf"],["for","input_weight",1,"col-form-label","required"],["formControlName","input_weight","type","number","readonly","",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],[1,"text-muted"],["class","text-muted",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"ngClass"],[1,"col-md-6"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngClass"],["for","mill_movement_permit_id",1,"col-form-label","required"],["formControlName","mill_movement_permit_id","type","text",1,"form-control",3,"ngClass"],["for","warehouse_id",1,"col-form-label","required"],["formControlName","warehouse_id","type","text",1,"form-control",3,"ngClass"],["for","warehouse_movement_permit_id",1,"col-form-label","required"],["formControlName","warehouse_movement_permit_id","type","text",1,"form-control",3,"ngClass"],["for","trading_method_id",1,"col-form-label","required"],["formControlName","trading_method_id","type","text",1,"form-control",3,"ngClass"],["for","trading_movement_permit_id",1,"col-form-label","required"],["formControlName","trading_movement_permit_id","type","text",1,"form-control",3,"ngClass"],["for","buyer_id",1,"col-form-label","required"],["formControlName","buyer_id","type","text",1,"form-control",3,"ngClass"]],template:function(i,t){if(i&1&&(_(0,Xi,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Grower:"),l(),e(19,`
                `),n(20,"select",8),C("change",function(){let a;return t.onDealerStageChange((a=t.itemForm.get("grower_id"))==null?null:a.value,(a=t.itemForm.get("stage_id"))==null?null:a.value)}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select grower ---"),l(),e(24,`
                  `),_(25,Zi,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),_(28,en,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Stage:"),l(),e(38,`
                `),n(39,"select",13),C("change",function(){let a;return t.onDealerStageChange((a=t.itemForm.get("grower_id"))==null?null:a.value,(a=t.itemForm.get("stage_id"))==null?null:a.value)}),e(40,`
                  `),n(41,"option",9),e(42,"--- Select stage ---"),l(),e(43,`
                  `),_(44,tn,2,3,"option",10),e(45,`
                `),l(),e(46,`
                `),_(47,ln,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`
            `),n(51,"div",5),e(52,`
              `),n(53,"fieldset",14),e(54,`
                `),n(55,"legend",15)(56,"h6",16),e(57,"Operation Booking/Details"),l()(),e(58,`
                  `),e(59,`
                  `),n(60,"div",4),e(61,`
                    `),e(62,`
                    `),_(63,on,13,1,"div",17),e(64,`
                    `),e(65,`
                    `),_(66,dn,13,1,"div",17),e(67,`
                  `),l(),e(68,`
                  `),e(69,`
                  `),_(70,un,21,5,"div",18),e(71,`
                  `),e(72,`
                  `),_(73,xn,40,10,"div",18),e(74,`
                  `),e(75,`
                  `),_(76,wn,40,10,"div",18),e(77,`
                   `),e(78,`
                  `),_(79,Ln,59,15,"div",18),e(80,`
                  `),e(81,`
                  `),n(82,"div",4),e(83,`
                    `),n(84,"div",5),e(85,`
                      `),n(86,"div",6),e(87,`
                        `),n(88,"label",19),e(89,"Total Weight (Kg):"),l(),e(90,`
                        `),M(91,"input",20),e(92,`
                        `),_(93,On,4,1,"div",11),e(94,`
                      `),l(),e(95,`
                    `),l(),e(96,`
                  `),l(),e(97,`
              `),l(),e(98,`
            `),l(),e(99,`
          `),l(),e(100,`

          `),n(101,"div",21),e(102,`
            `),n(103,"button",22),e(104,"Cancel"),l(),e(105,`
            `),n(106,"button",23),e(107,"Submit"),l(),e(108,`
          `),l(),e(109,`

        `),l(),e(110,`

      `),l(),e(111,`
    `),l(),e(112,`
  `),l(),e(113,`
`),l()),i&2){let s,a,c,F,S,R,T,I,D,w;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(17,ye,((s=t.itemForm.get("grower_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("grower_id"))==null?null:s.dirty)||((s=t.itemForm.get("grower_id"))==null?null:s.touched)))),m(5),d("ngForOf",t.mGrowers),m(3),d("ngIf",((a=t.itemForm.get("grower_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("grower_id"))==null?null:a.dirty)||((a=t.itemForm.get("grower_id"))==null?null:a.touched))),m(11),d("ngClass",u(19,ye,((c=t.itemForm.get("stage_id"))==null?null:c.invalid)&&(((c=t.itemForm.get("stage_id"))==null?null:c.dirty)||((c=t.itemForm.get("stage_id"))==null?null:c.touched)))),m(5),d("ngForOf",t.mOperationStages),m(3),d("ngIf",((F=t.itemForm.get("stage_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("stage_id"))==null?null:F.dirty)||((F=t.itemForm.get("stage_id"))==null?null:F.touched))),m(16),d("ngIf",((S=t.itemForm.get("stage_id"))==null?null:S.value)==1),m(3),d("ngIf",((R=t.itemForm.get("stage_id"))==null?null:R.value)!=1),m(4),d("ngIf",((T=t.itemForm.get("stage_id"))==null?null:T.value)==2),m(3),d("ngIf",((I=t.itemForm.get("stage_id"))==null?null:I.value)==3),m(3),d("ngIf",((D=t.itemForm.get("stage_id"))==null?null:D.value)==4),m(3),d("ngIf",((w=t.itemForm.get("stage_id"))==null?null:w.value)==5),m(12),d("ngClass",u(21,ye,t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched))),m(2),d("ngIf",t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched)),m(13),d("disabled",t.itemForm.invalid)}},dependencies:[V,$,B,G,H,A,k,W,q,J,Fe,Me,te,be,Se,z,K,Q,Y,Re],encapsulation:2})}};var Si=r=>({"is-invalid":r});function Rn(r,o){r&1&&M(0,"app-progress")}function Dn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Gn(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),_(2,Dn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("id").errors)==null?null:i.required)}}function jn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Vn(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),_(2,jn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("name").errors)==null?null:i.required)}}function Un(r,o){if(r&1&&(n(0,"option",20),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function zn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Kn(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),_(2,zn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("type_id"))==null||i.errors==null?null:i.errors.required)}}var di=class r{constructor(o,i,t,s,a,c){this.mCoffeeOperationService=o;this.mToastrService=i;this.mAppContextService=t;this.router=s;this.fb=a;this.route=c;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({id:["",g.required],name:["",g.required],type_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let i={id:this.item.id,name:o.name,type_id:o.type_id};this.mProgress.set(!0),this.mCoffeeOperationService.updateItem(i).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mRoleTypes=o.data.role_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(De),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-edit"]],standalone:!1,decls:72,vars:19,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","id",1,"col-form-label","required"],["formControlName","id","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(i,t){if(i&1&&(_(0,Rn,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Id:"),l(),e(19,`
                `),n(20,"input",8),h("ngModelChange",function(a){return v(t.item.id,a)||(t.item.id=a),a}),l(),e(21,`
                `),_(22,Gn,4,1,"div",9),e(23,`
              `),l(),e(24,`
            `),l(),e(25,`
            `),n(26,"div",5),e(27,`
              `),n(28,"div",6),e(29,`
                `),n(30,"label",10),e(31,"Name:"),l(),e(32,`
                `),n(33,"input",11),h("ngModelChange",function(a){return v(t.item.name,a)||(t.item.name=a),a}),l(),e(34,`
                `),_(35,Vn,4,1,"div",9),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
            `),n(39,"div",5),e(40,`
              `),n(41,"div",6),e(42,`
                `),n(43,"label",12),e(44,"Type:"),l(),e(45,`
                `),n(46,"select",13),h("ngModelChange",function(a){return v(t.item.type_id,a)||(t.item.type_id=a),a}),e(47,`
                  `),n(48,"option",14),e(49,"--- Select type ---"),l(),e(50,`
                  `),_(51,Un,2,3,"option",15),e(52,`
                `),l(),e(53,`
                `),_(54,Kn,4,1,"div",9),e(55,`
              `),l(),e(56,`
            `),l(),e(57,`
          `),l(),e(58,`

          `),n(59,"div",16),e(60,`
            `),n(61,"button",17),e(62,"Cancel"),l(),e(63,`
            `),n(64,"button",18),e(65,"Submit"),l(),e(66,`
          `),l(),e(67,`

        `),l(),e(68,`

      `),l(),e(69,`
    `),l(),e(70,`
  `),l(),e(71,`
`),l()),i&2){let s,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.id),d("ngClass",u(13,Si,t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched))),m(2),d("ngIf",t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched)),m(11),f("ngModel",t.item.name),d("ngClass",u(15,Si,t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched))),m(2),d("ngIf",t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched)),m(11),f("ngModel",t.item.type_id),d("ngClass",u(17,Si,((s=t.itemForm.get("type_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("type_id"))==null?null:s.dirty)||((s=t.itemForm.get("type_id"))==null?null:s.touched)))),m(5),d("ngForOf",t.mRoleTypes),m(3),d("ngIf",((a=t.itemForm.get("type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("type_id"))==null?null:a.dirty)||((a=t.itemForm.get("type_id"))==null?null:a.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[V,$,B,G,H,A,k,W,q,J,Fe,Me,te,be,Se,z,K,Q,Y],encapsulation:2})}};var Ui=Ji(Yi());var Jn=r=>({"is-invalid":r}),Yn=(r,o,i,t,s)=>({"chip-dark":r,"chip-warning":o,"chip-info":i,"chip-secondary":t,"chip-success":s}),Qn=(r,o)=>({"bg-warning":r,"bg-success":o}),Xn=()=>[1],Zn=(r,o)=>({active:r,disabled:o});function $n(r,o){r&1&&M(0,"app-progress")}function el(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function tl(r,o){if(r&1&&(n(0,"div",16),e(1,`
                  `),_(2,el,2,0,"div",1),e(3,`
                `),l()),r&2){let i=p();m(2),d("ngIf",i.search_term.errors==null?null:i.search_term.errors.required)}}function il(r,o){if(r&1){let i=Pe();n(0,"button",31),C("click",function(){fe(i);let s=p().$implicit,a=p(2);return ve(a.onDelete(s))}),M(1,"i",32),l()}}function nl(r,o){if(r&1&&(n(0,"tr"),e(1,`
                `),n(2,"td"),e(3),Ce(4,"number"),l(),e(5,`
                `),n(6,"td")(7,"a",22),e(8),l()(),e(9,`
                `),n(10,"td")(11,"span",23),e(12),l()(),e(13,`
                `),n(14,"td"),e(15),l(),e(16,`
                `),n(17,"td"),e(18),l(),e(19,`
                `),n(20,"td"),e(21),l(),e(22,`
                `),n(23,"td")(24,"span",24),e(25),l()(),e(26,`
                `),n(27,"td"),e(28),Ce(29,"date"),l(),e(30,`
                `),n(31,"td"),e(32,`
                  `),n(33,"div",25),e(34,`
                    `),n(35,"button",26),M(36,"i",27),l(),e(37,`
                    `),n(38,"button",28),e(39," "),M(40,"i",29),l(),e(41,`
                    `),_(42,il,2,0,"button",30),e(43,`
                  `),l(),e(44,`
                `),l(),e(45,`
              `),l()),r&2){let i=o.$implicit,t=o.index,s=p(2);m(3),j("",Oe(4,19,s.mPageFrom+t),"."),m(4),d("routerLink",ii("/coffee-operations/show/",i.id)),m(),b(i.operation_number),m(3),d("ngClass",wi(23,Yn,i.stage_id==1,i.stage_id==2,i.stage_id==3,i.stage_id==4,i.stage_id==5)),m(),b(i.stage==null?null:i.stage.name),m(3),b(i.grower==null?null:i.grower.name),m(3),b(i.traceability_mark),m(3),b(i.coffee_form==null?null:i.coffee_form.name),m(3),d("routerLink",ii("/coffee-operations/process/",i.id))("ngClass",xi(29,Qn,(i.batch==null?null:i.batch.status_id)==1,(i.batch==null?null:i.batch.status_id)==2)),m(),b(i.batch==null||i.batch.status==null?null:i.batch.status.name),m(3),b(Oe(29,21,i.created_at)),m(7),d("routerLink",ii("/coffee-operations/show/",i.id)),m(3),d("routerLink",ii("/coffee-operations/edit/",i.id)),m(4),d("ngIf",s.mAppContextService.hasRoles(Ei(32,Xn)))}}function ll(r,o){if(r&1&&(n(0,"div",17),e(1,`
          `),n(2,"table",18),e(3,`
            `),n(4,"thead",19),e(5,`
              `),n(6,"tr"),e(7,`
                `),n(8,"th",20),e(9,"#"),l(),e(10,`
                `),n(11,"th",20),e(12,"Batch No."),l(),e(13,`
                `),n(14,"th",20),e(15,"Stage"),l(),e(16,`
                `),n(17,"th",20),e(18,"Grower"),l(),e(19,`
                `),n(20,"th",20),e(21,"Traceability Mark"),l(),e(22,`
                `),n(23,"th",20),e(24,"Form"),l(),e(25,`
                `),n(26,"th",20),e(27,"Status"),l(),e(28,`
                `),n(29,"th",20),e(30,"Created"),l(),e(31,`
                `),n(32,"th",20),e(33,"Action"),l(),e(34,`
              `),l(),e(35,`
            `),l(),e(36,`
            `),n(37,"tbody"),e(38,`
              `),_(39,nl,46,33,"tr",21),e(40,`
            `),l(),e(41,`
          `),l(),e(42,`
        `),l()),r&2){let i=p();m(39),d("ngForOf",i.mTransactions)}}function rl(r,o){if(r&1){let i=Pe();n(0,"li",35),e(1,`
              `),n(2,"a",36),C("click",function(){let s=fe(i).$implicit,a=p(2);return ve(a.onChangePage(s.url))}),l(),e(3,`
            `),l()}if(r&2){let i=o.$implicit;d("ngClass",xi(2,Zn,i.active,!i.url)),m(2),d("innerHTML",i.label,Fi)}}function ol(r,o){if(r&1&&(n(0,"div"),e(1,`
          `),n(2,"ul",33),e(3,`
            `),_(4,rl,4,5,"li",34),e(5,`
          `),l(),e(6,`
        `),l()),r&2){let i=p();m(4),d("ngForOf",i.links)}}function al(r,o){r&1&&(e(0,`
          `),n(1,"p",37),e(2,"No items"),l(),e(3,`
        `))}var _i=class r{constructor(o,i,t){this.mCoffeeOperationService=o;this.mToastrService=i;this.mAppContextService=t;this.mTransactions={};this.links=[];this.mProgress=P(!1)}ngOnInit(){this.index(),this.search_term=new ji("",g.required),this.itemForm=new Gi({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeOperationService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mTransactions=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mCoffeeOperationService.paginateItems(o).subscribe({next:i=>{i&&(this.mPageFrom=i.from,this.mTransactions=i.data,this.links=i.links,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onDelete(o){Ui.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.traceability_mark+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeOperationService.deleteItem(o).subscribe({next:s=>{s&&(this.mTransactions=this.mTransactions.filter(a=>a.id!==o.id),this.mToastrService.warning(s.message),this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:i=>{i&&(this.mTransactions=i.salutations,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:i=>{i&&(this.mTransactions=i.data,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(De))}}static{this.\u0275cmp=N({type:r,selectors:[["app-index"]],standalone:!1,decls:54,vars:10,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-operations/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm",3,"disabled"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"chip","chip-sm",3,"ngClass"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(i,t){if(i&1&&(_(0,$n,1,0,"app-progress",1),n(1,"c-row"),e(2,`
  `),n(3,"c-col",2),e(4,`
    `),n(5,"c-card",3),e(6,`
      `),n(7,"c-card-header"),e(8,`
        `),n(9,"div",4),e(10,`
          `),n(11,"div",5),e(12,`
            `),n(13,"a",6),e(14,`
              `),M(15,"i",7),e(16,` Add
            `),l(),e(17,`
          `),l(),e(18,`
          `),n(19,"div"),e(20,`
            `),n(21,"form",8),C("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),n(23,"div",9),e(24,`
                `),M(25,"input",10),e(26,`
                `),n(27,"div",11),e(28,`
                  `),n(29,"button",12),e(30,`
                    `),M(31,"i",13),e(32,`
                  `),l(),e(33,`
                `),l(),e(34,`
                `),_(35,tl,4,1,"div",14),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
          `),l(),e(39,`
        `),l(),e(40,`
      `),l(),e(41,`
      `),n(42,"c-card-body"),e(43,`

        `),_(44,ll,43,1,"div",15),e(45,`

        `),_(46,ol,7,1,"div",1),e(47,`

        `),_(48,al,4,0,"ng-template",null,0,ni),e(50,`

      `),l(),e(51,`
    `),l(),e(52,`
  `),l(),e(53,`
`),l()),i&2){let s=$t(49);d("ngIf",t.mProgress()),m(21),d("formGroup",t.itemForm),m(4),d("ngClass",u(8,Jn,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(4),d("disabled",t.itemForm.invalid),m(6),d("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),d("ngIf",t.mTransactions.length>0)("ngIfElse",s),m(2),d("ngIf",t.links)}},dependencies:[V,$,B,G,H,A,k,Ai,W,q,Oi,Hi,J,te,z,K,Q,Y,Pi,Re],encapsulation:2})}};var zi=r=>({$implicit:r});function ml(r,o){r&1&&M(0,"app-progress")}function dl(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),b(i.item.traceability_mark)}}function _l(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),b(i.item.grower==null?null:i.item.grower.name)}}function sl(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),b(i.item.stage==null?null:i.item.stage.name)}}function pl(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),j("",i.item.input_weight," kg")}}function ul(r,o){r&1&&(ei(0),e(1,`
                  `),ti())}function gl(r,o){if(r&1&&(ei(0),e(1,`
                  `),_(2,ul,2,0,"ng-container",18),e(3,`
                `),ti()),r&2){let i=o.ngIf;p();let t=$t(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,zi,i))}}function cl(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),j("Grade: ",i.grade)}}function fl(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),He("",i.coffee_form==null?null:i.coffee_form.name,"  | Weight: ",i.input_weight," kg")}}function vl(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),j("| Moisture: ",i.moisture_content,"%")}}function hl(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),He("Plot: ",i.plot.size," ha(",i.weight," kg)")}}function yl(r,o){if(r&1&&(n(0,"td"),e(1,`
                                    `),n(2,"div",21),e(3),l(),e(4,`
                                    `),n(5,"div",17),e(6,`
                                      `),_(7,hl,2,2,"small",2),e(8,`
                                    `),l(),e(9,`
                                  `),l()),r&2){let i=o.$implicit;m(3),j(" ",i.delivery_number),m(4),d("ngIf",i.plot)}}function xl(r,o){if(r&1&&(n(0,"tr"),e(1,`
                          `),n(2,"td"),e(3,`
                            `),n(4,"table",22),e(5,`
                              `),n(6,"tbody"),e(7,`
                                `),n(8,"tr"),e(9,`
                                  `),_(10,yl,10,2,"td",23),e(11,`
                                `),l(),e(12,`
                              `),l(),e(13,`
                            `),l(),e(14,`
                          `),l(),e(15,`
                        `),l()),r&2){let i=p().$implicit;m(10),d("ngForOf",i.deliveries)}}function Cl(r,o){r&1&&(ei(0),e(1,`
                              `),ti())}function bl(r,o){if(r&1&&(ei(0),e(1,`
                              `),_(2,Cl,2,0,"ng-container",18),e(3,`
                            `),ti()),r&2){let i=o.$implicit;p(3);let t=$t(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,zi,i))}}function Sl(r,o){if(r&1&&(n(0,"tr"),e(1,`
                          `),n(2,"td"),e(3,`
                            `),_(4,bl,4,4,"ng-container",23),e(5,`
                          `),l(),e(6,`
                        `),l()),r&2){let i=p().$implicit;m(4),d("ngForOf",i.parent_batches)}}function Fl(r,o){if(r&1&&(e(0,`
                  `),n(1,"div",19),e(2,`
                    `),n(3,"table",20),e(4,`
                      `),n(5,"tbody"),e(6,`
                        `),e(7,`
                        `),n(8,"tr"),e(9,`
                          `),n(10,"td"),e(11,`
                            `),n(12,"div",21),e(13),l(),e(14,`
                            `),n(15,"div",17),e(16,`
                              `),_(17,cl,2,1,"small",2),e(18,`
                              `),_(19,fl,2,2,"small",2),e(20,`
                              `),_(21,vl,2,1,"small",2),e(22,`
                            `),l(),e(23,`
                          `),l(),e(24,`
                        `),l(),e(25,`
                        `),e(26,`
                        `),_(27,xl,16,1,"tr",2),e(28,`
                        `),e(29,`
                        `),_(30,Sl,7,1,"tr",2),e(31,`
                      `),l(),e(32,`
                    `),l(),e(33,`
                  `),l(),e(34,`
                `)),r&2){let i=o.$implicit;m(13),j(`
                              `,i.batch_number,`
                            `),m(4),d("ngIf",i.grade),m(2),d("ngIf",i.input_weight),m(2),d("ngIf",i.moisture_content),m(6),d("ngIf",i.deliveries==null?null:i.deliveries.length),m(3),d("ngIf",i.parent_batches==null?null:i.parent_batches.length)}}function Ml(r,o){r&1&&(e(0,`
                  `),n(1,"p",24),e(2,"No items"),l(),e(3,`
                `))}function El(r,o){if(r&1&&(n(0,"div",17),e(1),Ce(2,"date"),l()),r&2){let i=p();m(),b(Oe(2,1,i.item.created_at))}}function wl(r,o){if(r&1&&(n(0,"div",17),e(1),Ce(2,"date"),l()),r&2){let i=p();m(),b(Oe(2,1,i.item.updated_at))}}var si=class r{constructor(o,i,t,s){this.mCoffeeOperationService=o;this.mToastrService=i;this.mAppContextService=t;this.route=s;this.mProgress=P(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(De),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-show"]],standalone:!1,decls:114,vars:9,consts:[["batchNode",""],["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"fw-bold"],[4,"ngIf","ngIfElse"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],[1,"text-muted"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"table-responsive","mb-3"],[1,"table","table-bordered","table-striped","text-center"],[1,"text-success","fw-bold"],[1,"table","table-bordered","text-center","mb-0"],[4,"ngFor","ngForOf"],[1,"p-5","text-center","text-muted"]],template:function(i,t){if(i&1&&(_(0,ml,1,0,"app-progress",2),n(1,"c-row"),e(2,`
  `),n(3,"c-col",3),e(4,`
    `),n(5,"c-card",4),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div"),e(10,`
          `),n(11,"div",5),e(12,`
            `),n(13,"div",6),e(14,`
              `),n(15,"div",7),e(16,`
                `),n(17,"label",8),e(18,"Traceability Mark:"),l(),e(19,`
                `),_(20,dl,2,1,"div",9),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),n(24,"div",6),e(25,`
              `),n(26,"div",7),e(27,`
                `),n(28,"label",8),e(29,"Grower:"),l(),e(30,`
                `),_(31,_l,2,1,"div",9),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),n(35,"div",6),e(36,`
              `),n(37,"div",7),e(38,`
                `),n(39,"label",8),e(40,"Stage:"),l(),e(41,`
                `),_(42,sl,2,1,"div",9),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),n(46,"div",6),e(47,`
              `),n(48,"div",7),e(49,`
                `),n(50,"label",8),e(51,"Weight:"),l(),e(52,`
                `),_(53,pl,2,1,"div",9),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),e(57,`
            `),n(58,"div",10),e(59,`
              `),n(60,"fieldset",11),e(61,`
                `),n(62,"legend",12),e(63,`
                  `),n(64,"h6",13),e(65,"Traceability"),l(),e(66,`
                `),l(),e(67,`
                `),e(68,`
                `),_(69,gl,4,4,"ng-container",14),e(70,`
                `),e(71,`
                `),_(72,Fl,35,6,"ng-template",null,0,ni),e(74,`
                `),e(75,`
                `),_(76,Ml,4,0,"ng-template",null,1,ni),e(78,`
              `),l(),e(79,`
            `),l(),e(80,`
            `),n(81,"div",6),e(82,`
              `),n(83,"div",7),e(84,`
                `),n(85,"label",8),e(86,"Created At:"),l(),e(87,`
                `),_(88,El,3,3,"div",9),e(89,`
              `),l(),e(90,`
            `),l(),e(91,`
            `),n(92,"div",6),e(93,`
              `),n(94,"div",7),e(95,`
                `),n(96,"label",8),e(97,"Updated At:"),l(),e(98,`
                `),_(99,wl,3,3,"div",9),e(100,`
              `),l(),e(101,`
            `),l(),e(102,`
          `),l(),e(103,`
          `),n(104,"div",15),e(105,`
            `),n(106,"button",16),e(107,"Cancel"),l(),e(108,`
          `),l(),e(109,`
        `),l(),e(110,`

      `),l(),e(111,`
    `),l(),e(112,`
  `),l(),e(113,`
`),l()),i&2){let s=$t(77);d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.grower),m(11),d("ngIf",t.item.stage),m(11),d("ngIf",t.item.input_weight),m(16),d("ngIf",t.item.batch)("ngIfElse",s),m(19),d("ngIf",t.item.created_at),m(11),d("ngIf",t.item.updated_at)}},dependencies:[$,B,Ii,G,H,A,k,W,q,Re],encapsulation:2})}};var Tl=r=>({"is-invalid":r});function Il(r,o){r&1&&M(0,"app-progress")}function Pl(r,o){if(r&1&&(n(0,"option",15),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Nl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Bl(r,o){if(r&1&&(n(0,"div",16),e(1,`
                  `),_(2,Nl,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("harvest_season_id"))==null||i.errors==null?null:i.errors.required)}}var pi=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.router=t;this.fb=s;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({harvest_season_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.aggregationItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mCoffeeHarvestSeasons=o.data.coffee_harvest_seasons,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-aggregation"]],standalone:!1,decls:46,vars:9,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","harvest_season_id",1,"col-form-label","required"],["formControlName","harvest_season_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(_(0,Il,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Harvest Seasons:"),l(),e(19,`
                `),n(20,"select",8),h("ngModelChange",function(a){return v(t.item.batch.harvest_season_id,a)||(t.item.batch.harvest_season_id=a),a}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select season ---"),l(),e(24,`
                  `),_(25,Pl,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),_(28,Bl,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
          `),l(),e(32,`
          `),n(33,"div",12),e(34,`
            `),n(35,"button",13),e(36,"Cancel"),l(),e(37,`
            `),n(38,"button",14),e(39,"Submit"),l(),e(40,`
          `),l(),e(41,`
        `),l(),e(42,`

      `),l(),e(43,`
    `),l(),e(44,`
  `),l(),e(45,`
`),l()),i&2){let s,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.batch.harvest_season_id),d("ngClass",u(7,Tl,((s=t.itemForm.get("harvest_season_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("harvest_season_id"))==null?null:s.dirty)||((s=t.itemForm.get("harvest_season_id"))==null?null:s.touched)))),m(5),d("ngForOf",t.mCoffeeHarvestSeasons),m(3),d("ngIf",((a=t.itemForm.get("harvest_season_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("harvest_season_id"))==null?null:a.dirty)||((a=t.itemForm.get("harvest_season_id"))==null?null:a.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[V,$,B,G,H,A,k,W,q,J,Fe,Me,Se,z,K,Q,Y],encapsulation:2})}};var x=r=>({"is-invalid":r}),kl=(r,o)=>i=>{let t=fe(o).$implicit;return ve(i.id===t.id)};function Wl(r,o){r&1&&M(0,"app-progress")}function ql(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Ll(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Hl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),_(2,Ll,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("milling_type_id"))==null||i.errors==null?null:i.errors.required)}}function Ol(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Rl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Dl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),_(2,Rl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("miller_id"))==null||i.errors==null?null:i.errors.required)}}function Gl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function jl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),_(2,Gl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("outturn_number").errors)==null?null:i.required)}}function Vl(r,o){if(r&1&&(n(0,"span",86),e(1),l()),r&2){let i=p().$implicit;m(),j("(",i.user==null?null:i.user.name,")")}}function Ul(r,o){if(r&1){let i=Pe();n(0,"div",82),e(1,`
                        `),n(2,"input",83),C("change",function(s){let a=fe(i).$implicit,c=p(2);return ve(c.onBatchChange(a,s))}),l(),e(3,`
                        `),n(4,"label",84),e(5),_(6,Vl,2,1,"span",85),l(),e(7,`
                      `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","batch_"+i.id)("checked",t.mSelectedBatches.some(oi(5,kl,o))),m(2),d("for","batch_"+i.id),m(),j("",i.batch_number," "),m(),d("ngIf",i.user)}}function zl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Kl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                      `),_(2,zl,2,0,"div",0),e(3,`
                    `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("bulk_outturn_number").errors)==null?null:i.required)}}function Jl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Yl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                      `),_(2,Jl,2,0,"div",0),e(3,`
                    `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("bulk_milling_consent").errors)==null?null:i.required)}}function Ql(r,o){if(r&1){let i=Pe();n(0,"div",74),e(1,`
                `),n(2,"div",14),e(3,`
                  `),n(4,"div",6),e(5,`
                    `),n(6,"label",75),e(7,"Bulking Coffee Batches:"),l(),e(8,`
                    `),n(9,"div",76),e(10,`
                      `),_(11,Ul,8,6,"div",77),e(12,`
                    `),l(),e(13,`
                  `),l(),e(14,`
                `),l(),e(15,`
                `),n(16,"div",5),e(17,`
                  `),n(18,"div",6),e(19,`
                    `),n(20,"label",78),e(21,"Bulk Outurn Number:"),l(),e(22,`
                    `),n(23,"input",79),h("ngModelChange",function(s){fe(i);let a=p();return v(a.item.batch.bulk_outturn_number,s)||(a.item.batch.bulk_outturn_number=s),ve(s)}),l(),e(24,`
                    `),_(25,Kl,4,1,"div",11),e(26,`
                  `),l(),e(27,`
                `),l(),e(28,`
                `),n(29,"div",5),e(30,`
                  `),n(31,"div",6),e(32,`
                    `),n(33,"label",80),e(34,"Bulk Milling Consent (Evidence):"),l(),e(35,`
                    `),n(36,"input",81),h("ngModelChange",function(s){fe(i);let a=p();return v(a.item.batch.bulk_milling_consent,s)||(a.item.batch.bulk_milling_consent=s),ve(s)}),C("change",function(s){fe(i);let a=p();return ve(a.onMillingConsentChange(s))}),l(),e(37,`
                    `),_(38,Yl,4,1,"div",11),e(39,`
                  `),l(),e(40,`
                `),l(),e(41,`
              `),l()}if(r&2){let i=p();m(11),d("ngForOf",i.mBatches),m(12),f("ngModel",i.item.batch.bulk_outturn_number),d("ngClass",u(7,x,i.itemForm.get("bulk_outturn_number").invalid&&(i.itemForm.get("bulk_outturn_number").dirty||i.itemForm.get("bulk_outturn_number").touched))),m(2),d("ngIf",i.itemForm.get("bulk_outturn_number").invalid&&(i.itemForm.get("bulk_outturn_number").dirty||i.itemForm.get("bulk_outturn_number").touched)),m(11),f("ngModel",i.item.batch.bulk_milling_consent),d("ngClass",u(9,x,i.itemForm.get("bulk_milling_consent").invalid&&(i.itemForm.get("bulk_milling_consent").dirty||i.itemForm.get("bulk_milling_consent").touched))),m(2),d("ngIf",i.itemForm.get("bulk_milling_consent").invalid&&(i.itemForm.get("bulk_milling_consent").dirty||i.itemForm.get("bulk_milling_consent").touched))}}function Xl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Zl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Xl,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_total_weight"))==null||i.errors==null?null:i.errors.required)}}function $l(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function er(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,$l,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_total_weight"))==null||i.errors==null?null:i.errors.required)}}function tr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ir(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,tr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_total_weight"))==null||i.errors==null?null:i.errors.required)}}function nr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function lr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,nr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function rr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function or(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,rr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_total_weight"))==null||i.errors==null?null:i.errors.required)}}function ar(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function mr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,ar,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function dr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function _r(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,dr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_total_weight"))==null||i.errors==null?null:i.errors.required)}}function sr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function pr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,sr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function ur(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function gr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,ur,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_weight_milled"))==null||i.errors==null?null:i.errors.required)}}function cr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function fr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,cr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function vr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function hr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,vr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function yr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function xr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,yr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Cr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function br(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Cr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Sr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Fr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Sr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Mr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Er(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Mr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function wr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Tr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,wr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Ir(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Pr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Ir,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Nr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Br(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Nr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_percentage_of_total_milled"))==null||i.errors==null?null:i.errors.required)}}function Ar(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function kr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Ar,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_bags"))==null||i.errors==null?null:i.errors.required)}}function Wr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function qr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Wr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_bags"))==null||i.errors==null?null:i.errors.required)}}function Lr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Hr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Lr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_bags"))==null||i.errors==null?null:i.errors.required)}}function Or(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Rr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Or,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_bags"))==null||i.errors==null?null:i.errors.required)}}function Dr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Gr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Dr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_bags"))==null||i.errors==null?null:i.errors.required)}}function jr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Vr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,jr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_bags"))==null||i.errors==null?null:i.errors.required)}}function Ur(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function zr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Ur,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_bags"))==null||i.errors==null?null:i.errors.required)}}function Kr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Jr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Kr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_bags"))==null||i.errors==null?null:i.errors.required)}}function Yr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Qr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Yr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_bags_milled"))==null||i.errors==null?null:i.errors.required)}}function Xr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Zr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Xr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_pockets"))==null||i.errors==null?null:i.errors.required)}}function $r(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function eo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,$r,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_pockets"))==null||i.errors==null?null:i.errors.required)}}function to(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function io(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,to,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_pockets"))==null||i.errors==null?null:i.errors.required)}}function no(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function lo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,no,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_pockets"))==null||i.errors==null?null:i.errors.required)}}function ro(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function oo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,ro,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_pockets"))==null||i.errors==null?null:i.errors.required)}}function ao(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function mo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,ao,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_pockets"))==null||i.errors==null?null:i.errors.required)}}function _o(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function so(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,_o,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_pockets"))==null||i.errors==null?null:i.errors.required)}}function po(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function uo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,po,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_pockets"))==null||i.errors==null?null:i.errors.required)}}function go(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function co(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,go,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_pockets_milled"))==null||i.errors==null?null:i.errors.required)}}function fo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function vo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ho(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,vo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_class_id"))==null||i.errors==null?null:i.errors.required)}}function yo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function xo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Co(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,xo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_class_id"))==null||i.errors==null?null:i.errors.required)}}function bo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function So(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Fo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,So,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_class_id"))==null||i.errors==null?null:i.errors.required)}}function Mo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Eo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function wo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Eo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_class_id"))==null||i.errors==null?null:i.errors.required)}}function To(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Io(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Po(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Io,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_class_id"))==null||i.errors==null?null:i.errors.required)}}function No(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Bo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ao(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Bo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_class_id"))==null||i.errors==null?null:i.errors.required)}}function ko(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Wo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function qo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Wo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_class_id"))==null||i.errors==null?null:i.errors.required)}}function Lo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Ho(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Oo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),_(2,Ho,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_class_id"))==null||i.errors==null?null:i.errors.required)}}function Ro(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Do(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),_(2,Ro,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("milled_at").errors)==null?null:i.required)}}var ui=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.router=t;this.fb=s;this.route=a;this.mProgress=P(!1);this.item={};this.mSelectedBatches=[];this.itemForm=this.fb.group({miller_id:["",g.required],milling_type_id:["",g.required],outturn_number:["",g.required],batches:[[]],bulk_outturn_number:["",g.nullValidator],bulk_milling_consent:["",g.nullValidator],AA_total_weight:["",g.required],AB_total_weight:["",g.required],PB_total_weight:["",g.required],MH_total_weight:["",g.required],ML_total_weight:["",g.required],NH_total_weight:["",g.required],NL_total_weight:["",g.required],RH_total_weight:["",g.required],total_weight_milled:["",g.required],AA_bags:["",g.required],AB_bags:["",g.required],PB_bags:["",g.required],MH_bags:["",g.required],ML_bags:["",g.required],NH_bags:["",g.required],NL_bags:["",g.required],RH_bags:["",g.required],total_bags_milled:["",g.required],AA_pockets:["",g.required],AB_pockets:["",g.required],PB_pockets:["",g.required],MH_pockets:["",g.required],ML_pockets:["",g.required],NH_pockets:["",g.required],NL_pockets:["",g.required],RH_pockets:["",g.required],total_pockets_milled:["",g.required],AA_percentage_of_total:["",g.required],AB_percentage_of_total:["",g.required],PB_percentage_of_total:["",g.required],MH_percentage_of_total:["",g.required],ML_percentage_of_total:["",g.required],NH_percentage_of_total:["",g.required],NL_percentage_of_total:["",g.required],RH_percentage_of_total:["",g.required],total_percentage_of_total_milled:["",g.required],AA_class_id:["",g.required],AB_class_id:["",g.required],PB_class_id:["",g.required],MH_class_id:["",g.required],ML_class_id:["",g.required],NH_class_id:["",g.required],NL_class_id:["",g.required],RH_class_id:["",g.required],milled_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let i=new FormData;i.append("milling_type_id",o.milling_type_id),i.append("miller_id",o.miller_id),i.append("outturn_number",o.outturn_number),i.append("milled_at",o.milled_at),i.append("batches",JSON.stringify(this.mSelectedBatches)),i.append("bulk_outturn_number",o.bulk_outturn_number),this.bulk_milling_consent_file?i.append("bulk_milling_consent",this.bulk_milling_consent_file):i.append("bulk_milling_consent",""),i.append("AA_total_weight",o.AA_total_weight),i.append("AB_total_weight",o.AB_total_weight),i.append("PB_total_weight",o.PB_total_weight),i.append("MH_total_weight",o.MH_total_weight),i.append("ML_total_weight",o.ML_total_weight),i.append("NH_total_weight",o.NH_total_weight),i.append("NL_total_weight",o.NL_total_weight),i.append("RH_total_weight",o.RH_total_weight),i.append("total_weight_milled",o.total_weight_milled),i.append("AA_bags",o.AA_bags),i.append("AB_bags",o.AB_bags),i.append("PB_bags",o.PB_bags),i.append("MH_bags",o.MH_bags),i.append("ML_bags",o.ML_bags),i.append("NH_bags",o.NH_bags),i.append("NL_bags",o.NL_bags),i.append("RH_bags",o.RH_bags),i.append("total_bags_milled",o.total_bags_milled),i.append("AA_pockets",o.AA_pockets),i.append("AB_pockets",o.AB_pockets),i.append("PB_pockets",o.PB_pockets),i.append("MH_pockets",o.MH_pockets),i.append("ML_pockets",o.ML_pockets),i.append("NH_pockets",o.NH_pockets),i.append("NL_pockets",o.NL_pockets),i.append("RH_pockets",o.RH_pockets),i.append("total_pockets_milled",o.total_pockets_milled),i.append("AA_percentage_of_total",o.AA_percentage_of_total),i.append("AB_percentage_of_total",o.AB_percentage_of_total),i.append("PB_percentage_of_total",o.PB_percentage_of_total),i.append("MH_percentage_of_total",o.MH_percentage_of_total),i.append("ML_percentage_of_total",o.ML_percentage_of_total),i.append("NH_percentage_of_total",o.NH_percentage_of_total),i.append("NL_percentage_of_total",o.NL_percentage_of_total),i.append("RH_percentage_of_total",o.RH_percentage_of_total),i.append("total_percentage_of_total_milled",o.total_percentage_of_total_milled),i.append("AA_class_id",o.AA_class_id),i.append("AB_class_id",o.AB_class_id),i.append("PB_class_id",o.PB_class_id),i.append("MH_class_id",o.MH_class_id),i.append("ML_class_id",o.ML_class_id),i.append("NH_class_id",o.NH_class_id),i.append("NL_class_id",o.NL_class_id),i.append("RH_class_id",o.RH_class_id),i.append("_method","POST"),this.mProgress.set(!0),this.mCoffeeOperationService.millingItem(i,this.id).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mCoffeeMillers=o.data.coffee_millers,this.mCoffeeMillingTypes=o.data.coffee_milling_types,this.mCoffeeMillingClasses=o.data.coffee_milling_classes,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onMillerAndMillingTypeChange(o,i){if(o==1)return;let t={id:this.item.id,miller_id:i};console.log(t),this.mProgress.set(!0),this.mCoffeeOperationService.filterBulkingMillingBatches(t).subscribe({next:s=>{s.status=="failed"?(this.mToastrService.warning(s.message),this.mBatches=[]):this.mBatches=s,this.mProgress.set(!1)},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}})}onBatchChange(o,i){i.target.checked?this.mSelectedBatches.some(a=>a.id===o.id)||this.mSelectedBatches.push(o):this.mSelectedBatches=this.mSelectedBatches.filter(a=>a.id!==o.id);let s=this.mSelectedBatches.reduce((a,c)=>a+Number(c.input_weight||0),0);this.itemForm.patchValue({input_weight:s,coffee_form_id:this.mSelectedBatches[0].coffee_form?.id??null})}onMillingConsentChange(o){if(o.target.value){let i=o.target.files[0];this.bulk_milling_consent_file=i}}onGradeTotalWeightsChange(o){let i=["AA_total_weight","AB_total_weight","PB_total_weight","MH_total_weight","ML_total_weight","NH_total_weight","NL_total_weight","RH_total_weight"],t=this.itemForm.getRawValue(),s=i.reduce((X,he)=>X+(Number(t[he])||0),0);this.itemForm.patchValue({total_weight_milled:s});let a=this.itemForm.get("AA_total_weight").value,c=this.itemForm.get("AB_total_weight").value,F=this.itemForm.get("PB_total_weight").value,S=this.itemForm.get("MH_total_weight").value,R=this.itemForm.get("ML_total_weight").value,T=this.itemForm.get("NH_total_weight").value,I=this.itemForm.get("NL_total_weight").value,D=this.itemForm.get("RH_total_weight").value,w=this.itemForm.get("total_weight_milled").value;this.itemForm.patchValue({AA_percentage_of_total:a/w*100,AB_percentage_of_total:c/w*100,PB_percentage_of_total:F/w*100,MH_percentage_of_total:S/w*100,ML_percentage_of_total:R/w*100,NH_percentage_of_total:T/w*100,NL_percentage_of_total:I/w*100,RH_percentage_of_total:D/w*100,total_percentage_of_total_milled:w/w*100,AA_bags:Math.floor(a/60),AB_bags:Math.floor(c/60),PB_bags:Math.floor(F/60),MH_bags:Math.floor(S/60),ML_bags:Math.floor(R/60),NH_bags:Math.floor(T/60),NL_bags:Math.floor(I/60),RH_bags:Math.floor(D/60),total_bags_milled:Math.floor(a/60)+Math.floor(c/60)+Math.floor(F/60)+Math.floor(S/60)+Math.floor(R/60)+Math.floor(T/60)+Math.floor(I/60)+Math.floor(D/60),AA_pockets:a%60,AB_pockets:c%60,PB_pockets:F%60,MH_pockets:S%60,ML_pockets:R%60,NH_pockets:T%60,NL_pockets:I%60,RH_pockets:D%60,total_pockets_milled:a%60+c%60+F%60+S%60+R%60+T%60+I%60+D%60})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-milling"]],standalone:!1,decls:535,vars:254,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","milling_type_id",1,"col-form-label","required"],["formControlName","milling_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","outturn_number",1,"col-form-label","required"],["formControlName","outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","col-md-12 row",4,"ngIf"],["for","total_milled_weight",1,"col-form-label","required"],[1,"table-responsive"],[1,"table","table-striped"],["scope","col"],["scope","row"],["formControlName","AA_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","PB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","MH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","ML_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NL_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","RH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","total_weight_milled","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AA_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_percentage_of_total_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_bags_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_pockets_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","milled_at",1,"col-form-label","required"],["formControlName","milled_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-12","row"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],["for","bulk_outturn_number",1,"col-form-label","required"],["formControlName","bulk_outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","bulk_milling_consent",1,"col-form-label","required"],["formControlName","bulk_milling_consent","type","file",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],["class","text-muted",4,"ngIf"],[1,"text-muted"]],template:function(i,t){if(i&1&&(_(0,Wl,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),n(11,"div",4),e(12,`
              `),n(13,"div",5),e(14,`
                `),n(15,"div",6),e(16,`
                  `),n(17,"label",7),e(18,"Milling Type:"),l(),e(19,`
                  `),n(20,"select",8),h("ngModelChange",function(a){return v(t.item.batch.milling_type_id,a)||(t.item.batch.milling_type_id=a),a}),C("change",function(){let a;return t.onMillerAndMillingTypeChange((a=t.itemForm.get("milling_type_id"))==null?null:a.value,(a=t.itemForm.get("miller_id"))==null?null:a.value)}),e(21,`
                    `),n(22,"option",9),e(23,"--- Select type ---"),l(),e(24,`
                    `),_(25,ql,2,3,"option",10),e(26,`
                  `),l(),e(27,`
                  `),_(28,Hl,4,1,"div",11),e(29,`
                `),l(),e(30,`
              `),l(),e(31,`
              `),n(32,"div",5),e(33,`
                `),n(34,"div",6),e(35,`
                  `),n(36,"label",12),e(37,"Registered Miller:"),l(),e(38,`
                  `),n(39,"select",13),h("ngModelChange",function(a){return v(t.item.batch.miller_id,a)||(t.item.batch.miller_id=a),a}),C("change",function(){let a;return t.onMillerAndMillingTypeChange((a=t.itemForm.get("milling_type_id"))==null?null:a.value,(a=t.itemForm.get("miller_id"))==null?null:a.value)}),e(40,`
                    `),n(41,"option",9),e(42,"--- Select miller ---"),l(),e(43,`
                    `),_(44,Ol,2,3,"option",10),e(45,`
                  `),l(),e(46,`
                  `),_(47,Dl,4,1,"div",11),e(48,`
                `),l(),e(49,`
              `),l(),e(50,`
              `),n(51,"div",14),e(52,`
                `),n(53,"div",6),e(54,`
                  `),n(55,"label",15),e(56,"Outurn Number:"),l(),e(57,`
                  `),n(58,"input",16),h("ngModelChange",function(a){return v(t.item.batch.outturn_number,a)||(t.item.batch.outturn_number=a),a}),l(),e(59,`
                  `),_(60,jl,4,1,"div",11),e(61,`
                `),l(),e(62,`
              `),l(),e(63,`
              `),_(64,Ql,42,11,"div",17),e(65,`
              `),n(66,"div",14),e(67,`
                `),n(68,"div",6),e(69,`
                  `),n(70,"label",18),e(71,"Coffee Grades:"),l(),e(72,`
                  `),n(73,"div",19),e(74,`
                    `),n(75,"table",20),e(76,`
                      `),n(77,"thead"),e(78,`
                        `),n(79,"tr"),e(80,`
                          `),n(81,"th",21),e(82,"GRADE"),l(),e(83,`
                          `),n(84,"th",21),e(85,"AA"),l(),e(86,`
                          `),n(87,"th",21),e(88,"AB"),l(),e(89,`
                          `),n(90,"th",21),e(91,"PB"),l(),e(92,`
                          `),n(93,"th",21),e(94,"MH"),l(),e(95,`
                          `),n(96,"th",21),e(97,"ML"),l(),e(98,`
                          `),n(99,"th",21),e(100,"NH"),l(),e(101,`
                          `),n(102,"th",21),e(103,"NL"),l(),e(104,`
                          `),n(105,"th",21),e(106,"RH"),l(),e(107,`
                          `),n(108,"th",21),e(109,"TOTAL"),l(),e(110,`
                        `),l(),e(111,`
                      `),l(),e(112,`
                      `),n(113,"tbody"),e(114,`
                        `),n(115,"tr"),e(116,`
                          `),n(117,"th",22),e(118,"Weight (Kg)"),l(),e(119,`
                          `),n(120,"td"),e(121,`
                            `),n(122,"input",23),h("ngModelChange",function(a){return v(t.item.batch.AA_total_weight,a)||(t.item.batch.AA_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(123,`
                            `),_(124,Zl,4,1,"div",11),e(125,`
                          `),l(),e(126,`
                          `),n(127,"td"),e(128,`
                            `),n(129,"input",24),h("ngModelChange",function(a){return v(t.item.batch.AB_total_weight,a)||(t.item.batch.AB_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(130,`
                            `),_(131,er,4,1,"div",11),e(132,`
                          `),l(),e(133,`
                          `),n(134,"td"),e(135,`
                            `),n(136,"input",25),h("ngModelChange",function(a){return v(t.item.batch.PB_total_weight,a)||(t.item.batch.PB_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(137,`
                            `),_(138,ir,4,1,"div",11),e(139,`
                          `),l(),e(140,`
                          `),n(141,"td"),e(142,`
                            `),n(143,"input",26),h("ngModelChange",function(a){return v(t.item.batch.MH_total_weight,a)||(t.item.batch.MH_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(144,`
                            `),_(145,lr,4,1,"div",11),e(146,`
                          `),l(),e(147,`
                          `),n(148,"td"),e(149,`
                            `),n(150,"input",27),h("ngModelChange",function(a){return v(t.item.batch.ML_total_weight,a)||(t.item.batch.ML_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(151,`
                            `),_(152,or,4,1,"div",11),e(153,`
                          `),l(),e(154,`
                          `),n(155,"td"),e(156,`
                            `),n(157,"input",28),h("ngModelChange",function(a){return v(t.item.batch.NH_total_weight,a)||(t.item.batch.NH_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(158,`
                            `),_(159,mr,4,1,"div",11),e(160,`
                          `),l(),e(161,`
                          `),n(162,"td"),e(163,`
                            `),n(164,"input",29),h("ngModelChange",function(a){return v(t.item.batch.NL_total_weight,a)||(t.item.batch.NL_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(165,`
                            `),_(166,_r,4,1,"div",11),e(167,`
                          `),l(),e(168,`
                          `),n(169,"td"),e(170,`
                            `),n(171,"input",30),h("ngModelChange",function(a){return v(t.item.batch.RH_total_weight,a)||(t.item.batch.RH_total_weight=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(172,`
                            `),_(173,pr,4,1,"div",11),e(174,`
                          `),l(),e(175,`
                          `),n(176,"td"),e(177,`
                            `),n(178,"input",31),h("ngModelChange",function(a){return v(t.item.batch.total_weight_milled,a)||(t.item.batch.total_weight_milled=a),a}),C("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(179,`
                            `),_(180,gr,4,1,"div",11),e(181,`
                          `),l(),e(182,`
                        `),l(),e(183,`
                        `),n(184,"tr"),e(185,`
                          `),n(186,"th",22),e(187,"% of Total"),l(),e(188,`
                          `),n(189,"td"),e(190,`
                            `),n(191,"input",32),h("ngModelChange",function(a){return v(t.item.batch.AA_percentage_of_total,a)||(t.item.batch.AA_percentage_of_total=a),a}),l(),e(192,`
                            `),_(193,fr,4,1,"div",11),e(194,`
                          `),l(),e(195,`
                          `),n(196,"td"),e(197,`
                            `),n(198,"input",33),h("ngModelChange",function(a){return v(t.item.batch.AB_percentage_of_total,a)||(t.item.batch.AB_percentage_of_total=a),a}),l(),e(199,`
                            `),_(200,hr,4,1,"div",11),e(201,`
                          `),l(),e(202,`
                          `),n(203,"td"),e(204,`
                            `),n(205,"input",34),h("ngModelChange",function(a){return v(t.item.batch.PB_percentage_of_total,a)||(t.item.batch.PB_percentage_of_total=a),a}),l(),e(206,`
                            `),_(207,xr,4,1,"div",11),e(208,`
                          `),l(),e(209,`
                          `),n(210,"td"),e(211,`
                            `),n(212,"input",35),h("ngModelChange",function(a){return v(t.item.batch.MH_percentage_of_total,a)||(t.item.batch.MH_percentage_of_total=a),a}),l(),e(213,`
                            `),_(214,br,4,1,"div",11),e(215,`
                          `),l(),e(216,`
                          `),n(217,"td"),e(218,`
                            `),n(219,"input",36),h("ngModelChange",function(a){return v(t.item.batch.ML_percentage_of_total,a)||(t.item.batch.ML_percentage_of_total=a),a}),l(),e(220,`
                            `),_(221,Fr,4,1,"div",11),e(222,`
                          `),l(),e(223,`
                          `),n(224,"td"),e(225,`
                            `),n(226,"input",37),h("ngModelChange",function(a){return v(t.item.batch.NH_percentage_of_total,a)||(t.item.batch.NH_percentage_of_total=a),a}),l(),e(227,`
                            `),_(228,Er,4,1,"div",11),e(229,`
                          `),l(),e(230,`
                          `),n(231,"td"),e(232,`
                            `),n(233,"input",38),h("ngModelChange",function(a){return v(t.item.batch.NL_percentage_of_total,a)||(t.item.batch.NL_percentage_of_total=a),a}),l(),e(234,`
                            `),_(235,Tr,4,1,"div",11),e(236,`
                          `),l(),e(237,`
                          `),n(238,"td"),e(239,`
                            `),n(240,"input",39),h("ngModelChange",function(a){return v(t.item.batch.RH_percentage_of_total,a)||(t.item.batch.RH_percentage_of_total=a),a}),l(),e(241,`
                            `),_(242,Pr,4,1,"div",11),e(243,`
                          `),l(),e(244,`
                          `),n(245,"td"),e(246,`
                            `),n(247,"input",40),h("ngModelChange",function(a){return v(t.item.batch.total_percentage_of_total_milled,a)||(t.item.batch.total_percentage_of_total_milled=a),a}),l(),e(248,`
                            `),_(249,Br,4,1,"div",11),e(250,`
                          `),l(),e(251,`
                        `),l(),e(252,`
                        `),n(253,"tr"),e(254,`
                          `),n(255,"th",22),e(256,"Bags"),l(),e(257,`
                          `),n(258,"td"),e(259,`
                            `),n(260,"input",41),h("ngModelChange",function(a){return v(t.item.batch.AA_bags,a)||(t.item.batch.AA_bags=a),a}),l(),e(261,`
                            `),_(262,kr,4,1,"div",11),e(263,`
                          `),l(),e(264,`
                          `),n(265,"td"),e(266,`
                            `),n(267,"input",42),h("ngModelChange",function(a){return v(t.item.batch.AB_bags,a)||(t.item.batch.AB_bags=a),a}),l(),e(268,`
                            `),_(269,qr,4,1,"div",11),e(270,`
                          `),l(),e(271,`
                          `),n(272,"td"),e(273,`
                            `),n(274,"input",43),h("ngModelChange",function(a){return v(t.item.batch.PB_bags,a)||(t.item.batch.PB_bags=a),a}),l(),e(275,`
                            `),_(276,Hr,4,1,"div",11),e(277,`
                          `),l(),e(278,`
                          `),n(279,"td"),e(280,`
                            `),n(281,"input",44),h("ngModelChange",function(a){return v(t.item.batch.MH_bags,a)||(t.item.batch.MH_bags=a),a}),l(),e(282,`
                            `),_(283,Rr,4,1,"div",11),e(284,`
                          `),l(),e(285,`
                          `),n(286,"td"),e(287,`
                            `),n(288,"input",45),h("ngModelChange",function(a){return v(t.item.batch.ML_bags,a)||(t.item.batch.ML_bags=a),a}),l(),e(289,`
                            `),_(290,Gr,4,1,"div",11),e(291,`
                          `),l(),e(292,`
                          `),n(293,"td"),e(294,`
                            `),n(295,"input",46),h("ngModelChange",function(a){return v(t.item.batch.NH_bags,a)||(t.item.batch.NH_bags=a),a}),l(),e(296,`
                            `),_(297,Vr,4,1,"div",11),e(298,`
                          `),l(),e(299,`
                          `),n(300,"td"),e(301,`
                            `),n(302,"input",47),h("ngModelChange",function(a){return v(t.item.batch.NL_bags,a)||(t.item.batch.NL_bags=a),a}),l(),e(303,`
                            `),_(304,zr,4,1,"div",11),e(305,`
                          `),l(),e(306,`
                          `),n(307,"td"),e(308,`
                            `),n(309,"input",48),h("ngModelChange",function(a){return v(t.item.batch.RH_bags,a)||(t.item.batch.RH_bags=a),a}),l(),e(310,`
                            `),_(311,Jr,4,1,"div",11),e(312,`
                          `),l(),e(313,`
                          `),n(314,"td"),e(315,`
                            `),n(316,"input",49),h("ngModelChange",function(a){return v(t.item.batch.total_bags_milled,a)||(t.item.batch.total_bags_milled=a),a}),l(),e(317,`
                            `),_(318,Qr,4,1,"div",11),e(319,`
                          `),l(),e(320,`
                        `),l(),e(321,`
                        `),n(322,"tr"),e(323,`
                          `),n(324,"th",22),e(325,"Pockets"),l(),e(326,`
                          `),n(327,"td"),e(328,`
                            `),n(329,"input",50),h("ngModelChange",function(a){return v(t.item.batch.AA_pockets,a)||(t.item.batch.AA_pockets=a),a}),l(),e(330,`
                            `),_(331,Zr,4,1,"div",11),e(332,`
                          `),l(),e(333,`
                          `),n(334,"td"),e(335,`
                            `),n(336,"input",51),h("ngModelChange",function(a){return v(t.item.batch.AB_pockets,a)||(t.item.batch.AB_pockets=a),a}),l(),e(337,`
                            `),_(338,eo,4,1,"div",11),e(339,`
                          `),l(),e(340,`
                          `),n(341,"td"),e(342,`
                            `),n(343,"input",52),h("ngModelChange",function(a){return v(t.item.batch.PB_pockets,a)||(t.item.batch.PB_pockets=a),a}),l(),e(344,`
                            `),_(345,io,4,1,"div",11),e(346,`
                          `),l(),e(347,`
                          `),n(348,"td"),e(349,`
                            `),n(350,"input",53),h("ngModelChange",function(a){return v(t.item.batch.MH_pockets,a)||(t.item.batch.MH_pockets=a),a}),l(),e(351,`
                            `),_(352,lo,4,1,"div",11),e(353,`
                          `),l(),e(354,`
                          `),n(355,"td"),e(356,`
                            `),n(357,"input",54),h("ngModelChange",function(a){return v(t.item.batch.ML_pockets,a)||(t.item.batch.ML_pockets=a),a}),l(),e(358,`
                            `),_(359,oo,4,1,"div",11),e(360,`
                          `),l(),e(361,`
                          `),n(362,"td"),e(363,`
                            `),n(364,"input",55),h("ngModelChange",function(a){return v(t.item.batch.NH_pockets,a)||(t.item.batch.NH_pockets=a),a}),l(),e(365,`
                            `),_(366,mo,4,1,"div",11),e(367,`
                          `),l(),e(368,`
                          `),n(369,"td"),e(370,`
                            `),n(371,"input",56),h("ngModelChange",function(a){return v(t.item.batch.NL_pockets,a)||(t.item.batch.NL_pockets=a),a}),l(),e(372,`
                            `),_(373,so,4,1,"div",11),e(374,`
                          `),l(),e(375,`
                          `),n(376,"td"),e(377,`
                            `),n(378,"input",57),h("ngModelChange",function(a){return v(t.item.batch.RH_pockets,a)||(t.item.batch.RH_pockets=a),a}),l(),e(379,`
                            `),_(380,uo,4,1,"div",11),e(381,`
                          `),l(),e(382,`
                          `),n(383,"td"),e(384,`
                            `),n(385,"input",58),h("ngModelChange",function(a){return v(t.item.batch.total_pockets_milled,a)||(t.item.batch.total_pockets_milled=a),a}),l(),e(386,`
                            `),_(387,co,4,1,"div",11),e(388,`
                          `),l(),e(389,`
                        `),l(),e(390,`
                        `),n(391,"tr"),e(392,`
                          `),n(393,"th",22),e(394,"Class"),l(),e(395,`
                          `),n(396,"td"),e(397,`
                            `),n(398,"select",59),h("ngModelChange",function(a){return v(t.item.batch.AA_class_id,a)||(t.item.batch.AA_class_id=a),a}),e(399,`
                              `),n(400,"option",9),e(401,"--- Select class ---"),l(),e(402,`
                              `),_(403,fo,2,3,"option",10),e(404,`
                            `),l(),e(405,`
                            `),_(406,ho,4,1,"div",11),e(407,`
                          `),l(),e(408,`
                          `),n(409,"td"),e(410,`
                            `),n(411,"select",60),h("ngModelChange",function(a){return v(t.item.batch.AB_class_id,a)||(t.item.batch.AB_class_id=a),a}),e(412,`
                              `),n(413,"option",9),e(414,"--- Select class ---"),l(),e(415,`
                              `),_(416,yo,2,3,"option",10),e(417,`
                            `),l(),e(418,`
                            `),_(419,Co,4,1,"div",11),e(420,`
                          `),l(),e(421,`
                          `),n(422,"td"),e(423,`
                            `),n(424,"select",61),h("ngModelChange",function(a){return v(t.item.batch.PB_class_id,a)||(t.item.batch.PB_class_id=a),a}),e(425,`
                              `),n(426,"option",9),e(427,"--- Select class ---"),l(),e(428,`
                              `),_(429,bo,2,3,"option",10),e(430,`
                            `),l(),e(431,`
                            `),_(432,Fo,4,1,"div",11),e(433,`
                          `),l(),e(434,`
                          `),n(435,"td"),e(436,`
                            `),n(437,"select",62),h("ngModelChange",function(a){return v(t.item.batch.MH_class_id,a)||(t.item.batch.MH_class_id=a),a}),e(438,`
                              `),n(439,"option",9),e(440,"--- Select class ---"),l(),e(441,`
                              `),_(442,Mo,2,3,"option",10),e(443,`
                            `),l(),e(444,`
                            `),_(445,wo,4,1,"div",11),e(446,`
                          `),l(),e(447,`
                          `),n(448,"td"),e(449,`
                            `),n(450,"select",63),h("ngModelChange",function(a){return v(t.item.batch.ML_class_id,a)||(t.item.batch.ML_class_id=a),a}),e(451,`
                              `),n(452,"option",9),e(453,"--- Select class ---"),l(),e(454,`
                              `),_(455,To,2,3,"option",10),e(456,`
                            `),l(),e(457,`
                            `),_(458,Po,4,1,"div",11),e(459,`
                          `),l(),e(460,`
                          `),n(461,"td"),e(462,`
                            `),n(463,"select",64),h("ngModelChange",function(a){return v(t.item.batch.NH_class_id,a)||(t.item.batch.NH_class_id=a),a}),e(464,`
                              `),n(465,"option",9),e(466,"--- Select class ---"),l(),e(467,`
                              `),_(468,No,2,3,"option",10),e(469,`
                            `),l(),e(470,`
                            `),_(471,Ao,4,1,"div",11),e(472,`
                          `),l(),e(473,`
                          `),n(474,"td"),e(475,`
                            `),n(476,"select",65),h("ngModelChange",function(a){return v(t.item.batch.NL_class_id,a)||(t.item.batch.NL_class_id=a),a}),e(477,`
                              `),n(478,"option",9),e(479,"--- Select class ---"),l(),e(480,`
                              `),_(481,ko,2,3,"option",10),e(482,`
                            `),l(),e(483,`
                            `),_(484,qo,4,1,"div",11),e(485,`
                          `),l(),e(486,`
                          `),n(487,"td"),e(488,`
                            `),n(489,"select",66),h("ngModelChange",function(a){return v(t.item.batch.RH_class_id,a)||(t.item.batch.RH_class_id=a),a}),e(490,`
                              `),n(491,"option",9),e(492,"--- Select class ---"),l(),e(493,`
                              `),_(494,Lo,2,3,"option",10),e(495,`
                            `),l(),e(496,`
                            `),_(497,Oo,4,1,"div",11),e(498,`
                          `),l(),e(499,`
                          `),M(500,"td"),e(501,`
                        `),l(),e(502,`
                      `),l(),e(503,`
                    `),l(),e(504,`
                  `),l(),e(505,`
                `),l(),e(506,`
              `),l(),e(507,`
              `),n(508,"div",14),e(509,`
                `),n(510,"div",6),e(511,`
                  `),n(512,"label",67),e(513,"Milled At:"),l(),e(514,`
                  `),n(515,"input",68),h("ngModelChange",function(a){return v(t.item.batch.milled_at,a)||(t.item.batch.milled_at=a),a}),l(),e(516,`
                  `),_(517,Do,4,1,"div",11),e(518,`
                `),l(),e(519,`
              `),l(),e(520,`

            `),l(),e(521,`
          `),n(522,"div",69),e(523,`
            `),n(524,"button",70),e(525,"Cancel"),l(),e(526,`
            `),n(527,"button",71),e(528,"Submit"),l(),e(529,`
          `),l(),e(530,`
        `),l(),e(531,`

      `),l(),e(532,`
    `),l(),e(533,`
  `),l(),e(534,`
`),l()),i&2){let s,a,c,F,S,R,T,I,D,w,X,he,ne,le,Ee,re,oe,we,ae,me,Te,de,_e,Ie,se,pe,ue,ge,ce,je,Ve,Ue,ze,Ke,Je,Ye,Qe,Xe,Ze,$e,et,tt,it,nt,lt,rt,ot,at,mt,dt,_t,st,pt,ut,gt,ct,ft,vt,ht,yt,xt,Ct,bt,St,Ft,Mt,Et,wt,Tt,It,Pt,Nt,Bt,At,kt,Wt,qt,Lt,Ht,Ot,Rt,Dt,Gt,jt,Vt,Ut,zt,Kt,Jt,Yt,Qt,Xt,Zt;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.batch.milling_type_id),d("ngClass",u(158,x,((s=t.itemForm.get("milling_type_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("milling_type_id"))==null?null:s.dirty)||((s=t.itemForm.get("milling_type_id"))==null?null:s.touched)))),m(5),d("ngForOf",t.mCoffeeMillingTypes),m(3),d("ngIf",((a=t.itemForm.get("milling_type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("milling_type_id"))==null?null:a.dirty)||((a=t.itemForm.get("milling_type_id"))==null?null:a.touched))),m(11),f("ngModel",t.item.batch.miller_id),d("ngClass",u(160,x,((c=t.itemForm.get("miller_id"))==null?null:c.invalid)&&(((c=t.itemForm.get("miller_id"))==null?null:c.dirty)||((c=t.itemForm.get("miller_id"))==null?null:c.touched)))),m(5),d("ngForOf",t.mCoffeeMillers),m(3),d("ngIf",((F=t.itemForm.get("miller_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("miller_id"))==null?null:F.dirty)||((F=t.itemForm.get("miller_id"))==null?null:F.touched))),m(11),f("ngModel",t.item.batch.outturn_number),d("ngClass",u(162,x,t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched))),m(2),d("ngIf",t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched)),m(4),d("ngIf",((S=t.itemForm.get("milling_type_id"))==null?null:S.value)==2),m(58),f("ngModel",t.item.batch.AA_total_weight),d("ngClass",u(164,x,((R=t.itemForm.get("AA_total_weight"))==null?null:R.invalid)&&(((R=t.itemForm.get("AA_total_weight"))==null?null:R.dirty)||((R=t.itemForm.get("AA_total_weight"))==null?null:R.touched)))),m(2),d("ngIf",((T=t.itemForm.get("AA_total_weight"))==null?null:T.invalid)&&(((T=t.itemForm.get("AA_total_weight"))==null?null:T.dirty)||((T=t.itemForm.get("AA_total_weight"))==null?null:T.touched))),m(5),f("ngModel",t.item.batch.AB_total_weight),d("ngClass",u(166,x,((I=t.itemForm.get("AB_total_weight"))==null?null:I.invalid)&&(((I=t.itemForm.get("AB_total_weight"))==null?null:I.dirty)||((I=t.itemForm.get("AB_total_weight"))==null?null:I.touched)))),m(2),d("ngIf",((D=t.itemForm.get("AB_total_weight"))==null?null:D.invalid)&&(((D=t.itemForm.get("AB_total_weight"))==null?null:D.dirty)||((D=t.itemForm.get("AB_total_weight"))==null?null:D.touched))),m(5),f("ngModel",t.item.batch.PB_total_weight),d("ngClass",u(168,x,((w=t.itemForm.get("PB_total_weight"))==null?null:w.invalid)&&(((w=t.itemForm.get("PB_total_weight"))==null?null:w.dirty)||((w=t.itemForm.get("PB_total_weight"))==null?null:w.touched)))),m(2),d("ngIf",((X=t.itemForm.get("PB_total_weight"))==null?null:X.invalid)&&(((X=t.itemForm.get("PB_total_weight"))==null?null:X.dirty)||((X=t.itemForm.get("PB_total_weight"))==null?null:X.touched))),m(5),f("ngModel",t.item.batch.MH_total_weight),d("ngClass",u(170,x,((he=t.itemForm.get("MH_total_weight"))==null?null:he.invalid)&&(((he=t.itemForm.get("MH_total_weight"))==null?null:he.dirty)||((he=t.itemForm.get("MH_total_weight"))==null?null:he.touched)))),m(2),d("ngIf",((ne=t.itemForm.get("MH_total_weight"))==null?null:ne.invalid)&&(((ne=t.itemForm.get("MH_total_weight"))==null?null:ne.dirty)||((ne=t.itemForm.get("MH_total_weight"))==null?null:ne.touched))),m(5),f("ngModel",t.item.batch.ML_total_weight),d("ngClass",u(172,x,((le=t.itemForm.get("ML_total_weight"))==null?null:le.invalid)&&(((le=t.itemForm.get("ML_total_weight"))==null?null:le.dirty)||((le=t.itemForm.get("ML_total_weight"))==null?null:le.touched)))),m(2),d("ngIf",((Ee=t.itemForm.get("ML_total_weight"))==null?null:Ee.invalid)&&(((Ee=t.itemForm.get("ML_total_weight"))==null?null:Ee.dirty)||((Ee=t.itemForm.get("ML_total_weight"))==null?null:Ee.touched))),m(5),f("ngModel",t.item.batch.NH_total_weight),d("ngClass",u(174,x,((re=t.itemForm.get("NH_total_weight"))==null?null:re.invalid)&&(((re=t.itemForm.get("NH_total_weight"))==null?null:re.dirty)||((re=t.itemForm.get("NH_total_weight"))==null?null:re.touched)))),m(2),d("ngIf",((oe=t.itemForm.get("NH_total_weight"))==null?null:oe.invalid)&&(((oe=t.itemForm.get("NH_total_weight"))==null?null:oe.dirty)||((oe=t.itemForm.get("NH_total_weight"))==null?null:oe.touched))),m(5),f("ngModel",t.item.batch.NL_total_weight),d("ngClass",u(176,x,((we=t.itemForm.get("NL_total_weight"))==null?null:we.invalid)&&(((we=t.itemForm.get("NL_total_weight"))==null?null:we.dirty)||((we=t.itemForm.get("NL_total_weight"))==null?null:we.touched)))),m(2),d("ngIf",((ae=t.itemForm.get("NL_total_weight"))==null?null:ae.invalid)&&(((ae=t.itemForm.get("NL_total_weight"))==null?null:ae.dirty)||((ae=t.itemForm.get("NL_total_weight"))==null?null:ae.touched))),m(5),f("ngModel",t.item.batch.RH_total_weight),d("ngClass",u(178,x,((me=t.itemForm.get("RH_total_weight"))==null?null:me.invalid)&&(((me=t.itemForm.get("RH_total_weight"))==null?null:me.dirty)||((me=t.itemForm.get("RH_total_weight"))==null?null:me.touched)))),m(2),d("ngIf",((Te=t.itemForm.get("RH_total_weight"))==null?null:Te.invalid)&&(((Te=t.itemForm.get("RH_total_weight"))==null?null:Te.dirty)||((Te=t.itemForm.get("RH_total_weight"))==null?null:Te.touched))),m(5),f("ngModel",t.item.batch.total_weight_milled),d("ngClass",u(180,x,((de=t.itemForm.get("total_weight_milled"))==null?null:de.invalid)&&(((de=t.itemForm.get("total_weight_milled"))==null?null:de.dirty)||((de=t.itemForm.get("total_weight_milled"))==null?null:de.touched)))),m(2),d("ngIf",((_e=t.itemForm.get("total_weight_milled"))==null?null:_e.invalid)&&(((_e=t.itemForm.get("total_milled_total_weight"))==null?null:_e.dirty)||((_e=t.itemForm.get("total_weight_milled"))==null?null:_e.touched))),m(11),f("ngModel",t.item.batch.AA_percentage_of_total),d("ngClass",u(182,x,((Ie=t.itemForm.get("AA_percentage_of_total"))==null?null:Ie.invalid)&&(((Ie=t.itemForm.get("AA_percentage_of_total"))==null?null:Ie.dirty)||((Ie=t.itemForm.get("AA_percentage_of_total"))==null?null:Ie.touched)))),m(2),d("ngIf",((se=t.itemForm.get("AA_percentage_of_total"))==null?null:se.invalid)&&(((se=t.itemForm.get("AA_percentage_of_total"))==null?null:se.dirty)||((se=t.itemForm.get("AA_percentage_of_total"))==null?null:se.touched))),m(5),f("ngModel",t.item.batch.AB_percentage_of_total),d("ngClass",u(184,x,((pe=t.itemForm.get("AB_percentage_of_total"))==null?null:pe.invalid)&&(((pe=t.itemForm.get("AB_percentage_of_total"))==null?null:pe.dirty)||((pe=t.itemForm.get("AB_percentage_of_total"))==null?null:pe.touched)))),m(2),d("ngIf",((ue=t.itemForm.get("AB_percentage_of_total"))==null?null:ue.invalid)&&(((ue=t.itemForm.get("AB_percentage_of_total"))==null?null:ue.dirty)||((ue=t.itemForm.get("AB_percentage_of_total"))==null?null:ue.touched))),m(5),f("ngModel",t.item.batch.PB_percentage_of_total),d("ngClass",u(186,x,((ge=t.itemForm.get("PB_percentage_of_total"))==null?null:ge.invalid)&&(((ge=t.itemForm.get("PB_percentage_of_total"))==null?null:ge.dirty)||((ge=t.itemForm.get("PB_percentage_of_total"))==null?null:ge.touched)))),m(2),d("ngIf",((ce=t.itemForm.get("PB_percentage_of_total"))==null?null:ce.invalid)&&(((ce=t.itemForm.get("PB_percentage_of_total"))==null?null:ce.dirty)||((ce=t.itemForm.get("PB_percentage_of_total"))==null?null:ce.touched))),m(5),f("ngModel",t.item.batch.MH_percentage_of_total),d("ngClass",u(188,x,((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.invalid)&&(((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.dirty)||((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.touched)))),m(2),d("ngIf",((Ve=t.itemForm.get("MH_percentage_of_total"))==null?null:Ve.invalid)&&(((Ve=t.itemForm.get("MH_percentage_of_total"))==null?null:Ve.dirty)||((Ve=t.itemForm.get("MH_percentage_of_total"))==null?null:Ve.touched))),m(5),f("ngModel",t.item.batch.ML_percentage_of_total),d("ngClass",u(190,x,((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.invalid)&&(((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.dirty)||((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.touched)))),m(2),d("ngIf",((ze=t.itemForm.get("ML_percentage_of_total"))==null?null:ze.invalid)&&(((ze=t.itemForm.get("ML_percentage_of_total"))==null?null:ze.dirty)||((ze=t.itemForm.get("ML_percentage_of_total"))==null?null:ze.touched))),m(5),f("ngModel",t.item.batch.NH_percentage_of_total),d("ngClass",u(192,x,((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.invalid)&&(((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.dirty)||((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.touched)))),m(2),d("ngIf",((Je=t.itemForm.get("NH_percentage_of_total"))==null?null:Je.invalid)&&(((Je=t.itemForm.get("NH_percentage_of_total"))==null?null:Je.dirty)||((Je=t.itemForm.get("NH_percentage_of_total"))==null?null:Je.touched))),m(5),f("ngModel",t.item.batch.NL_percentage_of_total),d("ngClass",u(194,x,((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.invalid)&&(((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.dirty)||((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.touched)))),m(2),d("ngIf",((Qe=t.itemForm.get("NL_percentage_of_total"))==null?null:Qe.invalid)&&(((Qe=t.itemForm.get("NL_percentage_of_total"))==null?null:Qe.dirty)||((Qe=t.itemForm.get("NL_percentage_of_total"))==null?null:Qe.touched))),m(5),f("ngModel",t.item.batch.RH_percentage_of_total),d("ngClass",u(196,x,((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.invalid)&&(((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.dirty)||((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.touched)))),m(2),d("ngIf",((Ze=t.itemForm.get("RH_percentage_of_total"))==null?null:Ze.invalid)&&(((Ze=t.itemForm.get("RH_percentage_of_total"))==null?null:Ze.dirty)||((Ze=t.itemForm.get("RH_percentage_of_total"))==null?null:Ze.touched))),m(5),f("ngModel",t.item.batch.total_percentage_of_total_milled),d("ngClass",u(198,x,(($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.invalid)&&((($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.dirty)||(($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.touched)))),m(2),d("ngIf",((et=t.itemForm.get("total_percentage_of_total_milled"))==null?null:et.invalid)&&(((et=t.itemForm.get("total_percentage_of_total_milled"))==null?null:et.dirty)||((et=t.itemForm.get("total_percentage_of_total_milled"))==null?null:et.touched))),m(11),f("ngModel",t.item.batch.AA_bags),d("ngClass",u(200,x,((tt=t.itemForm.get("AA_bags"))==null?null:tt.invalid)&&(((tt=t.itemForm.get("AA_bags"))==null?null:tt.dirty)||((tt=t.itemForm.get("AA_bags"))==null?null:tt.touched)))),m(2),d("ngIf",((it=t.itemForm.get("AA_bags"))==null?null:it.invalid)&&(((it=t.itemForm.get("AA_bags"))==null?null:it.dirty)||((it=t.itemForm.get("AA_bags"))==null?null:it.touched))),m(5),f("ngModel",t.item.batch.AB_bags),d("ngClass",u(202,x,((nt=t.itemForm.get("AB_bags"))==null?null:nt.invalid)&&(((nt=t.itemForm.get("AB_bags"))==null?null:nt.dirty)||((nt=t.itemForm.get("AB_bags"))==null?null:nt.touched)))),m(2),d("ngIf",((lt=t.itemForm.get("AB_bags"))==null?null:lt.invalid)&&(((lt=t.itemForm.get("AB_bags"))==null?null:lt.dirty)||((lt=t.itemForm.get("AB_bags"))==null?null:lt.touched))),m(5),f("ngModel",t.item.batch.PB_bags),d("ngClass",u(204,x,((rt=t.itemForm.get("PB_bags"))==null?null:rt.invalid)&&(((rt=t.itemForm.get("PB_bags"))==null?null:rt.dirty)||((rt=t.itemForm.get("PB_bags"))==null?null:rt.touched)))),m(2),d("ngIf",((ot=t.itemForm.get("PB_bags"))==null?null:ot.invalid)&&(((ot=t.itemForm.get("PB_bags"))==null?null:ot.dirty)||((ot=t.itemForm.get("PB_bags"))==null?null:ot.touched))),m(5),f("ngModel",t.item.batch.MH_bags),d("ngClass",u(206,x,((at=t.itemForm.get("MH_bags"))==null?null:at.invalid)&&(((at=t.itemForm.get("MH_bags"))==null?null:at.dirty)||((at=t.itemForm.get("MH_bags"))==null?null:at.touched)))),m(2),d("ngIf",((mt=t.itemForm.get("MH_bags"))==null?null:mt.invalid)&&(((mt=t.itemForm.get("MH_bags"))==null?null:mt.dirty)||((mt=t.itemForm.get("MH_bags"))==null?null:mt.touched))),m(5),f("ngModel",t.item.batch.ML_bags),d("ngClass",u(208,x,((dt=t.itemForm.get("ML_bags"))==null?null:dt.invalid)&&(((dt=t.itemForm.get("ML_bags"))==null?null:dt.dirty)||((dt=t.itemForm.get("ML_bags"))==null?null:dt.touched)))),m(2),d("ngIf",((_t=t.itemForm.get("ML_bags"))==null?null:_t.invalid)&&(((_t=t.itemForm.get("ML_bags"))==null?null:_t.dirty)||((_t=t.itemForm.get("ML_bags"))==null?null:_t.touched))),m(5),f("ngModel",t.item.batch.NH_bags),d("ngClass",u(210,x,((st=t.itemForm.get("NH_bags"))==null?null:st.invalid)&&(((st=t.itemForm.get("NH_bags"))==null?null:st.dirty)||((st=t.itemForm.get("NH_bags"))==null?null:st.touched)))),m(2),d("ngIf",((pt=t.itemForm.get("NH_bags"))==null?null:pt.invalid)&&(((pt=t.itemForm.get("NH_bags"))==null?null:pt.dirty)||((pt=t.itemForm.get("NH_bags"))==null?null:pt.touched))),m(5),f("ngModel",t.item.batch.NL_bags),d("ngClass",u(212,x,((ut=t.itemForm.get("NL_bags"))==null?null:ut.invalid)&&(((ut=t.itemForm.get("NL_bags"))==null?null:ut.dirty)||((ut=t.itemForm.get("NL_bags"))==null?null:ut.touched)))),m(2),d("ngIf",((gt=t.itemForm.get("NL_bags"))==null?null:gt.invalid)&&(((gt=t.itemForm.get("NL_bags"))==null?null:gt.dirty)||((gt=t.itemForm.get("NL_bags"))==null?null:gt.touched))),m(5),f("ngModel",t.item.batch.RH_bags),d("ngClass",u(214,x,((ct=t.itemForm.get("RH_bags"))==null?null:ct.invalid)&&(((ct=t.itemForm.get("RH_bags"))==null?null:ct.dirty)||((ct=t.itemForm.get("RH_bags"))==null?null:ct.touched)))),m(2),d("ngIf",((ft=t.itemForm.get("RH_bags"))==null?null:ft.invalid)&&(((ft=t.itemForm.get("RH_bags"))==null?null:ft.dirty)||((ft=t.itemForm.get("RH_bags"))==null?null:ft.touched))),m(5),f("ngModel",t.item.batch.total_bags_milled),d("ngClass",u(216,x,((vt=t.itemForm.get("total_bags_milled"))==null?null:vt.invalid)&&(((vt=t.itemForm.get("total_bags_milled"))==null?null:vt.dirty)||((vt=t.itemForm.get("total_bags_milled"))==null?null:vt.touched)))),m(2),d("ngIf",((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.invalid)&&(((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.dirty)||((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.touched))),m(11),f("ngModel",t.item.batch.AA_pockets),d("ngClass",u(218,x,((yt=t.itemForm.get("AA_pockets"))==null?null:yt.invalid)&&(((yt=t.itemForm.get("AA_pockets"))==null?null:yt.dirty)||((yt=t.itemForm.get("AA_pockets"))==null?null:yt.touched)))),m(2),d("ngIf",((xt=t.itemForm.get("AA_pockets"))==null?null:xt.invalid)&&(((xt=t.itemForm.get("AA_pockets"))==null?null:xt.dirty)||((xt=t.itemForm.get("AA_pockets"))==null?null:xt.touched))),m(5),f("ngModel",t.item.batch.AB_pockets),d("ngClass",u(220,x,((Ct=t.itemForm.get("AB_pockets"))==null?null:Ct.invalid)&&(((Ct=t.itemForm.get("AB_pockets"))==null?null:Ct.dirty)||((Ct=t.itemForm.get("AB_pockets"))==null?null:Ct.touched)))),m(2),d("ngIf",((bt=t.itemForm.get("AB_pockets"))==null?null:bt.invalid)&&(((bt=t.itemForm.get("AB_pockets"))==null?null:bt.dirty)||((bt=t.itemForm.get("AB_pockets"))==null?null:bt.touched))),m(5),f("ngModel",t.item.batch.PB_pockets),d("ngClass",u(222,x,((St=t.itemForm.get("PB_pockets"))==null?null:St.invalid)&&(((St=t.itemForm.get("PB_pockets"))==null?null:St.dirty)||((St=t.itemForm.get("PB_pockets"))==null?null:St.touched)))),m(2),d("ngIf",((Ft=t.itemForm.get("PB_pockets"))==null?null:Ft.invalid)&&(((Ft=t.itemForm.get("PB_pockets"))==null?null:Ft.dirty)||((Ft=t.itemForm.get("PB_pockets"))==null?null:Ft.touched))),m(5),f("ngModel",t.item.batch.MH_pockets),d("ngClass",u(224,x,((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.invalid)&&(((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.dirty)||((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.touched)))),m(2),d("ngIf",((Et=t.itemForm.get("MH_pockets"))==null?null:Et.invalid)&&(((Et=t.itemForm.get("MH_pockets"))==null?null:Et.dirty)||((Et=t.itemForm.get("MH_pockets"))==null?null:Et.touched))),m(5),f("ngModel",t.item.batch.ML_pockets),d("ngClass",u(226,x,((wt=t.itemForm.get("ML_pockets"))==null?null:wt.invalid)&&(((wt=t.itemForm.get("ML_pockets"))==null?null:wt.dirty)||((wt=t.itemForm.get("ML_pockets"))==null?null:wt.touched)))),m(2),d("ngIf",((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.invalid)&&(((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.dirty)||((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.touched))),m(5),f("ngModel",t.item.batch.NH_pockets),d("ngClass",u(228,x,((It=t.itemForm.get("NH_pockets"))==null?null:It.invalid)&&(((It=t.itemForm.get("NH_pockets"))==null?null:It.dirty)||((It=t.itemForm.get("NH_pockets"))==null?null:It.touched)))),m(2),d("ngIf",((Pt=t.itemForm.get("NH_pockets"))==null?null:Pt.invalid)&&(((Pt=t.itemForm.get("NH_pockets"))==null?null:Pt.dirty)||((Pt=t.itemForm.get("NH_pockets"))==null?null:Pt.touched))),m(5),f("ngModel",t.item.batch.NL_pockets),d("ngClass",u(230,x,((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.invalid)&&(((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.dirty)||((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.touched)))),m(2),d("ngIf",((Bt=t.itemForm.get("NL_pockets"))==null?null:Bt.invalid)&&(((Bt=t.itemForm.get("NL_pockets"))==null?null:Bt.dirty)||((Bt=t.itemForm.get("NL_pockets"))==null?null:Bt.touched))),m(5),f("ngModel",t.item.batch.RH_pockets),d("ngClass",u(232,x,((At=t.itemForm.get("RH_pockets"))==null?null:At.invalid)&&(((At=t.itemForm.get("RH_pockets"))==null?null:At.dirty)||((At=t.itemForm.get("RH_pockets"))==null?null:At.touched)))),m(2),d("ngIf",((kt=t.itemForm.get("RH_pockets"))==null?null:kt.invalid)&&(((kt=t.itemForm.get("RH_pockets"))==null?null:kt.dirty)||((kt=t.itemForm.get("RH_pockets"))==null?null:kt.touched))),m(5),f("ngModel",t.item.batch.total_pockets_milled),d("ngClass",u(234,x,((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.invalid)&&(((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.dirty)||((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.touched)))),m(2),d("ngIf",((qt=t.itemForm.get("total_pockets_milled"))==null?null:qt.invalid)&&(((qt=t.itemForm.get("total_pockets_milled"))==null?null:qt.dirty)||((qt=t.itemForm.get("total_pockets_milled"))==null?null:qt.touched))),m(11),f("ngModel",t.item.batch.AA_class_id),d("ngClass",u(236,x,((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.invalid)&&(((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.dirty)||((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Ht=t.itemForm.get("AA_class_id"))==null?null:Ht.invalid)&&(((Ht=t.itemForm.get("AA_class_id"))==null?null:Ht.dirty)||((Ht=t.itemForm.get("AA_class_id"))==null?null:Ht.touched))),m(5),f("ngModel",t.item.batch.AB_class_id),d("ngClass",u(238,x,((Ot=t.itemForm.get("AB_class_id"))==null?null:Ot.invalid)&&(((Ot=t.itemForm.get("AB_class_id"))==null?null:Ot.dirty)||((Ot=t.itemForm.get("AB_class_id"))==null?null:Ot.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.invalid)&&(((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.dirty)||((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.touched))),m(5),f("ngModel",t.item.batch.PB_class_id),d("ngClass",u(240,x,((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.invalid)&&(((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.dirty)||((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Gt=t.itemForm.get("PB_class_id"))==null?null:Gt.invalid)&&(((Gt=t.itemForm.get("PB_class_id"))==null?null:Gt.dirty)||((Gt=t.itemForm.get("PB_class_id"))==null?null:Gt.touched))),m(5),f("ngModel",t.item.batch.MH_class_id),d("ngClass",u(242,x,((jt=t.itemForm.get("MH_class_id"))==null?null:jt.invalid)&&(((jt=t.itemForm.get("MH_class_id"))==null?null:jt.dirty)||((jt=t.itemForm.get("MH_class_id"))==null?null:jt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Vt=t.itemForm.get("MH_class_id"))==null?null:Vt.invalid)&&(((Vt=t.itemForm.get("MH_class_id"))==null?null:Vt.dirty)||((Vt=t.itemForm.get("MH_class_id"))==null?null:Vt.touched))),m(5),f("ngModel",t.item.batch.ML_class_id),d("ngClass",u(244,x,((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.invalid)&&(((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.dirty)||((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((zt=t.itemForm.get("ML_class_id"))==null?null:zt.invalid)&&(((zt=t.itemForm.get("ML_class_id"))==null?null:zt.dirty)||((zt=t.itemForm.get("ML_class_id"))==null?null:zt.touched))),m(5),f("ngModel",t.item.batch.NH_class_id),d("ngClass",u(246,x,((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.invalid)&&(((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.dirty)||((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Jt=t.itemForm.get("NH_class_id"))==null?null:Jt.invalid)&&(((Jt=t.itemForm.get("NH_class_id"))==null?null:Jt.dirty)||((Jt=t.itemForm.get("NH_class_id"))==null?null:Jt.touched))),m(5),f("ngModel",t.item.batch.NL_class_id),d("ngClass",u(248,x,((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.invalid)&&(((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.dirty)||((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Qt=t.itemForm.get("NL_class_id"))==null?null:Qt.invalid)&&(((Qt=t.itemForm.get("NL_class_id"))==null?null:Qt.dirty)||((Qt=t.itemForm.get("NL_class_id"))==null?null:Qt.touched))),m(5),f("ngModel",t.item.batch.RH_class_id),d("ngClass",u(250,x,((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.invalid)&&(((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.dirty)||((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Zt=t.itemForm.get("RH_class_id"))==null?null:Zt.invalid)&&(((Zt=t.itemForm.get("RH_class_id"))==null?null:Zt.dirty)||((Zt=t.itemForm.get("RH_class_id"))==null?null:Zt.touched))),m(18),f("ngModel",t.item.batch.milled_at),d("ngClass",u(252,x,t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched))),m(2),d("ngIf",t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[V,$,B,G,H,A,k,W,q,J,Fe,Me,te,be,Se,z,K,Q,Y],encapsulation:2})}};var Z=r=>({"is-invalid":r});function jo(r,o){r&1&&M(0,"app-progress")}function Vo(r,o){if(r&1&&(n(0,"option",41),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Uo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function zo(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,Uo,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("processing_method_id"))==null||i.errors==null?null:i.errors.required)}}function Ko(r,o){if(r&1&&(n(0,"option",41),e(1),l()),r&2){let i=o.$implicit;d("value",E(i.id)),m(),b(i.name)}}function Jo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Yo(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,Jo,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("processing_type_id"))==null||i.errors==null?null:i.errors.required)}}function Qo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Xo(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,Qo,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_1"))==null||i.errors==null?null:i.errors.required)}}function Zo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function $o(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,Zo,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_2"))==null||i.errors==null?null:i.errors.required)}}function ea(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ta(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,ea,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_3"))==null||i.errors==null?null:i.errors.required)}}function ia(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function na(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,ia,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_light"))==null||i.errors==null?null:i.errors.required)}}function la(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ra(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,la,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("naturals"))==null||i.errors==null?null:i.errors.required)}}function oa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function aa(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,oa,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("mbuni"))==null||i.errors==null?null:i.errors.required)}}function ma(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function da(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,ma,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("clean_coffee"))==null||i.errors==null?null:i.errors.required)}}function _a(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function sa(r,o){if(r&1&&(n(0,"div",42),e(1,`
                            `),_(2,_a,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_processed_coffee"))==null||i.errors==null?null:i.errors.required)}}function pa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ua(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,pa,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("moisture_content").errors)==null?null:i.required)}}function ga(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ca(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,ga,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("fermentation_start_date"))==null||i.errors==null?null:i.errors.required)}}function fa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function va(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,fa,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("fermentation_end_date").errors)==null?null:i.required)}}function ha(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ya(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,ha,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("drying_start_at").errors)==null?null:i.required)}}function xa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ca(r,o){if(r&1&&(n(0,"div",42),e(1,`
                  `),_(2,xa,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("drying_end_at").errors)==null?null:i.required)}}var gi=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.router=t;this.fb=s;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({processing_method_id:["",g.required],processing_type_id:["",g.nullValidator],parchment_1:["",g.nullValidator],parchment_2:["",g.nullValidator],parchment_3:["",g.nullValidator],parchment_light:["",g.nullValidator],naturals:["",g.nullValidator],mbuni:["",g.nullValidator],clean_coffee:["",g.nullValidator],total_processed_coffee:["",g.nullValidator],moisture_content:["",g.required],fermentation_start_date:["",g.required],fermentation_end_date:["",g.nullValidator],drying_start_at:["",g.nullValidator],drying_end_at:["",g.nullValidator]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.processingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mProcessingMethods=o.data.processing_methods,this.mProcessingTypes=o.data.processing_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onProcessingMethodChange(o){let i=o.value;this.mProgress.set(!0),this.mCoffeeOperationService.filterProcessingMethodTypes(i).subscribe({next:t=>{t&&(this.mProcessingTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onProcessingTypeChange(o){let i=o.value;this.itemForm.patchValue({parchment_1:"",parchment_2:"",parchment_3:"",parchment_light:"",naturals:"",mbuni:"",clean_coffee:"",total_processed_coffee:""})}onGradeChange(o){let i=["parchment_1","parchment_2","parchment_3","parchment_light","naturals","mbuni","clean_coffee"],t=this.itemForm.getRawValue(),s=i.reduce((a,c)=>a+(Number(t[c])||0),0);this.itemForm.patchValue({total_processed_coffee:s})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-processing"]],standalone:!1,decls:243,vars:87,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","processing_method_id",1,"col-form-label","required"],["formControlName","processing_method_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","processing_type_id",1,"col-form-label","required"],["formControlName","processing_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","total_processed_coffee",1,"col-form-label","required"],[1,"table-responsive"],[1,"table"],["scope","col"],["scope","row"],["formControlName","parchment_1","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_2","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_3","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_light","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","naturals","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","mbuni","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","clean_coffee","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","total_processed_coffee","type","number","readonly","",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","fermentation_start_date",1,"col-form-label","required"],["formControlName","fermentation_start_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","fermentation_end_date",1,"col-form-label","required1"],["formControlName","fermentation_end_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","drying_start_at",1,"col-form-label","required1"],["formControlName","drying_start_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","drying_end_at",1,"col-form-label","required1"],["formControlName","drying_end_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(_(0,jo,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Processing Method:"),l(),e(19,`
                `),n(20,"select",8),h("ngModelChange",function(a){return v(t.item.batch.processing_method_id,a)||(t.item.batch.processing_method_id=a),a}),C("change",function(a){return t.onProcessingMethodChange(a.target)}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select method ---"),l(),e(24,`
                  `),_(25,Vo,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),_(28,zo,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Processing Type:"),l(),e(38,`
                `),n(39,"select",13),h("ngModelChange",function(a){return v(t.item.batch.processing_type_id,a)||(t.item.batch.processing_type_id=a),a}),C("change",function(a){return t.onProcessingTypeChange(a.target)}),e(40,`
                  `),n(41,"option",9),e(42,"--- Select type ---"),l(),e(43,`
                  `),_(44,Ko,2,3,"option",10),e(45,`
                `),l(),e(46,`
                `),_(47,Yo,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`
            `),n(51,"div",14),e(52,`
              `),n(53,"div",6),e(54,`
                `),n(55,"label",15),e(56,"Coffee Grades:"),l(),e(57,`
                `),n(58,"div",16),e(59,`
                  `),n(60,"table",17),e(61,`
                    `),n(62,"thead"),e(63,`
                      `),n(64,"tr"),e(65,`
                        `),n(66,"th",18),e(67,"GRADE"),l(),e(68,`
                        `),n(69,"th",18),e(70,"P1"),l(),e(71,`
                        `),n(72,"th",18),e(73,"P2"),l(),e(74,`
                        `),n(75,"th",18),e(76,"P3"),l(),e(77,`
                        `),n(78,"th",18),e(79,"PL"),l(),e(80,`
                        `),n(81,"th",18),e(82,"Naturals"),l(),e(83,`
                        `),n(84,"th",18),e(85,"Mbuni"),l(),e(86,`
                        `),n(87,"th",18),e(88,"Clean Coffee"),l(),e(89,`
                        `),n(90,"th",18),e(91,"Total"),l(),e(92,`
                      `),l(),e(93,`
                    `),l(),e(94,`
                    `),n(95,"tbody"),e(96,`
                      `),n(97,"tr"),e(98,`
                        `),n(99,"th",19),e(100,"No. of Bags"),l(),e(101,`
                        `),n(102,"td"),e(103,`
                          `),n(104,"input",20),h("ngModelChange",function(a){return v(t.item.batch.parchment_1,a)||(t.item.batch.parchment_1=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(105,`
                          `),_(106,Xo,4,1,"div",11),e(107,`
                        `),l(),e(108,`
                        `),n(109,"td"),e(110,`
                          `),n(111,"input",21),h("ngModelChange",function(a){return v(t.item.batch.parchment_2,a)||(t.item.batch.parchment_2=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(112,`
                          `),_(113,$o,4,1,"div",11),e(114,`
                        `),l(),e(115,`
                        `),n(116,"td"),e(117,`
                          `),n(118,"input",22),h("ngModelChange",function(a){return v(t.item.batch.parchment_3,a)||(t.item.batch.parchment_3=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(119,`
                          `),_(120,ta,4,1,"div",11),e(121,`
                        `),l(),e(122,`
                        `),n(123,"td"),e(124,`
                          `),n(125,"input",23),h("ngModelChange",function(a){return v(t.item.batch.parchment_light,a)||(t.item.batch.parchment_light=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(126,`
                          `),_(127,na,4,1,"div",11),e(128,`
                        `),l(),e(129,`
                        `),n(130,"td"),e(131,`
                          `),n(132,"input",24),h("ngModelChange",function(a){return v(t.item.batch.naturals,a)||(t.item.batch.naturals=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(133,`
                          `),_(134,ra,4,1,"div",11),e(135,`
                        `),l(),e(136,`
                        `),n(137,"td"),e(138,`
                          `),n(139,"input",25),h("ngModelChange",function(a){return v(t.item.batch.mbuni,a)||(t.item.batch.mbuni=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(140,`
                          `),_(141,aa,4,1,"div",11),e(142,`
                        `),l(),e(143,`
                        `),n(144,"td"),e(145,`
                          `),n(146,"input",26),h("ngModelChange",function(a){return v(t.item.batch.clean_coffee,a)||(t.item.batch.clean_coffee=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(147,`
                          `),_(148,da,4,1,"div",11),e(149,`
                        `),l(),e(150,`
                        `),n(151,"td"),e(152,`
                          `),n(153,"input",27),h("ngModelChange",function(a){return v(t.item.batch.total_processed_coffee,a)||(t.item.batch.total_processed_coffee=a),a}),C("change",function(a){return t.onGradeChange(a.target)}),l(),e(154,`
                          `),_(155,sa,4,1,"div",11),e(156,`
                        `),l(),e(157,`
                      `),l(),e(158,`
                    `),l(),e(159,`
                  `),l(),e(160,`
                `),l(),e(161,`
              `),l(),e(162,`
            `),l(),e(163,`
            `),n(164,"div",14),e(165,`
              `),n(166,"div",6),e(167,`
                `),n(168,"label",28),e(169,"Moisture Content (%):"),l(),e(170,`
                `),n(171,"input",29),h("ngModelChange",function(a){return v(t.item.batch.moisture_content,a)||(t.item.batch.moisture_content=a),a}),l(),e(172,`
                `),_(173,ua,4,1,"div",11),e(174,`
              `),l(),e(175,`
            `),l(),e(176,`
            `),n(177,"div",5),e(178,`
              `),n(179,"div",6),e(180,`
                `),n(181,"label",30),e(182,"Fermentation Start:"),l(),e(183,`
                `),n(184,"input",31),h("ngModelChange",function(a){return v(t.item.batch.fermentation_start_date,a)||(t.item.batch.fermentation_start_date=a),a}),l(),e(185,`
                `),_(186,ca,4,1,"div",11),e(187,`
              `),l(),e(188,`
            `),l(),e(189,`
            `),n(190,"div",5),e(191,`
              `),n(192,"div",6),e(193,`
                `),n(194,"label",32),e(195,"Fermentation End:"),l(),e(196,`
                `),n(197,"input",33),h("ngModelChange",function(a){return v(t.item.batch.fermentation_end_date,a)||(t.item.batch.fermentation_end_date=a),a}),l(),e(198,`
                `),_(199,va,4,1,"div",11),e(200,`
              `),l(),e(201,`
            `),l(),e(202,`
            `),n(203,"div",5),e(204,`
              `),n(205,"div",6),e(206,`
                `),n(207,"label",34),e(208,"Drying Start:"),l(),e(209,`
                `),n(210,"input",35),h("ngModelChange",function(a){return v(t.item.batch.drying_start_at,a)||(t.item.batch.drying_start_at=a),a}),l(),e(211,`
                `),_(212,ya,4,1,"div",11),e(213,`
              `),l(),e(214,`
            `),l(),e(215,`
            `),n(216,"div",5),e(217,`
              `),n(218,"div",6),e(219,`
                `),n(220,"label",36),e(221,"Drying End:"),l(),e(222,`
                `),n(223,"input",37),h("ngModelChange",function(a){return v(t.item.batch.drying_end_at,a)||(t.item.batch.drying_end_at=a),a}),l(),e(224,`
                `),_(225,Ca,4,1,"div",11),e(226,`
              `),l(),e(227,`
            `),l(),e(228,`
          `),l(),e(229,`
          `),n(230,"div",38),e(231,`
            `),n(232,"button",39),e(233,"Cancel"),l(),e(234,`
            `),n(235,"button",40),e(236,"Submit"),l(),e(237,`
          `),l(),e(238,`
        `),l(),e(239,`

      `),l(),e(240,`
    `),l(),e(241,`
  `),l(),e(242,`
`),l()),i&2){let s,a,c,F,S,R,T,I,D,w,X,he,ne,le,Ee,re,oe,we,ae,me,Te,de,_e,Ie,se,pe,ue,ge,ce;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.batch.processing_method_id),d("ngClass",u(57,Z,((s=t.itemForm.get("processing_method_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("processing_method_id"))==null?null:s.dirty)||((s=t.itemForm.get("processing_method_id"))==null?null:s.touched)))),m(5),d("ngForOf",t.mProcessingMethods),m(3),d("ngIf",((a=t.itemForm.get("processing_method_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("processing_method_id"))==null?null:a.dirty)||((a=t.itemForm.get("processing_method_id"))==null?null:a.touched))),m(11),f("ngModel",t.item.batch.processing_type_id),d("ngClass",u(59,Z,((c=t.itemForm.get("processing_type_id"))==null?null:c.invalid)&&(((c=t.itemForm.get("processing_type_id"))==null?null:c.dirty)||((c=t.itemForm.get("processing_type_id"))==null?null:c.touched)))),m(5),d("ngForOf",t.mProcessingTypes),m(3),d("ngIf",((F=t.itemForm.get("processing_type_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("processing_type_id"))==null?null:F.dirty)||((F=t.itemForm.get("processing_type_id"))==null?null:F.touched))),m(57),f("ngModel",t.item.batch.parchment_1),d("ngClass",u(61,Z,((S=t.itemForm.get("parchment_1"))==null?null:S.invalid)&&(((S=t.itemForm.get("parchment_1"))==null?null:S.dirty)||((S=t.itemForm.get("parchment_1"))==null?null:S.touched))))("readonly",((R=t.itemForm.get("processing_type_id"))==null?null:R.value)==2),m(2),d("ngIf",((T=t.itemForm.get("parchment_1"))==null?null:T.invalid)&&(((T=t.itemForm.get("parchment_1"))==null?null:T.dirty)||((T=t.itemForm.get("parchment_1"))==null?null:T.touched))),m(5),f("ngModel",t.item.batch.parchment_2),d("ngClass",u(63,Z,((I=t.itemForm.get("parchment_2"))==null?null:I.invalid)&&(((I=t.itemForm.get("parchment_2"))==null?null:I.dirty)||((I=t.itemForm.get("parchment_2"))==null?null:I.touched))))("readonly",((D=t.itemForm.get("processing_type_id"))==null?null:D.value)==2),m(2),d("ngIf",((w=t.itemForm.get("parchment_2"))==null?null:w.invalid)&&(((w=t.itemForm.get("parchment_2"))==null?null:w.dirty)||((w=t.itemForm.get("parchment_2"))==null?null:w.touched))),m(5),f("ngModel",t.item.batch.parchment_3),d("ngClass",u(65,Z,((X=t.itemForm.get("parchment_3"))==null?null:X.invalid)&&(((X=t.itemForm.get("parchment_3"))==null?null:X.dirty)||((X=t.itemForm.get("parchment_3"))==null?null:X.touched))))("readonly",((he=t.itemForm.get("processing_type_id"))==null?null:he.value)==2),m(2),d("ngIf",((ne=t.itemForm.get("parchment_3"))==null?null:ne.invalid)&&(((ne=t.itemForm.get("parchment_3"))==null?null:ne.dirty)||((ne=t.itemForm.get("parchment_3"))==null?null:ne.touched))),m(5),f("ngModel",t.item.batch.parchment_light),d("ngClass",u(67,Z,((le=t.itemForm.get("parchment_light"))==null?null:le.invalid)&&(((le=t.itemForm.get("parchment_light"))==null?null:le.dirty)||((le=t.itemForm.get("parchment_light"))==null?null:le.touched))))("readonly",((Ee=t.itemForm.get("processing_type_id"))==null?null:Ee.value)==2),m(2),d("ngIf",((re=t.itemForm.get("parchment_light"))==null?null:re.invalid)&&(((re=t.itemForm.get("parchment_light"))==null?null:re.dirty)||((re=t.itemForm.get("parchment_light"))==null?null:re.touched))),m(5),f("ngModel",t.item.batch.naturals),d("ngClass",u(69,Z,((oe=t.itemForm.get("naturals"))==null?null:oe.invalid)&&(((oe=t.itemForm.get("naturals"))==null?null:oe.dirty)||((oe=t.itemForm.get("naturals"))==null?null:oe.touched))))("readonly",((we=t.itemForm.get("processing_type_id"))==null?null:we.value)!=2),m(2),d("ngIf",((ae=t.itemForm.get("naturals"))==null?null:ae.invalid)&&(((ae=t.itemForm.get("naturals"))==null?null:ae.dirty)||((ae=t.itemForm.get("naturals"))==null?null:ae.touched))),m(5),f("ngModel",t.item.batch.mbuni),d("ngClass",u(71,Z,((me=t.itemForm.get("mbuni"))==null?null:me.invalid)&&(((me=t.itemForm.get("mbuni"))==null?null:me.dirty)||((me=t.itemForm.get("mbuni"))==null?null:me.touched))))("readonly",((Te=t.itemForm.get("processing_type_id"))==null?null:Te.value)==2),m(2),d("ngIf",((de=t.itemForm.get("mbuni"))==null?null:de.invalid)&&(((de=t.itemForm.get("mbuni"))==null?null:de.dirty)||((de=t.itemForm.get("mbuni"))==null?null:de.touched))),m(5),f("ngModel",t.item.batch.clean_coffee),d("ngClass",u(73,Z,((_e=t.itemForm.get("clean_coffee"))==null?null:_e.invalid)&&(((_e=t.itemForm.get("clean_coffee"))==null?null:_e.dirty)||((_e=t.itemForm.get("clean_coffee"))==null?null:_e.touched))))("readonly",((Ie=t.itemForm.get("processing_type_id"))==null?null:Ie.value)==2),m(2),d("ngIf",((se=t.itemForm.get("clean_coffee"))==null?null:se.invalid)&&(((se=t.itemForm.get("clean_coffee"))==null?null:se.dirty)||((se=t.itemForm.get("clean_coffee"))==null?null:se.touched))),m(5),f("ngModel",t.item.batch.total_processed_coffee),d("ngClass",u(75,Z,((pe=t.itemForm.get("total_processed_coffee"))==null?null:pe.invalid)&&(((pe=t.itemForm.get("total_processed_coffee"))==null?null:pe.dirty)||((pe=t.itemForm.get("total_processed_coffee"))==null?null:pe.touched)))),m(2),d("ngIf",((ue=t.itemForm.get("total_processed_coffee"))==null?null:ue.invalid)&&(((ue=t.itemForm.get("total_processed_coffee"))==null?null:ue.dirty)||((ue=t.itemForm.get("total_processed_coffee"))==null?null:ue.touched))),m(16),f("ngModel",t.item.batch.moisture_content),d("ngClass",u(77,Z,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),d("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(11),f("ngModel",t.item.batch.fermentation_start_date),d("ngClass",u(79,Z,((ge=t.itemForm.get("fermentation_start_date"))==null?null:ge.invalid)&&(((ge=t.itemForm.get("fermentation_start_date"))==null?null:ge.dirty)||((ge=t.itemForm.get("fermentation_start_date"))==null?null:ge.touched)))),m(2),d("ngIf",((ce=t.itemForm.get("fermentation_start_date"))==null?null:ce.invalid)&&(((ce=t.itemForm.get("fermentation_start_date"))==null?null:ce.dirty)||((ce=t.itemForm.get("fermentation_start_date"))==null?null:ce.touched))),m(11),f("ngModel",t.item.batch.fermentation_end_date),d("ngClass",u(81,Z,t.itemForm.get("fermentation_end_date").invalid&&(t.itemForm.get("fermentation_end_date").dirty||t.itemForm.get("fermentation_end_date").touched))),m(2),d("ngIf",t.itemForm.get("fermentation_end_date").invalid&&(t.itemForm.get("fermentation_end_date").dirty||t.itemForm.get("fermentation_end_date").touched)),m(11),f("ngModel",t.item.batch.drying_start_at),d("ngClass",u(83,Z,t.itemForm.get("drying_start_at").invalid&&(t.itemForm.get("drying_start_at").dirty||t.itemForm.get("drying_start_at").touched))),m(2),d("ngIf",t.itemForm.get("drying_start_at").invalid&&(t.itemForm.get("drying_start_at").dirty||t.itemForm.get("drying_start_at").touched)),m(11),f("ngModel",t.item.batch.drying_end_at),d("ngClass",u(85,Z,t.itemForm.get("drying_end_at").invalid&&(t.itemForm.get("drying_end_at").dirty||t.itemForm.get("drying_end_at").touched))),m(2),d("ngIf",t.itemForm.get("drying_end_at").invalid&&(t.itemForm.get("drying_end_at").dirty||t.itemForm.get("drying_end_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[V,$,B,G,H,A,k,W,q,J,Fe,Me,te,be,Se,z,K,Q,Y],encapsulation:2})}};var ci=r=>({"is-invalid":r});function Sa(r,o){r&1&&M(0,"app-progress")}function Fa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ma(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),_(2,Fa,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("moisture_content").errors)==null?null:i.required)}}function Ea(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function wa(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),_(2,Ea,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehouse_charges").errors)==null?null:i.required)}}function Ta(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ia(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),_(2,Ta,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehoused_at").errors)==null?null:i.required)}}function Pa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Na(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),_(2,Pa,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("remarks").errors)==null?null:i.required)}}var fi=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.router=t;this.fb=s;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({moisture_content:["",g.required],warehouse_charges:["",g.required],warehoused_at:["",g.required],remarks:["",g.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.warehousingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-warehousing"]],standalone:!1,decls:79,vars:23,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","warehouse_charges",1,"col-form-label","required"],["formControlName","warehouse_charges","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"col-md-12"],["for","warehoused_at",1,"col-form-label","required"],["formControlName","warehoused_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"]],template:function(i,t){i&1&&(_(0,Sa,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),n(11,"div",4),e(12,`
              `),n(13,"div",5),e(14,`
                `),n(15,"div",6),e(16,`
                  `),n(17,"label",7),e(18,"Moisture Content (%):"),l(),e(19,`
                  `),n(20,"input",8),h("ngModelChange",function(a){return v(t.item.batch.moisture_content,a)||(t.item.batch.moisture_content=a),a}),l(),e(21,`
                  `),_(22,Ma,4,1,"div",9),e(23,`
                `),l(),e(24,`
              `),l(),e(25,`
              `),n(26,"div",5),e(27,`
                `),n(28,"div",6),e(29,`
                  `),n(30,"label",10),e(31,"Warehouse Charges (USD):"),l(),e(32,`
                  `),n(33,"input",11),h("ngModelChange",function(a){return v(t.item.batch.warehouse_charges,a)||(t.item.batch.warehouse_charges=a),a}),l(),e(34,`
                  `),_(35,wa,4,1,"div",9),e(36,`
                `),l(),e(37,`
              `),l(),e(38,`
              `),n(39,"div",12),e(40,`
                `),n(41,"div",6),e(42,`
                  `),n(43,"label",13),e(44,"Warehoused At:"),l(),e(45,`
                  `),n(46,"input",14),h("ngModelChange",function(a){return v(t.item.batch.warehoused_at,a)||(t.item.batch.warehoused_at=a),a}),l(),e(47,`
                  `),_(48,Ia,4,1,"div",9),e(49,`
                `),l(),e(50,`
              `),l(),e(51,`
              `),n(52,"div",12),e(53,`
                `),n(54,"div",6),e(55,`
                  `),n(56,"label",15),e(57,"Remarks e.g., Designated, assigned warehouse, etc:"),l(),e(58,`
                  `),n(59,"textarea",16),h("ngModelChange",function(a){return v(t.item.batch.remarks,a)||(t.item.batch.remarks=a),a}),l(),e(60,`
                  `),_(61,Na,4,1,"div",9),e(62,`
                `),l(),e(63,`
              `),l(),e(64,`
            `),l(),e(65,`
          `),n(66,"div",17),e(67,`
            `),n(68,"button",18),e(69,"Cancel"),l(),e(70,`
            `),n(71,"button",19),e(72,"Submit"),l(),e(73,`
          `),l(),e(74,`
        `),l(),e(75,`

      `),l(),e(76,`
    `),l(),e(77,`
  `),l(),e(78,`
`),l()),i&2&&(d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.batch.moisture_content),d("ngClass",u(15,ci,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),d("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(11),f("ngModel",t.item.batch.warehouse_charges),d("ngClass",u(17,ci,t.itemForm.get("warehouse_charges").invalid&&(t.itemForm.get("warehouse_charges").dirty||t.itemForm.get("warehouse_charges").touched))),m(2),d("ngIf",t.itemForm.get("warehouse_charges").invalid&&(t.itemForm.get("warehouse_charges").dirty||t.itemForm.get("warehouse_charges").touched)),m(11),f("ngModel",t.item.batch.warehoused_at),d("ngClass",u(19,ci,t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched))),m(2),d("ngIf",t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched)),m(11),f("ngModel",t.item.batch.remarks),d("ngClass",u(21,ci,t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched))),m(2),d("ngIf",t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched)),m(10),d("disabled",t.itemForm.invalid))},dependencies:[V,B,G,H,A,k,W,q,J,te,be,z,K,Q,Y],encapsulation:2})}};var Aa=r=>({"is-invalid":r});function ka(r,o){r&1&&M(0,"app-progress")}function Wa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function qa(r,o){if(r&1&&(n(0,"div",13),e(1,`
                  `),_(2,Wa,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("dispatched_at").errors)==null?null:i.required)}}var vi=class r{constructor(o,i,t,s,a){this.mCoffeeOperationService=o;this.mToastrService=i;this.router=t;this.fb=s;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({dispatched_at:["",g.required]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.dispatchingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(ee),y(ie),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-dispatching"]],standalone:!1,decls:40,vars:8,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","dispatched_at",1,"col-form-label","required"],["formControlName","dispatched_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"]],template:function(i,t){i&1&&(_(0,ka,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),C("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Dispatched At:"),l(),e(19,`
                `),n(20,"input",8),h("ngModelChange",function(a){return v(t.item.batch.dispatched_at,a)||(t.item.batch.dispatched_at=a),a}),l(),e(21,`
                `),_(22,qa,4,1,"div",9),e(23,`
              `),l(),e(24,`
            `),l(),e(25,`

          `),l(),e(26,`
          `),n(27,"div",10),e(28,`
            `),n(29,"button",11),e(30,"Cancel"),l(),e(31,`
            `),n(32,"button",12),e(33,"Submit"),l(),e(34,`
          `),l(),e(35,`
        `),l(),e(36,`

      `),l(),e(37,`
    `),l(),e(38,`
  `),l(),e(39,`
`),l()),i&2&&(d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),f("ngModel",t.item.batch.dispatched_at),d("ngClass",u(6,Aa,t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched))),m(2),d("ngIf",t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched)),m(10),d("disabled",t.itemForm.invalid))},dependencies:[V,B,G,H,A,k,W,q,J,te,z,K,Q,Y],encapsulation:2})}};function Ha(r,o){r&1&&M(0,"app-progress")}function Oa(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),b(i.item.traceability_mark)}}function Ra(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),b(i.item.grower==null?null:i.item.grower.name)}}function Da(r,o){if(r&1&&(n(0,"div",12),e(1),Ce(2,"date"),l()),r&2){let i=p();m(),b(Oe(2,1,i.item==null?null:i.item.created_at))}}function Ga(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),b(i.item.stage==null?null:i.item.stage.name)}}function ja(r,o){r&1&&(n(0,"div"),e(1,`
                    `),M(2,"app-aggregation"),e(3,`
                  `),l())}function Va(r,o){r&1&&(n(0,"div"),e(1,`
                    `),M(2,"app-processing"),e(3,`
                  `),l())}function Ua(r,o){r&1&&(n(0,"div"),e(1,`
                    `),M(2,"app-milling"),e(3,`
                  `),l())}function za(r,o){r&1&&(n(0,"div"),e(1,`
                    `),M(2,"app-warehousing"),e(3,`
                  `),l())}function Ka(r,o){r&1&&(n(0,"div"),e(1,`
                    `),M(2,"app-dispatching"),e(3,`
                  `),l())}var hi=class r{constructor(o,i,t){this.mCoffeeOperationService=o;this.mToastrService=i;this.route=t;this.mProgress=P(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(O),y(L),y(U))}}static{this.\u0275cmp=N({type:r,selectors:[["app-process"]],standalone:!1,decls:82,vars:11,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-3"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"text-muted"]],template:function(i,t){i&1&&(_(0,Ha,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div"),e(10,`
          `),n(11,"div",3),e(12,`
            `),n(13,"div",4),e(14,`
              `),n(15,"div",5),e(16,`
                `),n(17,"label",6),e(18,"Traceability Mark:"),l(),e(19,`
                `),_(20,Oa,2,1,"div",7),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),n(24,"div",4),e(25,`
              `),n(26,"div",5),e(27,`
                `),n(28,"label",6),e(29,"Grower:"),l(),e(30,`
                `),_(31,Ra,2,1,"div",7),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),n(35,"div",4),e(36,`
              `),n(37,"div",5),e(38,`
                `),n(39,"label",6),e(40,"Created At:"),l(),e(41,`
                `),_(42,Da,3,3,"div",7),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),n(46,"div",4),e(47,`
              `),n(48,"div",5),e(49,`
                `),n(50,"label",6),e(51,"Stage:"),l(),e(52,`
                `),_(53,Ga,2,1,"div",7),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),n(57,"div",8),e(58,`
              `),n(59,"fieldset",9),e(60,`
                `),n(61,"legend",10)(62,"h6",11),e(63),l()(),e(64,`
                  `),_(65,ja,4,0,"div",0),e(66,`
                  `),_(67,Va,4,0,"div",0),e(68,`
                  `),_(69,Ua,4,0,"div",0),e(70,`
                  `),_(71,za,4,0,"div",0),e(72,`
                  `),_(73,Ka,4,0,"div",0),e(74,`
              `),l(),e(75,`
            `),l(),e(76,`
          `),l(),e(77,`
        `),l(),e(78,`

      `),l(),e(79,`
    `),l(),e(80,`
  `),l(),e(81,`
`),l()),i&2&&(d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.grower),m(11),d("ngIf",t.item.created_at),m(11),d("ngIf",t.item.stage),m(10),j("",t.item.stage==null?null:t.item.stage.name," Execution"),m(2),d("ngIf",t.item.stage_id==1),m(2),d("ngIf",t.item.stage_id==2),m(2),d("ngIf",t.item.stage_id==3),m(2),d("ngIf",t.item.stage_id==4),m(2),d("ngIf",t.item.stage_id==5))},dependencies:[B,H,A,k,W,q,pi,ui,gi,fi,vi,Re],encapsulation:2})}};var Ja=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:_i,data:{title:"Coffee Operations"}},{path:"create",component:mi,data:{title:"Coffee Operations / Create"}},{path:"edit/:id",component:di,data:{title:"Coffee Operations / Edit"}},{path:"show/:id",component:si,data:{title:"Coffee Operations / Show"}},{path:"process/:id",component:hi,data:{title:"Coffee Operations / Process"}}],yi=class r{static{this.\u0275fac=function(i){return new(i||r)}}static{this.\u0275mod=ri({type:r})}static{this.\u0275inj=li({imports:[ai,Ci.forChild(Ja),Ci]})}};var Ki=class r{static{this.\u0275fac=function(i){return new(i||r)}}static{this.\u0275mod=ri({type:r})}static{this.\u0275inj=li({imports:[ai,yi,Di,Bi,ki,Wi,qi,Li,Ri,Vi,Ni]})}};export{Ki as CoffeeOperationModule};
