import{a as O}from"./chunk-RO3ZYKNO.js";import{a as ji}from"./chunk-D5MIKHAE.js";import{b as Y,c as g,d as J,e as Q,f as qi,g as Li,h as X,i as Te,j as Z,k as $,l as ce,m as fe,n as he,o as _e,p as ki}from"./chunk-BM53EE3Q.js";import{a as R}from"./chunk-JOK5E7DV.js";import{c as Ee,e as H}from"./chunk-YB65XEJN.js";import{$ as Ti,Ca as Ni,Da as Bi,Ea as Ai,G as fi,Ja as Wi,M as Fi,R as Mi,X as W,Y as q,_ as Ei,c as U,d as z,e as A,f as Si,g as ni,ia as wi,j as li,ka as L,la as k,na as Ii,ta as Pi,v as K,x as pe,y as V}from"./chunk-CXDIAI54.js";import{Cb as d,Cc as Zt,Db as i,Dc as $t,Eb as n,Fb as S,Gc as ei,Jb as Yt,Kb as Jt,Na as yi,Ob as Me,Sa as m,Sb as x,T as ti,Ub as _,aa as Se,ab as y,ba as Fe,cc as zt,fb as B,gb as ii,hc as e,ic as b,jc as j,kc as Qt,lb as s,lc as c,ma as N,mc as f,nc as h,rc as D,sc as Xt,tc as Ci,vc as xi,wc as u,xc as ci,zc as bi}from"./chunk-OA5LGREU.js";import{e as Gi}from"./chunk-2WH2EVR6.js";var qe=r=>({"is-invalid":r}),Ui=(r,o)=>l=>{let t=Se(o).$implicit;return Fe(l.id===t.id)};function zi(r,o){r&1&&S(0,"app-progress")}function Ki(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function Yi(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ji(r,o){if(r&1&&(i(0,"div",25),e(1,`
                  `),s(2,Yi,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("user_id"))==null||l.errors==null?null:l.errors.required)}}function Qi(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function Xi(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Zi(r,o){if(r&1&&(i(0,"div",25),e(1,`
                  `),s(2,Xi,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("stage_id"))==null||l.errors==null?null:l.errors.required)}}function $i(r,o){if(r&1){let l=Me();i(0,"div",29),e(1,`
                            `),i(2,"input",30),x("change",function(p){let a=Se(l).$implicit,v=_(2);return Fe(v.onDeliveryChange(a,p))}),n(),e(3,`
                            `),i(4,"label",31),e(5),n(),e(6,`
                          `),n()}if(r&2){let l=o.$implicit,t=_(2);m(2),d("id","delivery_"+l.id)("checked",t.mSelectedDeliveries.includes(l.id)),m(2),d("for","delivery_"+l.id),m(),Qt("",l.delivery_number," (",l.coffee_form==null?null:l.coffee_form.name,")")}}function en(r,o){if(r&1&&(i(0,"div",5),e(1,`
                      `),i(2,"div",6),e(3,`
                        `),i(4,"label",26),e(5,"Coffee Deliveries:"),n(),e(6,`
                        `),i(7,"div",27),e(8,`
                          `),s(9,$i,7,5,"div",28),e(10,`
                        `),n(),e(11,`
                      `),n(),e(12,`
                    `),n()),r&2){let l=_();m(9),d("ngForOf",l.mDeliveries)}}function tn(r,o){if(r&1&&(i(0,"span",33),e(1),n()),r&2){let l=_().$implicit;m(),j("(",l.coffee_form==null?null:l.coffee_form.name,")")}}function nn(r,o){if(r&1){let l=Me();i(0,"div",29),e(1,`
                            `),i(2,"input",30),x("change",function(p){let a=Se(l).$implicit,v=_(2);return Fe(v.onBatchChange(a,p))}),n(),e(3,`
                            `),i(4,"label",31),e(5),s(6,tn,2,1,"span",32),n(),e(7,`
                          `),n()}if(r&2){let l=o.$implicit,t=_(2);m(2),d("id","batch_"+l.id)("checked",t.mSelectedBatches.some(Ci(5,Ui,o))),m(2),d("for","batch_"+l.id),m(),j("",l.batch_number," "),m(),d("ngIf",l.coffee_form)}}function ln(r,o){if(r&1&&(i(0,"div",5),e(1,`
                      `),i(2,"div",6),e(3,`
                        `),i(4,"label",26),e(5,"Coffee Batches:"),n(),e(6,`
                        `),i(7,"div",27),e(8,`
                          `),s(9,nn,8,6,"div",28),e(10,`
                        `),n(),e(11,`
                      `),n(),e(12,`
                    `),n()),r&2){let l=_();m(9),d("ngForOf",l.mBatches)}}function rn(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function on(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function an(r,o){if(r&1&&(i(0,"div",25),e(1,`
                          `),s(2,on,2,0,"div",0),e(3,`
                        `),n()),r&2){let l,t=_(2);m(2),d("ngIf",(l=t.itemForm.get("factory_id"))==null||l.errors==null?null:l.errors.required)}}function mn(r,o){if(r&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",5),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",34),e(7,"Factory:"),n(),e(8,`
                        `),i(9,"select",35),e(10,`
                          `),i(11,"option",9),e(12,"--- Select factory ---"),n(),e(13,`
                          `),s(14,rn,2,3,"option",10),e(15,`
                        `),n(),e(16,`
                        `),s(17,an,4,1,"div",11),e(18,`
                      `),n(),e(19,`
                    `),n(),e(20,`
                  `),n()),r&2){let l,t,p=_();m(9),d("ngClass",u(3,qe,((l=p.itemForm.get("factory_id"))==null?null:l.invalid)&&(((l=p.itemForm.get("factory_id"))==null?null:l.dirty)||((l=p.itemForm.get("factory_id"))==null?null:l.touched)))),m(5),d("ngForOf",p.mFactories),m(3),d("ngIf",((t=p.itemForm.get("factory_id"))==null?null:t.invalid)&&(((t=p.itemForm.get("factory_id"))==null?null:t.dirty)||((t=p.itemForm.get("factory_id"))==null?null:t.touched)))}}function dn(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function sn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function pn(r,o){if(r&1&&(i(0,"div",25),e(1,`
                          `),s(2,sn,2,0,"div",0),e(3,`
                        `),n()),r&2){let l,t=_(2);m(2),d("ngIf",(l=t.itemForm.get("miller_id"))==null||l.errors==null?null:l.errors.required)}}function _n(r,o){if(r&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",5),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",36),e(7,"Miller:"),n(),e(8,`
                        `),i(9,"select",37),e(10,`
                          `),i(11,"option",9),e(12,"--- Select miller ---"),n(),e(13,`
                          `),s(14,dn,2,3,"option",10),e(15,`
                        `),n(),e(16,`
                        `),s(17,pn,4,1,"div",11),e(18,`
                      `),n(),e(19,`
                    `),n(),e(20,`
                  `),n()),r&2){let l,t,p=_();m(9),d("ngClass",u(3,qe,((l=p.itemForm.get("miller_id"))==null?null:l.invalid)&&(((l=p.itemForm.get("miller_id"))==null?null:l.dirty)||((l=p.itemForm.get("miller_id"))==null?null:l.touched)))),m(5),d("ngForOf",p.mCoffeeMillers),m(3),d("ngIf",((t=p.itemForm.get("miller_id"))==null?null:t.invalid)&&(((t=p.itemForm.get("miller_id"))==null?null:t.dirty)||((t=p.itemForm.get("miller_id"))==null?null:t.touched)))}}function un(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function gn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function cn(r,o){if(r&1&&(i(0,"div",25),e(1,`
                          `),s(2,gn,2,0,"div",0),e(3,`
                        `),n()),r&2){let l,t=_(2);m(2),d("ngIf",(l=t.itemForm.get("warehouse_id"))==null||l.errors==null?null:l.errors.required)}}function fn(r,o){if(r&1&&(i(0,"option",24),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.application_number)}}function hn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function vn(r,o){if(r&1&&(i(0,"div",25),e(1,`
                          `),s(2,hn,2,0,"div",0),e(3,`
                        `),n()),r&2){let l,t=_(2);m(2),d("ngIf",(l=t.itemForm.get("movement_permit_id"))==null||l.errors==null?null:l.errors.required)}}function yn(r,o){if(r&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",38),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",39),e(7,"Warehouse:"),n(),e(8,`
                        `),i(9,"select",40),e(10,`
                          `),i(11,"option",9),e(12,"--- Select warehouse ---"),n(),e(13,`
                          `),s(14,un,2,3,"option",10),e(15,`
                        `),n(),e(16,`
                        `),s(17,cn,4,1,"div",11),e(18,`
                      `),n(),e(19,`
                    `),n(),e(20,`
                    `),i(21,"div",38),e(22,`
                      `),i(23,"div",6),e(24,`
                        `),i(25,"label",41),e(26,"Movement MovementPermit:"),n(),e(27,`
                        `),i(28,"select",42),e(29,`
                          `),i(30,"option",9),e(31,"--- Select permit ---"),n(),e(32,`
                          `),s(33,fn,2,3,"option",10),e(34,`
                        `),n(),e(35,`
                        `),s(36,vn,4,1,"div",11),e(37,`
                      `),n(),e(38,`
                    `),n(),e(39,`
                  `),n()),r&2){let l,t,p,a,v=_();m(9),d("ngClass",u(6,qe,((l=v.itemForm.get("warehouse_id"))==null?null:l.invalid)&&(((l=v.itemForm.get("warehouse_id"))==null?null:l.dirty)||((l=v.itemForm.get("warehouse_id"))==null?null:l.touched)))),m(5),d("ngForOf",v.mWarehouses),m(3),d("ngIf",((t=v.itemForm.get("warehouse_id"))==null?null:t.invalid)&&(((t=v.itemForm.get("warehouse_id"))==null?null:t.dirty)||((t=v.itemForm.get("warehouse_id"))==null?null:t.touched))),m(11),d("ngClass",u(8,qe,((p=v.itemForm.get("movement_permit_id"))==null?null:p.invalid)&&(((p=v.itemForm.get("movement_permit_id"))==null?null:p.dirty)||((p=v.itemForm.get("movement_permit_id"))==null?null:p.touched)))),m(5),d("ngForOf",v.mMovementPermits),m(3),d("ngIf",((a=v.itemForm.get("movement_permit_id"))==null?null:a.invalid)&&(((a=v.itemForm.get("movement_permit_id"))==null?null:a.dirty)||((a=v.itemForm.get("movement_permit_id"))==null?null:a.touched)))}}function Cn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function xn(r,o){if(r&1&&(i(0,"div",25),e(1,`
                          `),s(2,Cn,2,0,"div",0),e(3,`
                        `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("input_weight").errors)==null?null:l.required)}}var ri=class r{constructor(o,l,t,p,a){this.mCoffeeOperationService=o;this.mToastrService=l;this.mAppContextService=t;this.router=p;this.fb=a;this.mProgress=N(!1);this.mSelectedDeliveries=[];this.mSelectedBatches=[];this.itemForm=this.fb.group({user_id:["",g.required],stage_id:["",g.required],deliveries:[[]],batches:[[]],moisture_content:["",g.nullValidator],input_weight:["",g.required],coffee_form_id:["",g.nullValidator],factory_id:["",g.nullValidator],miller_id:["",g.nullValidator],warehouse_id:["",g.nullValidator],movement_permit_id:["",g.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){this.mProgress.set(!0),o.deliveries=this.mSelectedDeliveries,o.batches=this.mSelectedBatches,this.mCoffeeOperationService.createItem(o).subscribe({next:l=>{l&&(this.mToastrService.success(l.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mDealers=o.data.dealers,this.mOperationStages=o.data.operation_stages,this.mProcessingMethods=o.data.processing_methods,this.mCoffeeMillers=o.data.coffee_millers,this.mWarehouses=o.data.warehouses,this.mMovementPermits=o.data.movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onDealerStageChange(o,l){if(!o||!l)return;this.mSelectedDeliveries=[];let t={dealer_id:o,stage_id:l};this.mProgress.set(!0),this.mCoffeeOperationService.filterBatchesAndDeliveries(t).subscribe({next:p=>{p&&(this.mFactories=p.data.factories,this.mDeliveries=p.data.coffee_deliveries,this.mBatches=p.data.coffee_batches,this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}})}onDeliveryChange(o,l){if(l.target.checked){if(this.mSelectedDeliveries.some(v=>String(v.coffee_form_id)!==String(o.coffee_form_id))){this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedDeliveries[0].coffee_form?.name}`),l.target.checked=!1;return}this.mSelectedDeliveries.some(v=>v.id===o.id)||this.mSelectedDeliveries.push(o)}else this.mSelectedDeliveries=this.mSelectedDeliveries.filter(a=>a.id!==o.id);this.itemForm.patchValue({delivery_id:this.mSelectedDeliveries.map(a=>a.id),coffee_form_id:this.mSelectedDeliveries[0].coffee_form?.id});let p=this.mSelectedDeliveries.reduce((a,v)=>a+Number(v.weight||0),0);this.itemForm.patchValue({input_weight:p})}onBatchChange(o,l){l.target.checked?this.mSelectedBatches.some(a=>a.id===o.id)||this.mSelectedBatches.push(o):this.mSelectedBatches=this.mSelectedBatches.filter(a=>a.id!==o.id);let p=this.mSelectedBatches.reduce((a,v)=>a+Number(v.input_weight||0),0);this.itemForm.patchValue({input_weight:p,coffee_form_id:this.mSelectedBatches[0].coffee_form?.id??null})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(Ee),y(pe),y(_e))}}static{this.\u0275cmp=B({type:r,selectors:[["app-create"]],standalone:!1,decls:111,vars:22,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","user_id",1,"col-form-label","required"],["formControlName","user_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","stage_id",1,"col-form-label","required"],["formControlName","stage_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],["class","col-md-12",4,"ngIf"],["class","row",4,"ngIf"],["for","input_weight",1,"col-form-label","required"],["formControlName","input_weight","type","number","readonly","",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],["class","text-muted",4,"ngIf"],[1,"text-muted"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"ngClass"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngClass"],[1,"col-md-6"],["for","warehouse_id",1,"col-form-label","required"],["formControlName","warehouse_id","type","text",1,"form-control",3,"ngClass"],["for","movement_permit_id",1,"col-form-label","required"],["formControlName","movement_permit_id","type","text",1,"form-control",3,"ngClass"]],template:function(l,t){if(l&1&&(s(0,zi,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Dealer:"),n(),e(19,`
                `),i(20,"select",8),x("change",function(){let a;return t.onDealerStageChange((a=t.itemForm.get("user_id"))==null?null:a.value,(a=t.itemForm.get("stage_id"))==null?null:a.value)}),e(21,`
                  `),i(22,"option",9),e(23,"--- Select dealer ---"),n(),e(24,`
                  `),s(25,Ki,2,3,"option",10),e(26,`
                `),n(),e(27,`
                `),s(28,Ji,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),i(32,"div",5),e(33,`
              `),i(34,"div",6),e(35,`
                `),i(36,"label",12),e(37,"Stage:"),n(),e(38,`
                `),i(39,"select",13),x("change",function(){let a;return t.onDealerStageChange((a=t.itemForm.get("user_id"))==null?null:a.value,(a=t.itemForm.get("stage_id"))==null?null:a.value)}),e(40,`
                  `),i(41,"option",9),e(42,"--- Select stage ---"),n(),e(43,`
                  `),s(44,Qi,2,3,"option",10),e(45,`
                `),n(),e(46,`
                `),s(47,Zi,4,1,"div",11),e(48,`
              `),n(),e(49,`
            `),n(),e(50,`
            `),i(51,"div",5),e(52,`
              `),i(53,"fieldset",14),e(54,`
                `),i(55,"legend",15)(56,"h6",16),e(57,"Operation Details"),n()(),e(58,`
                  `),e(59,`
                  `),i(60,"div",4),e(61,`
                    `),e(62,`
                    `),s(63,en,13,1,"div",17),e(64,`
                    `),e(65,`
                    `),s(66,ln,13,1,"div",17),e(67,`
                  `),n(),e(68,`
                  `),e(69,`
                  `),s(70,mn,21,5,"div",18),e(71,`
                  `),e(72,`
                  `),s(73,_n,21,5,"div",18),e(74,`
                  `),e(75,`
                  `),s(76,yn,40,10,"div",18),e(77,`
                  `),e(78,`
                  `),i(79,"div",4),e(80,`
                    `),i(81,"div",5),e(82,`
                      `),i(83,"div",6),e(84,`
                        `),i(85,"label",19),e(86,"Total Weight (Kg):"),n(),e(87,`
                        `),S(88,"input",20),e(89,`
                        `),s(90,xn,4,1,"div",11),e(91,`
                      `),n(),e(92,`
                    `),n(),e(93,`
                  `),n(),e(94,`
              `),n(),e(95,`
            `),n(),e(96,`
          `),n(),e(97,`

          `),i(98,"div",21),e(99,`
            `),i(100,"button",22),e(101,"Cancel"),n(),e(102,`
            `),i(103,"button",23),e(104,"Submit"),n(),e(105,`
          `),n(),e(106,`

        `),n(),e(107,`

      `),n(),e(108,`
    `),n(),e(109,`
  `),n(),e(110,`
`),n()),l&2){let p,a,v,F,E,I,T,w,P;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(16,qe,((p=t.itemForm.get("user_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("user_id"))==null?null:p.dirty)||((p=t.itemForm.get("user_id"))==null?null:p.touched)))),m(5),d("ngForOf",t.mDealers),m(3),d("ngIf",((a=t.itemForm.get("user_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("user_id"))==null?null:a.dirty)||((a=t.itemForm.get("user_id"))==null?null:a.touched))),m(11),d("ngClass",u(18,qe,((v=t.itemForm.get("stage_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("stage_id"))==null?null:v.dirty)||((v=t.itemForm.get("stage_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mOperationStages),m(3),d("ngIf",((F=t.itemForm.get("stage_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("stage_id"))==null?null:F.dirty)||((F=t.itemForm.get("stage_id"))==null?null:F.touched))),m(16),d("ngIf",((E=t.itemForm.get("stage_id"))==null?null:E.value)==1),m(3),d("ngIf",((I=t.itemForm.get("stage_id"))==null?null:I.value)!=1),m(4),d("ngIf",((T=t.itemForm.get("stage_id"))==null?null:T.value)==2),m(3),d("ngIf",((w=t.itemForm.get("stage_id"))==null?null:w.value)==3),m(3),d("ngIf",((P=t.itemForm.get("stage_id"))==null?null:P.value)==4),m(12),d("ngClass",u(20,qe,t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched))),m(2),d("ngIf",t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched)),m(13),d("disabled",t.itemForm.invalid)}},dependencies:[U,z,A,V,R,W,q,L,k,X,fe,he,Y,Te,ce,J,Q,$,Z],encapsulation:2})}};var vi=r=>({"is-invalid":r});function bn(r,o){r&1&&S(0,"app-progress")}function Sn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Fn(r,o){if(r&1&&(i(0,"div",19),e(1,`
                  `),s(2,Sn,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("id").errors)==null?null:l.required)}}function Mn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function En(r,o){if(r&1&&(i(0,"div",19),e(1,`
                  `),s(2,Mn,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("name").errors)==null?null:l.required)}}function Tn(r,o){if(r&1&&(i(0,"option",20),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function wn(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function In(r,o){if(r&1&&(i(0,"div",19),e(1,`
                  `),s(2,wn,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("type_id"))==null||l.errors==null?null:l.errors.required)}}var oi=class r{constructor(o,l,t,p,a,v){this.mCoffeeOperationService=o;this.mToastrService=l;this.mAppContextService=t;this.router=p;this.fb=a;this.route=v;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({id:["",g.required],name:["",g.required],type_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let l={id:this.item.id,name:o.name,type_id:o.type_id};this.mProgress.set(!0),this.mCoffeeOperationService.updateItem(l).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mRoleTypes=o.data.role_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(Ee),y(pe),y(_e),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-edit"]],standalone:!1,decls:72,vars:19,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","id",1,"col-form-label","required"],["formControlName","id","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(l,t){if(l&1&&(s(0,bn,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Id:"),n(),e(19,`
                `),i(20,"input",8),h("ngModelChange",function(a){return f(t.item.id,a)||(t.item.id=a),a}),n(),e(21,`
                `),s(22,Fn,4,1,"div",9),e(23,`
              `),n(),e(24,`
            `),n(),e(25,`
            `),i(26,"div",5),e(27,`
              `),i(28,"div",6),e(29,`
                `),i(30,"label",10),e(31,"Name:"),n(),e(32,`
                `),i(33,"input",11),h("ngModelChange",function(a){return f(t.item.name,a)||(t.item.name=a),a}),n(),e(34,`
                `),s(35,En,4,1,"div",9),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
            `),i(39,"div",5),e(40,`
              `),i(41,"div",6),e(42,`
                `),i(43,"label",12),e(44,"Type:"),n(),e(45,`
                `),i(46,"select",13),h("ngModelChange",function(a){return f(t.item.type_id,a)||(t.item.type_id=a),a}),e(47,`
                  `),i(48,"option",14),e(49,"--- Select type ---"),n(),e(50,`
                  `),s(51,Tn,2,3,"option",15),e(52,`
                `),n(),e(53,`
                `),s(54,In,4,1,"div",9),e(55,`
              `),n(),e(56,`
            `),n(),e(57,`
          `),n(),e(58,`

          `),i(59,"div",16),e(60,`
            `),i(61,"button",17),e(62,"Cancel"),n(),e(63,`
            `),i(64,"button",18),e(65,"Submit"),n(),e(66,`
          `),n(),e(67,`

        `),n(),e(68,`

      `),n(),e(69,`
    `),n(),e(70,`
  `),n(),e(71,`
`),n()),l&2){let p,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.id),d("ngClass",u(13,vi,t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched))),m(2),d("ngIf",t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched)),m(11),c("ngModel",t.item.name),d("ngClass",u(15,vi,t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched))),m(2),d("ngIf",t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched)),m(11),c("ngModel",t.item.type_id),d("ngClass",u(17,vi,((p=t.itemForm.get("type_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("type_id"))==null?null:p.dirty)||((p=t.itemForm.get("type_id"))==null?null:p.touched)))),m(5),d("ngForOf",t.mRoleTypes),m(3),d("ngIf",((a=t.itemForm.get("type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("type_id"))==null?null:a.dirty)||((a=t.itemForm.get("type_id"))==null?null:a.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[U,z,A,V,R,W,q,L,k,X,fe,he,Y,Te,ce,J,Q,$,Z],encapsulation:2})}};var Hi=Gi(ji());var Pn=r=>({"is-invalid":r}),Nn=(r,o,l,t,p)=>({"chip-dark":r,"chip-warning":o,"chip-info":l,"chip-secondary":t,"chip-success":p}),Bn=(r,o)=>({"bg-warning":r,"bg-success":o}),An=()=>[1],Wn=(r,o)=>({active:r,disabled:o});function qn(r,o){r&1&&S(0,"app-progress")}function Ln(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function kn(r,o){if(r&1&&(i(0,"div",16),e(1,`
                  `),s(2,Ln,2,0,"div",1),e(3,`
                `),n()),r&2){let l=_();m(2),d("ngIf",l.search_term.errors==null?null:l.search_term.errors.required)}}function Hn(r,o){if(r&1){let l=Me();i(0,"button",31),x("click",function(){Se(l);let p=_().$implicit,a=_(2);return Fe(a.onDelete(p))}),S(1,"i",32),n()}}function Rn(r,o){if(r&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),n(),e(4,`
                `),i(5,"td")(6,"a",22),e(7),n()(),e(8,`
                `),i(9,"td")(10,"span",23),e(11),n()(),e(12,`
                `),i(13,"td"),e(14),n(),e(15,`
                `),i(16,"td"),e(17),n(),e(18,`
                `),i(19,"td"),e(20),n(),e(21,`
                `),i(22,"td")(23,"span",24),e(24),n()(),e(25,`
                `),i(26,"td"),e(27),Zt(28,"date"),n(),e(29,`
                `),i(30,"td"),e(31,`
                  `),i(32,"div",25),e(33,`
                    `),i(34,"button",26),S(35,"i",27),n(),e(36,`
                    `),i(37,"button",28),e(38," "),S(39,"i",29),n(),e(40,`
                    `),s(41,Hn,2,0,"button",30),e(42,`
                  `),n(),e(43,`
                `),n(),e(44,`
              `),n()),r&2){let l=o.$implicit,t=o.index,p=_(2);m(3),j("",p.mPageFrom+t,"."),m(3),d("routerLink",Xt("/coffee-operations/show/",l.id)),m(),b(l.traceability_mark),m(3),d("ngClass",bi(21,Nn,l.stage_id==1,l.stage_id==2,l.stage_id==3,l.stage_id==4,l.stage_id==5)),m(),b(l.stage==null?null:l.stage.name),m(3),b(l.user==null?null:l.user.name),m(3),b(l.transaction_number),m(3),b(l.coffee_form==null?null:l.coffee_form.name),m(3),d("routerLink",Xt("/coffee-operations/process/",l.id))("ngClass",ci(27,Bn,(l.batch==null?null:l.batch.status_id)==1,(l.batch==null?null:l.batch.status_id)==2)),m(),b(l.batch==null||l.batch.status==null?null:l.batch.status.name),m(3),b($t(28,19,l.created_at)),m(7),d("routerLink",Xt("/coffee-operations/show/",l.id)),m(3),d("routerLink",Xt("/coffee-operations/edit/",l.id)),m(4),d("ngIf",p.mAppContextService.hasRoles(xi(30,An)))}}function On(r,o){if(r&1&&(i(0,"div",17),e(1,`
          `),i(2,"table",18),e(3,`
            `),i(4,"thead",19),e(5,`
              `),i(6,"tr"),e(7,`
                `),i(8,"th",20),e(9,"#"),n(),e(10,`
                `),i(11,"th",20),e(12,"Traceability Mark"),n(),e(13,`
                `),i(14,"th",20),e(15,"Stage"),n(),e(16,`
                `),i(17,"th",20),e(18,"Dealer"),n(),e(19,`
                `),i(20,"th",20),e(21,"Batch No."),n(),e(22,`
                `),i(23,"th",20),e(24,"Form"),n(),e(25,`
                `),i(26,"th",20),e(27,"Status"),n(),e(28,`
                `),i(29,"th",20),e(30,"Created"),n(),e(31,`
                `),i(32,"th",20),e(33,"Action"),n(),e(34,`
              `),n(),e(35,`
            `),n(),e(36,`
            `),i(37,"tbody"),e(38,`
              `),s(39,Rn,45,31,"tr",21),e(40,`
            `),n(),e(41,`
          `),n(),e(42,`
        `),n()),r&2){let l=_();m(39),d("ngForOf",l.mTransactions)}}function Dn(r,o){if(r&1){let l=Me();i(0,"li",35),e(1,`
              `),i(2,"a",36),x("click",function(){let p=Se(l).$implicit,a=_(2);return Fe(a.onChangePage(p.url))}),n(),e(3,`
            `),n()}if(r&2){let l=o.$implicit;d("ngClass",ci(2,Wn,l.active,!l.url)),m(2),d("innerHTML",l.label,yi)}}function Vn(r,o){if(r&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",33),e(3,`
            `),s(4,Dn,4,5,"li",34),e(5,`
          `),n(),e(6,`
        `),n()),r&2){let l=_();m(4),d("ngForOf",l.links)}}function Gn(r,o){r&1&&(e(0,`
          `),i(1,"p",37),e(2,"No items"),n(),e(3,`
        `))}var ai=class r{constructor(o,l,t){this.mCoffeeOperationService=o;this.mToastrService=l;this.mAppContextService=t;this.mTransactions={};this.links=[];this.mProgress=N(!1)}ngOnInit(){this.index(),this.search_term=new Li("",g.required),this.itemForm=new qi({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeOperationService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mTransactions=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mCoffeeOperationService.paginateItems(o).subscribe({next:l=>{l&&(this.mPageFrom=l.from,this.mTransactions=l.data,this.links=l.links,this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onDelete(o){Hi.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.traceability_mark+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeOperationService.deleteItem(o).subscribe({next:p=>{p&&(this.mTransactions=this.mTransactions.filter(a=>a.id!==o.id),this.mToastrService.warning(p.message),this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:l=>{l&&(this.mTransactions=l.salutations,this.mToastrService.success(l.message),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:l=>{l&&(this.mTransactions=l.data,this.mToastrService.success(l.message),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(Ee))}}static{this.\u0275cmp=B({type:r,selectors:[["app-index"]],standalone:!1,decls:54,vars:10,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-operations/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm",3,"disabled"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"chip","chip-sm",3,"ngClass"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(l,t){if(l&1&&(s(0,qn,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),S(15,"i",7),e(16,` Add
            `),n(),e(17,`
          `),n(),e(18,`
          `),i(19,"div"),e(20,`
            `),i(21,"form",8),x("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),i(23,"div",9),e(24,`
                `),S(25,"input",10),e(26,`
                `),i(27,"div",11),e(28,`
                  `),i(29,"button",12),e(30,`
                    `),S(31,"i",13),e(32,`
                  `),n(),e(33,`
                `),n(),e(34,`
                `),s(35,kn,4,1,"div",14),e(36,`
              `),n(),e(37,`
            `),n(),e(38,`
          `),n(),e(39,`
        `),n(),e(40,`
      `),n(),e(41,`
      `),i(42,"c-card-body"),e(43,`

        `),s(44,On,43,1,"div",15),e(45,`

        `),s(46,Vn,7,1,"div",1),e(47,`

        `),s(48,Gn,4,0,"ng-template",null,0,ei),e(50,`

      `),n(),e(51,`
    `),n(),e(52,`
  `),n(),e(53,`
`),n()),l&2){let p=zt(49);d("ngIf",t.mProgress()),m(21),d("formGroup",t.itemForm),m(4),d("ngClass",u(8,Pn,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(4),d("disabled",t.itemForm.invalid),m(6),d("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),d("ngIf",t.mTransactions.length>0)("ngIfElse",p),m(2),d("ngIf",t.links)}},dependencies:[U,z,A,V,R,W,q,Ei,L,k,Bi,Ni,X,Y,J,Q,$,Z,ni],encapsulation:2})}};var Ri=r=>({$implicit:r});function jn(r,o){r&1&&S(0,"app-progress")}function Un(r,o){if(r&1&&(i(0,"div",17),e(1),n()),r&2){let l=_();m(),b(l.item.traceability_mark)}}function zn(r,o){if(r&1&&(i(0,"div",17),e(1),n()),r&2){let l=_();m(),b(l.item.user==null?null:l.item.user.name)}}function Kn(r,o){if(r&1&&(i(0,"div",17),e(1),n()),r&2){let l=_();m(),b(l.item.stage==null?null:l.item.stage.name)}}function Yn(r,o){if(r&1&&(i(0,"div",17),e(1),n()),r&2){let l=_();m(),j("",l.item.input_weight," kg")}}function Jn(r,o){r&1&&(Yt(0),e(1,`
                  `),Jt())}function Qn(r,o){if(r&1&&(Yt(0),e(1,`
                  `),s(2,Jn,2,0,"ng-container",18),e(3,`
                `),Jt()),r&2){let l=o.ngIf;_();let t=zt(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,Ri,l))}}function Xn(r,o){if(r&1&&(i(0,"small"),e(1),n()),r&2){let l=_().$implicit;m(),j("Grade: ",l.grade)}}function Zn(r,o){if(r&1&&(i(0,"small"),e(1),n()),r&2){let l=_().$implicit;m(),Qt("",l.coffee_form==null?null:l.coffee_form.name,"  | Weight: ",l.input_weight," kg")}}function $n(r,o){if(r&1&&(i(0,"small"),e(1),n()),r&2){let l=_().$implicit;m(),j("| Moisture: ",l.moisture_content,"%")}}function el(r,o){if(r&1&&(i(0,"small"),e(1),n()),r&2){let l=_().$implicit;m(),Qt("Plot: ",l.plot.size," ha(",l.weight," kg)")}}function tl(r,o){if(r&1&&(i(0,"td"),e(1,`
                                    `),i(2,"div",21),e(3),n(),e(4,`
                                    `),i(5,"div",17),e(6,`
                                      `),s(7,el,2,2,"small",2),e(8,`
                                    `),n(),e(9,`
                                  `),n()),r&2){let l=o.$implicit;m(3),j(" ",l.delivery_number),m(4),d("ngIf",l.plot)}}function il(r,o){if(r&1&&(i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3,`
                            `),i(4,"table",22),e(5,`
                              `),i(6,"tbody"),e(7,`
                                `),i(8,"tr"),e(9,`
                                  `),s(10,tl,10,2,"td",23),e(11,`
                                `),n(),e(12,`
                              `),n(),e(13,`
                            `),n(),e(14,`
                          `),n(),e(15,`
                        `),n()),r&2){let l=_().$implicit;m(10),d("ngForOf",l.deliveries)}}function nl(r,o){r&1&&(Yt(0),e(1,`
                              `),Jt())}function ll(r,o){if(r&1&&(Yt(0),e(1,`
                              `),s(2,nl,2,0,"ng-container",18),e(3,`
                            `),Jt()),r&2){let l=o.$implicit;_(3);let t=zt(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,Ri,l))}}function rl(r,o){if(r&1&&(i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3,`
                            `),s(4,ll,4,4,"ng-container",23),e(5,`
                          `),n(),e(6,`
                        `),n()),r&2){let l=_().$implicit;m(4),d("ngForOf",l.parent_batches)}}function ol(r,o){if(r&1&&(e(0,`
                  `),i(1,"div",19),e(2,`
                    `),i(3,"table",20),e(4,`
                      `),i(5,"tbody"),e(6,`
                        `),e(7,`
                        `),i(8,"tr"),e(9,`
                          `),i(10,"td"),e(11,`
                            `),i(12,"div",21),e(13),n(),e(14,`
                            `),i(15,"div",17),e(16,`
                              `),s(17,Xn,2,1,"small",2),e(18,`
                              `),s(19,Zn,2,2,"small",2),e(20,`
                              `),s(21,$n,2,1,"small",2),e(22,`
                            `),n(),e(23,`
                          `),n(),e(24,`
                        `),n(),e(25,`
                        `),e(26,`
                        `),s(27,il,16,1,"tr",2),e(28,`
                        `),e(29,`
                        `),s(30,rl,7,1,"tr",2),e(31,`
                      `),n(),e(32,`
                    `),n(),e(33,`
                  `),n(),e(34,`
                `)),r&2){let l=o.$implicit;m(13),j(`
                              `,l.batch_number,`
                            `),m(4),d("ngIf",l.grade),m(2),d("ngIf",l.input_weight),m(2),d("ngIf",l.moisture_content),m(6),d("ngIf",l.deliveries==null?null:l.deliveries.length),m(3),d("ngIf",l.parent_batches==null?null:l.parent_batches.length)}}function al(r,o){r&1&&(e(0,`
                  `),i(1,"p",24),e(2,"No items"),n(),e(3,`
                `))}function ml(r,o){if(r&1&&(i(0,"div",17),e(1),Zt(2,"date"),n()),r&2){let l=_();m(),b($t(2,1,l.item.created_at))}}function dl(r,o){if(r&1&&(i(0,"div",17),e(1),Zt(2,"date"),n()),r&2){let l=_();m(),b($t(2,1,l.item.updated_at))}}var mi=class r{constructor(o,l,t,p){this.mCoffeeOperationService=o;this.mToastrService=l;this.mAppContextService=t;this.route=p;this.mProgress=N(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(Ee),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-show"]],standalone:!1,decls:114,vars:9,consts:[["batchNode",""],["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"fw-bold"],[4,"ngIf","ngIfElse"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],[1,"text-muted"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"table-responsive","mb-3"],[1,"table","table-bordered","table-striped","text-center"],[1,"text-success","fw-bold"],[1,"table","table-bordered","text-center","mb-0"],[4,"ngFor","ngForOf"],[1,"p-5","text-center","text-muted"]],template:function(l,t){if(l&1&&(s(0,jn,1,0,"app-progress",2),i(1,"c-row"),e(2,`
  `),i(3,"c-col",3),e(4,`
    `),i(5,"c-card",4),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"div",6),e(14,`
              `),i(15,"div",7),e(16,`
                `),i(17,"label",8),e(18,"Traceability Mark:"),n(),e(19,`
                `),s(20,Un,2,1,"div",9),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),i(24,"div",6),e(25,`
              `),i(26,"div",7),e(27,`
                `),i(28,"label",8),e(29,"Entity:"),n(),e(30,`
                `),s(31,zn,2,1,"div",9),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),i(35,"div",6),e(36,`
              `),i(37,"div",7),e(38,`
                `),i(39,"label",8),e(40,"Stage:"),n(),e(41,`
                `),s(42,Kn,2,1,"div",9),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),i(46,"div",6),e(47,`
              `),i(48,"div",7),e(49,`
                `),i(50,"label",8),e(51,"Weight:"),n(),e(52,`
                `),s(53,Yn,2,1,"div",9),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),e(57,`
            `),i(58,"div",10),e(59,`
              `),i(60,"fieldset",11),e(61,`
                `),i(62,"legend",12),e(63,`
                  `),i(64,"h6",13),e(65,"Traceability"),n(),e(66,`
                `),n(),e(67,`
                `),e(68,`
                `),s(69,Qn,4,4,"ng-container",14),e(70,`
                `),e(71,`
                `),s(72,ol,35,6,"ng-template",null,0,ei),e(74,`
                `),e(75,`
                `),s(76,al,4,0,"ng-template",null,1,ei),e(78,`
              `),n(),e(79,`
            `),n(),e(80,`
            `),i(81,"div",6),e(82,`
              `),i(83,"div",7),e(84,`
                `),i(85,"label",8),e(86,"Created At:"),n(),e(87,`
                `),s(88,ml,3,3,"div",9),e(89,`
              `),n(),e(90,`
            `),n(),e(91,`
            `),i(92,"div",6),e(93,`
              `),i(94,"div",7),e(95,`
                `),i(96,"label",8),e(97,"Updated At:"),n(),e(98,`
                `),s(99,dl,3,3,"div",9),e(100,`
              `),n(),e(101,`
            `),n(),e(102,`
          `),n(),e(103,`
          `),i(104,"div",15),e(105,`
            `),i(106,"button",16),e(107,"Cancel"),n(),e(108,`
          `),n(),e(109,`
        `),n(),e(110,`

      `),n(),e(111,`
    `),n(),e(112,`
  `),n(),e(113,`
`),n()),l&2){let p=zt(77);d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.user),m(11),d("ngIf",t.item.stage),m(11),d("ngIf",t.item.input_weight),m(16),d("ngIf",t.item.batch)("ngIfElse",p),m(19),d("ngIf",t.item.created_at),m(11),d("ngIf",t.item.updated_at)}},dependencies:[z,A,Si,V,R,W,q,L,k,ni],encapsulation:2})}};var C=r=>({"is-invalid":r});function sl(r,o){r&1&&S(0,"app-progress")}function pl(r,o){if(r&1&&(i(0,"option",69),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function _l(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function ul(r,o){if(r&1&&(i(0,"div",70),e(1,`
                    `),s(2,_l,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("milling_type_id"))==null||l.errors==null?null:l.errors.required)}}function gl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function cl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                    `),s(2,gl,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("outturn_number").errors)==null?null:l.required)}}function fl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function hl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                    `),s(2,fl,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_(2);m(2),d("ngIf",(l=t.itemForm.get("bulk_outturn_number").errors)==null?null:l.required)}}function vl(r,o){if(r&1){let l=Me();i(0,"div",5),e(1,`
                `),i(2,"div",6),e(3,`
                  `),i(4,"label",71),e(5,"Bulk Outurn Number:"),n(),e(6,`
                  `),i(7,"input",72),h("ngModelChange",function(p){Se(l);let a=_();return f(a.item.batch.bulk_outturn_number,p)||(a.item.batch.bulk_outturn_number=p),Fe(p)}),n(),e(8,`
                  `),s(9,hl,4,1,"div",11),e(10,`
                `),n(),e(11,`
              `),n()}if(r&2){let l=_();m(7),c("ngModel",l.item.batch.bulk_outturn_number),d("ngClass",u(3,C,l.itemForm.get("bulk_outturn_number").invalid&&(l.itemForm.get("bulk_outturn_number").dirty||l.itemForm.get("bulk_outturn_number").touched))),m(2),d("ngIf",l.itemForm.get("bulk_outturn_number").invalid&&(l.itemForm.get("bulk_outturn_number").dirty||l.itemForm.get("bulk_outturn_number").touched))}}function yl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Cl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,yl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AA_total_weight"))==null||l.errors==null?null:l.errors.required)}}function xl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function bl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,xl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AB_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Sl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Fl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Sl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("PB_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Ml(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function El(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Ml,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("MH_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Tl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function wl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Tl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("ML_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Il(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Pl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Il,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NH_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Nl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Bl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Nl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NL_total_weight"))==null||l.errors==null?null:l.errors.required)}}function Al(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Wl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Al,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("RH_total_weight"))==null||l.errors==null?null:l.errors.required)}}function ql(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ll(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,ql,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("total_weight_milled"))==null||l.errors==null?null:l.errors.required)}}function kl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Hl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,kl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AA_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Rl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ol(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Rl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AB_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Dl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Vl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Dl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("PB_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Gl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function jl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Gl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("MH_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Ul(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function zl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Ul,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("ML_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Kl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Yl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Kl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NH_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Jl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ql(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Jl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NL_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function Xl(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Zl(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Xl,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("RH_percentage_of_total"))==null||l.errors==null?null:l.errors.required)}}function $l(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function er(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,$l,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("total_percentage_of_total_milled"))==null||l.errors==null?null:l.errors.required)}}function tr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function ir(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,tr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AA_bags"))==null||l.errors==null?null:l.errors.required)}}function nr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function lr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,nr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AB_bags"))==null||l.errors==null?null:l.errors.required)}}function rr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function or(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,rr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("PB_bags"))==null||l.errors==null?null:l.errors.required)}}function ar(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function mr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,ar,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("MH_bags"))==null||l.errors==null?null:l.errors.required)}}function dr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function sr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,dr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("ML_bags"))==null||l.errors==null?null:l.errors.required)}}function pr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function _r(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,pr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NH_bags"))==null||l.errors==null?null:l.errors.required)}}function ur(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function gr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,ur,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NL_bags"))==null||l.errors==null?null:l.errors.required)}}function cr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function fr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,cr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("RH_bags"))==null||l.errors==null?null:l.errors.required)}}function hr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function vr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,hr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("total_bags_milled"))==null||l.errors==null?null:l.errors.required)}}function yr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Cr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,yr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AA_pockets"))==null||l.errors==null?null:l.errors.required)}}function xr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function br(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,xr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AB_pockets"))==null||l.errors==null?null:l.errors.required)}}function Sr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Fr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Sr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("PB_pockets"))==null||l.errors==null?null:l.errors.required)}}function Mr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Er(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Mr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("MH_pockets"))==null||l.errors==null?null:l.errors.required)}}function Tr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function wr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Tr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("ML_pockets"))==null||l.errors==null?null:l.errors.required)}}function Ir(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Pr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Ir,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NH_pockets"))==null||l.errors==null?null:l.errors.required)}}function Nr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Br(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Nr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NL_pockets"))==null||l.errors==null?null:l.errors.required)}}function Ar(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Wr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Ar,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("RH_pockets"))==null||l.errors==null?null:l.errors.required)}}function qr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Lr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,qr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("total_pockets_milled"))==null||l.errors==null?null:l.errors.required)}}function kr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Hr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,kr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AA_class"))==null||l.errors==null?null:l.errors.required)}}function Rr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Or(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Rr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("AB_class"))==null||l.errors==null?null:l.errors.required)}}function Dr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Vr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Dr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("PB_class"))==null||l.errors==null?null:l.errors.required)}}function Gr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function jr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Gr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("MH_class"))==null||l.errors==null?null:l.errors.required)}}function Ur(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function zr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Ur,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("ML_class"))==null||l.errors==null?null:l.errors.required)}}function Kr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Yr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Kr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NH_class"))==null||l.errors==null?null:l.errors.required)}}function Jr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Qr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Jr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("NL_class"))==null||l.errors==null?null:l.errors.required)}}function Xr(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Zr(r,o){if(r&1&&(i(0,"div",70),e(1,`
                              `),s(2,Xr,2,0,"div",0),e(3,`
                            `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("RH_class"))==null||l.errors==null?null:l.errors.required)}}function $r(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function eo(r,o){if(r&1&&(i(0,"div",70),e(1,`
                    `),s(2,$r,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("milled_at").errors)==null?null:l.required)}}var di=class r{constructor(o,l,t,p,a){this.mCoffeeOperationService=o;this.mToastrService=l;this.router=t;this.fb=p;this.route=a;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({milling_type_id:["",g.required],outturn_number:["",g.required],bulk_outturn_number:["",g.nullValidator],AA_total_weight:["",g.required],AB_total_weight:["",g.required],PB_total_weight:["",g.required],MH_total_weight:["",g.required],ML_total_weight:["",g.required],NH_total_weight:["",g.required],NL_total_weight:["",g.required],RH_total_weight:["",g.required],total_weight_milled:["",g.required],AA_bags:["",g.required],AB_bags:["",g.required],PB_bags:["",g.required],MH_bags:["",g.required],ML_bags:["",g.required],NH_bags:["",g.required],NL_bags:["",g.required],RH_bags:["",g.required],total_bags_milled:["",g.required],AA_pockets:["",g.required],AB_pockets:["",g.required],PB_pockets:["",g.required],MH_pockets:["",g.required],ML_pockets:["",g.required],NH_pockets:["",g.required],NL_pockets:["",g.required],RH_pockets:["",g.required],total_pockets_milled:["",g.required],AA_percentage_of_total:["",g.required],AB_percentage_of_total:["",g.required],PB_percentage_of_total:["",g.required],MH_percentage_of_total:["",g.required],ML_percentage_of_total:["",g.required],NH_percentage_of_total:["",g.required],NL_percentage_of_total:["",g.required],RH_percentage_of_total:["",g.required],total_percentage_of_total_milled:["",g.required],AA_class:["",g.required],AB_class:["",g.required],PB_class:["",g.required],MH_class:["",g.required],ML_class:["",g.required],NH_class:["",g.required],NL_class:["",g.required],RH_class:["",g.required],milled_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.millingItem(o,this.id).subscribe({next:l=>{l&&(this.mToastrService.success(l.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mMillingTypes=o.data.milling_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onMillingTypeChange(o){let l=o.value;this.mProgress.set(!0),this.mCoffeeOperationService.filterProcessingMethodTypes(l).subscribe({next:t=>{t&&this.mProgress.set(!1)},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGradeTotalWeightsChange(o){let l=["AA_total_weight","AB_total_weight","PB_total_weight","MH_total_weight","ML_total_weight","NH_total_weight","NL_total_weight","RH_total_weight"],t=this.itemForm.getRawValue(),p=l.reduce((G,ge)=>G+(Number(t[ge])||0),0);this.itemForm.patchValue({total_weight_milled:p});let a=this.itemForm.get("AA_total_weight").value,v=this.itemForm.get("AB_total_weight").value,F=this.itemForm.get("PB_total_weight").value,E=this.itemForm.get("MH_total_weight").value,I=this.itemForm.get("ML_total_weight").value,T=this.itemForm.get("NH_total_weight").value,w=this.itemForm.get("NL_total_weight").value,P=this.itemForm.get("RH_total_weight").value,M=this.itemForm.get("total_weight_milled").value;this.itemForm.patchValue({AA_percentage_of_total:a/M*100,AB_percentage_of_total:v/M*100,PB_percentage_of_total:F/M*100,MH_percentage_of_total:E/M*100,ML_percentage_of_total:I/M*100,NH_percentage_of_total:T/M*100,NL_percentage_of_total:w/M*100,RH_percentage_of_total:P/M*100,total_percentage_of_total_milled:M/M*100,AA_bags:Math.floor(a/60),AB_bags:Math.floor(v/60),PB_bags:Math.floor(F/60),MH_bags:Math.floor(E/60),ML_bags:Math.floor(I/60),NH_bags:Math.floor(T/60),NL_bags:Math.floor(w/60),RH_bags:Math.floor(P/60),total_bags_milled:Math.floor(a/60)+Math.floor(v/60)+Math.floor(F/60)+Math.floor(E/60)+Math.floor(I/60)+Math.floor(T/60)+Math.floor(w/60)+Math.floor(P/60),AA_pockets:a%60,AB_pockets:v%60,PB_pockets:F%60,MH_pockets:E%60,ML_pockets:I%60,NH_pockets:T%60,NL_pockets:w%60,RH_pockets:P%60,total_pockets_milled:a%60+v%60+F%60+E%60+I%60+T%60+w%60+P%60})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(pe),y(_e),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-milling"]],standalone:!1,decls:468,vars:240,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","milling_type_id",1,"col-form-label","required"],["formControlName","milling_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","outturn_number",1,"col-form-label","required"],["formControlName","outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","col-md-12",4,"ngIf"],["for","total_milled_weight",1,"col-form-label","required"],[1,"table-responsive"],[1,"table","table-striped"],["scope","col"],["scope","row"],["formControlName","AA_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","PB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","MH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","ML_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NL_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","RH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","total_weight_milled","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AA_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_percentage_of_total_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_bags_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_pockets_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_class","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","milled_at",1,"col-form-label","required"],["formControlName","milled_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","bulk_outturn_number",1,"col-form-label","required"],["formControlName","bulk_outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"]],template:function(l,t){if(l&1&&(s(0,sl,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),i(11,"div",4),e(12,`
              `),i(13,"div",5),e(14,`
                `),i(15,"div",6),e(16,`
                  `),i(17,"label",7),e(18,"Milling Type:"),n(),e(19,`
                  `),i(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.milling_type_id,a)||(t.item.batch.milling_type_id=a),a}),x("change",function(a){return t.onMillingTypeChange(a.target)}),e(21,`
                    `),i(22,"option",9),e(23,"--- Select type ---"),n(),e(24,`
                    `),s(25,pl,2,3,"option",10),e(26,`
                  `),n(),e(27,`
                  `),s(28,ul,4,1,"div",11),e(29,`
                `),n(),e(30,`
              `),n(),e(31,`
              `),i(32,"div",5),e(33,`
                `),i(34,"div",6),e(35,`
                  `),i(36,"label",12),e(37,"Outurn Number:"),n(),e(38,`
                  `),i(39,"input",13),h("ngModelChange",function(a){return f(t.item.batch.outturn_number,a)||(t.item.batch.outturn_number=a),a}),n(),e(40,`
                  `),s(41,cl,4,1,"div",11),e(42,`
                `),n(),e(43,`
              `),n(),e(44,`
              `),s(45,vl,12,5,"div",14),e(46,`
              `),i(47,"div",5),e(48,`
                `),i(49,"div",6),e(50,`
                  `),i(51,"label",15),e(52,"Coffee Grades:"),n(),e(53,`
                  `),i(54,"div",16),e(55,`
                    `),i(56,"table",17),e(57,`
                      `),i(58,"thead"),e(59,`
                        `),i(60,"tr"),e(61,`
                          `),i(62,"th",18),e(63,"GRADE"),n(),e(64,`
                          `),i(65,"th",18),e(66,"AA"),n(),e(67,`
                          `),i(68,"th",18),e(69,"AB"),n(),e(70,`
                          `),i(71,"th",18),e(72,"PB"),n(),e(73,`
                          `),i(74,"th",18),e(75,"MH"),n(),e(76,`
                          `),i(77,"th",18),e(78,"ML"),n(),e(79,`
                          `),i(80,"th",18),e(81,"NH"),n(),e(82,`
                          `),i(83,"th",18),e(84,"NL"),n(),e(85,`
                          `),i(86,"th",18),e(87,"RH"),n(),e(88,`
                          `),i(89,"th",18),e(90,"TOTAL"),n(),e(91,`
                        `),n(),e(92,`
                      `),n(),e(93,`
                      `),i(94,"tbody"),e(95,`
                        `),i(96,"tr"),e(97,`
                          `),i(98,"th",19),e(99,"Weight (Kg)"),n(),e(100,`
                          `),i(101,"td"),e(102,`
                            `),i(103,"input",20),h("ngModelChange",function(a){return f(t.item.batch.AA_total_weight,a)||(t.item.batch.AA_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(104,`
                            `),s(105,Cl,4,1,"div",11),e(106,`
                          `),n(),e(107,`
                          `),i(108,"td"),e(109,`
                            `),i(110,"input",21),h("ngModelChange",function(a){return f(t.item.batch.AB_total_weight,a)||(t.item.batch.AB_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(111,`
                            `),s(112,bl,4,1,"div",11),e(113,`
                          `),n(),e(114,`
                          `),i(115,"td"),e(116,`
                            `),i(117,"input",22),h("ngModelChange",function(a){return f(t.item.batch.PB_total_weight,a)||(t.item.batch.PB_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(118,`
                            `),s(119,Fl,4,1,"div",11),e(120,`
                          `),n(),e(121,`
                          `),i(122,"td"),e(123,`
                            `),i(124,"input",23),h("ngModelChange",function(a){return f(t.item.batch.MH_total_weight,a)||(t.item.batch.MH_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(125,`
                            `),s(126,El,4,1,"div",11),e(127,`
                          `),n(),e(128,`
                          `),i(129,"td"),e(130,`
                            `),i(131,"input",24),h("ngModelChange",function(a){return f(t.item.batch.ML_total_weight,a)||(t.item.batch.ML_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(132,`
                            `),s(133,wl,4,1,"div",11),e(134,`
                          `),n(),e(135,`
                          `),i(136,"td"),e(137,`
                            `),i(138,"input",25),h("ngModelChange",function(a){return f(t.item.batch.NH_total_weight,a)||(t.item.batch.NH_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(139,`
                            `),s(140,Pl,4,1,"div",11),e(141,`
                          `),n(),e(142,`
                          `),i(143,"td"),e(144,`
                            `),i(145,"input",26),h("ngModelChange",function(a){return f(t.item.batch.NL_total_weight,a)||(t.item.batch.NL_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(146,`
                            `),s(147,Bl,4,1,"div",11),e(148,`
                          `),n(),e(149,`
                          `),i(150,"td"),e(151,`
                            `),i(152,"input",27),h("ngModelChange",function(a){return f(t.item.batch.RH_total_weight,a)||(t.item.batch.RH_total_weight=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(153,`
                            `),s(154,Wl,4,1,"div",11),e(155,`
                          `),n(),e(156,`
                          `),i(157,"td"),e(158,`
                            `),i(159,"input",28),h("ngModelChange",function(a){return f(t.item.batch.total_weight_milled,a)||(t.item.batch.total_weight_milled=a),a}),x("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),n(),e(160,`
                            `),s(161,Ll,4,1,"div",11),e(162,`
                          `),n(),e(163,`
                        `),n(),e(164,`
                        `),i(165,"tr"),e(166,`
                          `),i(167,"th",19),e(168,"% of Total"),n(),e(169,`
                          `),i(170,"td"),e(171,`
                            `),i(172,"input",29),h("ngModelChange",function(a){return f(t.item.batch.AA_percentage_of_total,a)||(t.item.batch.AA_percentage_of_total=a),a}),n(),e(173,`
                            `),s(174,Hl,4,1,"div",11),e(175,`
                          `),n(),e(176,`
                          `),i(177,"td"),e(178,`
                            `),i(179,"input",30),h("ngModelChange",function(a){return f(t.item.batch.AB_percentage_of_total,a)||(t.item.batch.AB_percentage_of_total=a),a}),n(),e(180,`
                            `),s(181,Ol,4,1,"div",11),e(182,`
                          `),n(),e(183,`
                          `),i(184,"td"),e(185,`
                            `),i(186,"input",31),h("ngModelChange",function(a){return f(t.item.batch.PB_percentage_of_total,a)||(t.item.batch.PB_percentage_of_total=a),a}),n(),e(187,`
                            `),s(188,Vl,4,1,"div",11),e(189,`
                          `),n(),e(190,`
                          `),i(191,"td"),e(192,`
                            `),i(193,"input",32),h("ngModelChange",function(a){return f(t.item.batch.MH_percentage_of_total,a)||(t.item.batch.MH_percentage_of_total=a),a}),n(),e(194,`
                            `),s(195,jl,4,1,"div",11),e(196,`
                          `),n(),e(197,`
                          `),i(198,"td"),e(199,`
                            `),i(200,"input",33),h("ngModelChange",function(a){return f(t.item.batch.ML_percentage_of_total,a)||(t.item.batch.ML_percentage_of_total=a),a}),n(),e(201,`
                            `),s(202,zl,4,1,"div",11),e(203,`
                          `),n(),e(204,`
                          `),i(205,"td"),e(206,`
                            `),i(207,"input",34),h("ngModelChange",function(a){return f(t.item.batch.NH_percentage_of_total,a)||(t.item.batch.NH_percentage_of_total=a),a}),n(),e(208,`
                            `),s(209,Yl,4,1,"div",11),e(210,`
                          `),n(),e(211,`
                          `),i(212,"td"),e(213,`
                            `),i(214,"input",35),h("ngModelChange",function(a){return f(t.item.batch.NL_percentage_of_total,a)||(t.item.batch.NL_percentage_of_total=a),a}),n(),e(215,`
                            `),s(216,Ql,4,1,"div",11),e(217,`
                          `),n(),e(218,`
                          `),i(219,"td"),e(220,`
                            `),i(221,"input",36),h("ngModelChange",function(a){return f(t.item.batch.RH_percentage_of_total,a)||(t.item.batch.RH_percentage_of_total=a),a}),n(),e(222,`
                            `),s(223,Zl,4,1,"div",11),e(224,`
                          `),n(),e(225,`
                          `),i(226,"td"),e(227,`
                            `),i(228,"input",37),h("ngModelChange",function(a){return f(t.item.batch.total_percentage_of_total_milled,a)||(t.item.batch.total_percentage_of_total_milled=a),a}),n(),e(229,`
                            `),s(230,er,4,1,"div",11),e(231,`
                          `),n(),e(232,`
                        `),n(),e(233,`
                        `),i(234,"tr"),e(235,`
                          `),i(236,"th",19),e(237,"Bags"),n(),e(238,`
                          `),i(239,"td"),e(240,`
                            `),i(241,"input",38),h("ngModelChange",function(a){return f(t.item.batch.AA_bags,a)||(t.item.batch.AA_bags=a),a}),n(),e(242,`
                            `),s(243,ir,4,1,"div",11),e(244,`
                          `),n(),e(245,`
                          `),i(246,"td"),e(247,`
                            `),i(248,"input",39),h("ngModelChange",function(a){return f(t.item.batch.AB_bags,a)||(t.item.batch.AB_bags=a),a}),n(),e(249,`
                            `),s(250,lr,4,1,"div",11),e(251,`
                          `),n(),e(252,`
                          `),i(253,"td"),e(254,`
                            `),i(255,"input",40),h("ngModelChange",function(a){return f(t.item.batch.PB_bags,a)||(t.item.batch.PB_bags=a),a}),n(),e(256,`
                            `),s(257,or,4,1,"div",11),e(258,`
                          `),n(),e(259,`
                          `),i(260,"td"),e(261,`
                            `),i(262,"input",41),h("ngModelChange",function(a){return f(t.item.batch.MH_bags,a)||(t.item.batch.MH_bags=a),a}),n(),e(263,`
                            `),s(264,mr,4,1,"div",11),e(265,`
                          `),n(),e(266,`
                          `),i(267,"td"),e(268,`
                            `),i(269,"input",42),h("ngModelChange",function(a){return f(t.item.batch.ML_bags,a)||(t.item.batch.ML_bags=a),a}),n(),e(270,`
                            `),s(271,sr,4,1,"div",11),e(272,`
                          `),n(),e(273,`
                          `),i(274,"td"),e(275,`
                            `),i(276,"input",43),h("ngModelChange",function(a){return f(t.item.batch.NH_bags,a)||(t.item.batch.NH_bags=a),a}),n(),e(277,`
                            `),s(278,_r,4,1,"div",11),e(279,`
                          `),n(),e(280,`
                          `),i(281,"td"),e(282,`
                            `),i(283,"input",44),h("ngModelChange",function(a){return f(t.item.batch.NL_bags,a)||(t.item.batch.NL_bags=a),a}),n(),e(284,`
                            `),s(285,gr,4,1,"div",11),e(286,`
                          `),n(),e(287,`
                          `),i(288,"td"),e(289,`
                            `),i(290,"input",45),h("ngModelChange",function(a){return f(t.item.batch.RH_bags,a)||(t.item.batch.RH_bags=a),a}),n(),e(291,`
                            `),s(292,fr,4,1,"div",11),e(293,`
                          `),n(),e(294,`
                          `),i(295,"td"),e(296,`
                            `),i(297,"input",46),h("ngModelChange",function(a){return f(t.item.batch.total_bags_milled,a)||(t.item.batch.total_bags_milled=a),a}),n(),e(298,`
                            `),s(299,vr,4,1,"div",11),e(300,`
                          `),n(),e(301,`
                        `),n(),e(302,`
                        `),i(303,"tr"),e(304,`
                          `),i(305,"th",19),e(306,"Pockets"),n(),e(307,`
                          `),i(308,"td"),e(309,`
                            `),i(310,"input",47),h("ngModelChange",function(a){return f(t.item.batch.AA_pockets,a)||(t.item.batch.AA_pockets=a),a}),n(),e(311,`
                            `),s(312,Cr,4,1,"div",11),e(313,`
                          `),n(),e(314,`
                          `),i(315,"td"),e(316,`
                            `),i(317,"input",48),h("ngModelChange",function(a){return f(t.item.batch.AB_pockets,a)||(t.item.batch.AB_pockets=a),a}),n(),e(318,`
                            `),s(319,br,4,1,"div",11),e(320,`
                          `),n(),e(321,`
                          `),i(322,"td"),e(323,`
                            `),i(324,"input",49),h("ngModelChange",function(a){return f(t.item.batch.PB_pockets,a)||(t.item.batch.PB_pockets=a),a}),n(),e(325,`
                            `),s(326,Fr,4,1,"div",11),e(327,`
                          `),n(),e(328,`
                          `),i(329,"td"),e(330,`
                            `),i(331,"input",50),h("ngModelChange",function(a){return f(t.item.batch.MH_pockets,a)||(t.item.batch.MH_pockets=a),a}),n(),e(332,`
                            `),s(333,Er,4,1,"div",11),e(334,`
                          `),n(),e(335,`
                          `),i(336,"td"),e(337,`
                            `),i(338,"input",51),h("ngModelChange",function(a){return f(t.item.batch.ML_pockets,a)||(t.item.batch.ML_pockets=a),a}),n(),e(339,`
                            `),s(340,wr,4,1,"div",11),e(341,`
                          `),n(),e(342,`
                          `),i(343,"td"),e(344,`
                            `),i(345,"input",52),h("ngModelChange",function(a){return f(t.item.batch.NH_pockets,a)||(t.item.batch.NH_pockets=a),a}),n(),e(346,`
                            `),s(347,Pr,4,1,"div",11),e(348,`
                          `),n(),e(349,`
                          `),i(350,"td"),e(351,`
                            `),i(352,"input",53),h("ngModelChange",function(a){return f(t.item.batch.NL_pockets,a)||(t.item.batch.NL_pockets=a),a}),n(),e(353,`
                            `),s(354,Br,4,1,"div",11),e(355,`
                          `),n(),e(356,`
                          `),i(357,"td"),e(358,`
                            `),i(359,"input",54),h("ngModelChange",function(a){return f(t.item.batch.RH_pockets,a)||(t.item.batch.RH_pockets=a),a}),n(),e(360,`
                            `),s(361,Wr,4,1,"div",11),e(362,`
                          `),n(),e(363,`
                          `),i(364,"td"),e(365,`
                            `),i(366,"input",55),h("ngModelChange",function(a){return f(t.item.batch.total_pockets_milled,a)||(t.item.batch.total_pockets_milled=a),a}),n(),e(367,`
                            `),s(368,Lr,4,1,"div",11),e(369,`
                          `),n(),e(370,`
                        `),n(),e(371,`
                        `),i(372,"tr"),e(373,`
                          `),i(374,"th",19),e(375,"Class"),n(),e(376,`
                          `),i(377,"td"),e(378,`
                            `),i(379,"input",56),h("ngModelChange",function(a){return f(t.item.batch.AA_class,a)||(t.item.batch.AA_class=a),a}),n(),e(380,`
                            `),s(381,Hr,4,1,"div",11),e(382,`
                          `),n(),e(383,`
                          `),i(384,"td"),e(385,`
                            `),i(386,"input",57),h("ngModelChange",function(a){return f(t.item.batch.AB_class,a)||(t.item.batch.AB_class=a),a}),n(),e(387,`
                            `),s(388,Or,4,1,"div",11),e(389,`
                          `),n(),e(390,`
                          `),i(391,"td"),e(392,`
                            `),i(393,"input",58),h("ngModelChange",function(a){return f(t.item.batch.PB_class,a)||(t.item.batch.PB_class=a),a}),n(),e(394,`
                            `),s(395,Vr,4,1,"div",11),e(396,`
                          `),n(),e(397,`
                          `),i(398,"td"),e(399,`
                            `),i(400,"input",59),h("ngModelChange",function(a){return f(t.item.batch.MH_class,a)||(t.item.batch.MH_class=a),a}),n(),e(401,`
                            `),s(402,jr,4,1,"div",11),e(403,`
                          `),n(),e(404,`
                          `),i(405,"td"),e(406,`
                            `),i(407,"input",60),h("ngModelChange",function(a){return f(t.item.batch.ML_class,a)||(t.item.batch.ML_class=a),a}),n(),e(408,`
                            `),s(409,zr,4,1,"div",11),e(410,`
                          `),n(),e(411,`
                          `),i(412,"td"),e(413,`
                            `),i(414,"input",61),h("ngModelChange",function(a){return f(t.item.batch.NH_class,a)||(t.item.batch.NH_class=a),a}),n(),e(415,`
                            `),s(416,Yr,4,1,"div",11),e(417,`
                          `),n(),e(418,`
                          `),i(419,"td"),e(420,`
                            `),i(421,"input",62),h("ngModelChange",function(a){return f(t.item.batch.NL_class,a)||(t.item.batch.NL_class=a),a}),n(),e(422,`
                            `),s(423,Qr,4,1,"div",11),e(424,`
                          `),n(),e(425,`
                          `),i(426,"td"),e(427,`
                            `),i(428,"input",63),h("ngModelChange",function(a){return f(t.item.batch.RH_class,a)||(t.item.batch.RH_class=a),a}),n(),e(429,`
                            `),s(430,Zr,4,1,"div",11),e(431,`
                          `),n(),e(432,`
                          `),S(433,"td"),e(434,`
                        `),n(),e(435,`
                      `),n(),e(436,`
                    `),n(),e(437,`
                  `),n(),e(438,`
                `),n(),e(439,`
              `),n(),e(440,`
              `),i(441,"div",5),e(442,`
                `),i(443,"div",6),e(444,`
                  `),i(445,"label",64),e(446,"Milled At:"),n(),e(447,`
                  `),i(448,"input",65),h("ngModelChange",function(a){return f(t.item.batch.milled_at,a)||(t.item.batch.milled_at=a),a}),n(),e(449,`
                  `),s(450,eo,4,1,"div",11),e(451,`
                `),n(),e(452,`
              `),n(),e(453,`

            `),n(),e(454,`
          `),i(455,"div",66),e(456,`
            `),i(457,"button",67),e(458,"Cancel"),n(),e(459,`
            `),i(460,"button",68),e(461,"Submit"),n(),e(462,`
          `),n(),e(463,`
        `),n(),e(464,`

      `),n(),e(465,`
    `),n(),e(466,`
  `),n(),e(467,`
`),n()),l&2){let p,a,v,F,E,I,T,w,P,M,G,ge,ee,te,ye,ie,ne,Ce,le,re,xe,oe,ae,be,me,de,se,Le,ke,He,Re,Oe,De,Ve,Ge,je,Ue,ze,Ke,Ye,Je,Qe,Xe,Ze,$e,et,tt,it,nt,lt,rt,ot,at,mt,dt,st,pt,_t,ut,gt,ct,ft,ht,vt,yt,Ct,xt,bt,St,Ft,Mt,Et,Tt,wt,It,Pt,Nt,Bt,At,Wt,qt,Lt,kt,Ht,Rt,Ot,Dt,Vt,Gt,jt,Ut;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.milling_type_id),d("ngClass",u(146,C,((p=t.itemForm.get("milling_type_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("milling_type_id"))==null?null:p.dirty)||((p=t.itemForm.get("milling_type_id"))==null?null:p.touched)))),m(5),d("ngForOf",t.mMillingTypes),m(3),d("ngIf",((a=t.itemForm.get("milling_type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("milling_type_id"))==null?null:a.dirty)||((a=t.itemForm.get("milling_type_id"))==null?null:a.touched))),m(11),c("ngModel",t.item.batch.outturn_number),d("ngClass",u(148,C,t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched))),m(2),d("ngIf",t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched)),m(4),d("ngIf",((v=t.itemForm.get("milling_type_id"))==null?null:v.value)==2),m(58),c("ngModel",t.item.batch.AA_total_weight),d("ngClass",u(150,C,((F=t.itemForm.get("AA_total_weight"))==null?null:F.invalid)&&(((F=t.itemForm.get("AA_total_weight"))==null?null:F.dirty)||((F=t.itemForm.get("AA_total_weight"))==null?null:F.touched)))),m(2),d("ngIf",((E=t.itemForm.get("AA_total_weight"))==null?null:E.invalid)&&(((E=t.itemForm.get("AA_total_weight"))==null?null:E.dirty)||((E=t.itemForm.get("AA_total_weight"))==null?null:E.touched))),m(5),c("ngModel",t.item.batch.AB_total_weight),d("ngClass",u(152,C,((I=t.itemForm.get("AB_total_weight"))==null?null:I.invalid)&&(((I=t.itemForm.get("AB_total_weight"))==null?null:I.dirty)||((I=t.itemForm.get("AB_total_weight"))==null?null:I.touched)))),m(2),d("ngIf",((T=t.itemForm.get("AB_total_weight"))==null?null:T.invalid)&&(((T=t.itemForm.get("AB_total_weight"))==null?null:T.dirty)||((T=t.itemForm.get("AB_total_weight"))==null?null:T.touched))),m(5),c("ngModel",t.item.batch.PB_total_weight),d("ngClass",u(154,C,((w=t.itemForm.get("PB_total_weight"))==null?null:w.invalid)&&(((w=t.itemForm.get("PB_total_weight"))==null?null:w.dirty)||((w=t.itemForm.get("PB_total_weight"))==null?null:w.touched)))),m(2),d("ngIf",((P=t.itemForm.get("PB_total_weight"))==null?null:P.invalid)&&(((P=t.itemForm.get("PB_total_weight"))==null?null:P.dirty)||((P=t.itemForm.get("PB_total_weight"))==null?null:P.touched))),m(5),c("ngModel",t.item.batch.MH_total_weight),d("ngClass",u(156,C,((M=t.itemForm.get("MH_total_weight"))==null?null:M.invalid)&&(((M=t.itemForm.get("MH_total_weight"))==null?null:M.dirty)||((M=t.itemForm.get("MH_total_weight"))==null?null:M.touched)))),m(2),d("ngIf",((G=t.itemForm.get("MH_total_weight"))==null?null:G.invalid)&&(((G=t.itemForm.get("MH_total_weight"))==null?null:G.dirty)||((G=t.itemForm.get("MH_total_weight"))==null?null:G.touched))),m(5),c("ngModel",t.item.batch.ML_total_weight),d("ngClass",u(158,C,((ge=t.itemForm.get("ML_total_weight"))==null?null:ge.invalid)&&(((ge=t.itemForm.get("ML_total_weight"))==null?null:ge.dirty)||((ge=t.itemForm.get("ML_total_weight"))==null?null:ge.touched)))),m(2),d("ngIf",((ee=t.itemForm.get("ML_total_weight"))==null?null:ee.invalid)&&(((ee=t.itemForm.get("ML_total_weight"))==null?null:ee.dirty)||((ee=t.itemForm.get("ML_total_weight"))==null?null:ee.touched))),m(5),c("ngModel",t.item.batch.NH_total_weight),d("ngClass",u(160,C,((te=t.itemForm.get("NH_total_weight"))==null?null:te.invalid)&&(((te=t.itemForm.get("NH_total_weight"))==null?null:te.dirty)||((te=t.itemForm.get("NH_total_weight"))==null?null:te.touched)))),m(2),d("ngIf",((ye=t.itemForm.get("NH_total_weight"))==null?null:ye.invalid)&&(((ye=t.itemForm.get("NH_total_weight"))==null?null:ye.dirty)||((ye=t.itemForm.get("NH_total_weight"))==null?null:ye.touched))),m(5),c("ngModel",t.item.batch.NL_total_weight),d("ngClass",u(162,C,((ie=t.itemForm.get("NL_total_weight"))==null?null:ie.invalid)&&(((ie=t.itemForm.get("NL_total_weight"))==null?null:ie.dirty)||((ie=t.itemForm.get("NL_total_weight"))==null?null:ie.touched)))),m(2),d("ngIf",((ne=t.itemForm.get("NL_total_weight"))==null?null:ne.invalid)&&(((ne=t.itemForm.get("NL_total_weight"))==null?null:ne.dirty)||((ne=t.itemForm.get("NL_total_weight"))==null?null:ne.touched))),m(5),c("ngModel",t.item.batch.RH_total_weight),d("ngClass",u(164,C,((Ce=t.itemForm.get("RH_total_weight"))==null?null:Ce.invalid)&&(((Ce=t.itemForm.get("RH_total_weight"))==null?null:Ce.dirty)||((Ce=t.itemForm.get("RH_total_weight"))==null?null:Ce.touched)))),m(2),d("ngIf",((le=t.itemForm.get("RH_total_weight"))==null?null:le.invalid)&&(((le=t.itemForm.get("RH_total_weight"))==null?null:le.dirty)||((le=t.itemForm.get("RH_total_weight"))==null?null:le.touched))),m(5),c("ngModel",t.item.batch.total_weight_milled),d("ngClass",u(166,C,((re=t.itemForm.get("total_weight_milled"))==null?null:re.invalid)&&(((re=t.itemForm.get("total_weight_milled"))==null?null:re.dirty)||((re=t.itemForm.get("total_weight_milled"))==null?null:re.touched)))),m(2),d("ngIf",((xe=t.itemForm.get("total_weight_milled"))==null?null:xe.invalid)&&(((xe=t.itemForm.get("total_milled_total_weight"))==null?null:xe.dirty)||((xe=t.itemForm.get("total_weight_milled"))==null?null:xe.touched))),m(11),c("ngModel",t.item.batch.AA_percentage_of_total),d("ngClass",u(168,C,((oe=t.itemForm.get("AA_percentage_of_total"))==null?null:oe.invalid)&&(((oe=t.itemForm.get("AA_percentage_of_total"))==null?null:oe.dirty)||((oe=t.itemForm.get("AA_percentage_of_total"))==null?null:oe.touched)))),m(2),d("ngIf",((ae=t.itemForm.get("AA_percentage_of_total"))==null?null:ae.invalid)&&(((ae=t.itemForm.get("AA_percentage_of_total"))==null?null:ae.dirty)||((ae=t.itemForm.get("AA_percentage_of_total"))==null?null:ae.touched))),m(5),c("ngModel",t.item.batch.AB_percentage_of_total),d("ngClass",u(170,C,((be=t.itemForm.get("AB_percentage_of_total"))==null?null:be.invalid)&&(((be=t.itemForm.get("AB_percentage_of_total"))==null?null:be.dirty)||((be=t.itemForm.get("AB_percentage_of_total"))==null?null:be.touched)))),m(2),d("ngIf",((me=t.itemForm.get("AB_percentage_of_total"))==null?null:me.invalid)&&(((me=t.itemForm.get("AB_percentage_of_total"))==null?null:me.dirty)||((me=t.itemForm.get("AB_percentage_of_total"))==null?null:me.touched))),m(5),c("ngModel",t.item.batch.PB_percentage_of_total),d("ngClass",u(172,C,((de=t.itemForm.get("PB_percentage_of_total"))==null?null:de.invalid)&&(((de=t.itemForm.get("PB_percentage_of_total"))==null?null:de.dirty)||((de=t.itemForm.get("PB_percentage_of_total"))==null?null:de.touched)))),m(2),d("ngIf",((se=t.itemForm.get("PB_percentage_of_total"))==null?null:se.invalid)&&(((se=t.itemForm.get("PB_percentage_of_total"))==null?null:se.dirty)||((se=t.itemForm.get("PB_percentage_of_total"))==null?null:se.touched))),m(5),c("ngModel",t.item.batch.MH_percentage_of_total),d("ngClass",u(174,C,((Le=t.itemForm.get("MH_percentage_of_total"))==null?null:Le.invalid)&&(((Le=t.itemForm.get("MH_percentage_of_total"))==null?null:Le.dirty)||((Le=t.itemForm.get("MH_percentage_of_total"))==null?null:Le.touched)))),m(2),d("ngIf",((ke=t.itemForm.get("MH_percentage_of_total"))==null?null:ke.invalid)&&(((ke=t.itemForm.get("MH_percentage_of_total"))==null?null:ke.dirty)||((ke=t.itemForm.get("MH_percentage_of_total"))==null?null:ke.touched))),m(5),c("ngModel",t.item.batch.ML_percentage_of_total),d("ngClass",u(176,C,((He=t.itemForm.get("ML_percentage_of_total"))==null?null:He.invalid)&&(((He=t.itemForm.get("ML_percentage_of_total"))==null?null:He.dirty)||((He=t.itemForm.get("ML_percentage_of_total"))==null?null:He.touched)))),m(2),d("ngIf",((Re=t.itemForm.get("ML_percentage_of_total"))==null?null:Re.invalid)&&(((Re=t.itemForm.get("ML_percentage_of_total"))==null?null:Re.dirty)||((Re=t.itemForm.get("ML_percentage_of_total"))==null?null:Re.touched))),m(5),c("ngModel",t.item.batch.NH_percentage_of_total),d("ngClass",u(178,C,((Oe=t.itemForm.get("NH_percentage_of_total"))==null?null:Oe.invalid)&&(((Oe=t.itemForm.get("NH_percentage_of_total"))==null?null:Oe.dirty)||((Oe=t.itemForm.get("NH_percentage_of_total"))==null?null:Oe.touched)))),m(2),d("ngIf",((De=t.itemForm.get("NH_percentage_of_total"))==null?null:De.invalid)&&(((De=t.itemForm.get("NH_percentage_of_total"))==null?null:De.dirty)||((De=t.itemForm.get("NH_percentage_of_total"))==null?null:De.touched))),m(5),c("ngModel",t.item.batch.NL_percentage_of_total),d("ngClass",u(180,C,((Ve=t.itemForm.get("NL_percentage_of_total"))==null?null:Ve.invalid)&&(((Ve=t.itemForm.get("NL_percentage_of_total"))==null?null:Ve.dirty)||((Ve=t.itemForm.get("NL_percentage_of_total"))==null?null:Ve.touched)))),m(2),d("ngIf",((Ge=t.itemForm.get("NL_percentage_of_total"))==null?null:Ge.invalid)&&(((Ge=t.itemForm.get("NL_percentage_of_total"))==null?null:Ge.dirty)||((Ge=t.itemForm.get("NL_percentage_of_total"))==null?null:Ge.touched))),m(5),c("ngModel",t.item.batch.RH_percentage_of_total),d("ngClass",u(182,C,((je=t.itemForm.get("RH_percentage_of_total"))==null?null:je.invalid)&&(((je=t.itemForm.get("RH_percentage_of_total"))==null?null:je.dirty)||((je=t.itemForm.get("RH_percentage_of_total"))==null?null:je.touched)))),m(2),d("ngIf",((Ue=t.itemForm.get("RH_percentage_of_total"))==null?null:Ue.invalid)&&(((Ue=t.itemForm.get("RH_percentage_of_total"))==null?null:Ue.dirty)||((Ue=t.itemForm.get("RH_percentage_of_total"))==null?null:Ue.touched))),m(5),c("ngModel",t.item.batch.total_percentage_of_total_milled),d("ngClass",u(184,C,((ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:ze.invalid)&&(((ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:ze.dirty)||((ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:ze.touched)))),m(2),d("ngIf",((Ke=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ke.invalid)&&(((Ke=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ke.dirty)||((Ke=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ke.touched))),m(11),c("ngModel",t.item.batch.AA_bags),d("ngClass",u(186,C,((Ye=t.itemForm.get("AA_bags"))==null?null:Ye.invalid)&&(((Ye=t.itemForm.get("AA_bags"))==null?null:Ye.dirty)||((Ye=t.itemForm.get("AA_bags"))==null?null:Ye.touched)))),m(2),d("ngIf",((Je=t.itemForm.get("AA_bags"))==null?null:Je.invalid)&&(((Je=t.itemForm.get("AA_bags"))==null?null:Je.dirty)||((Je=t.itemForm.get("AA_bags"))==null?null:Je.touched))),m(5),c("ngModel",t.item.batch.AB_bags),d("ngClass",u(188,C,((Qe=t.itemForm.get("AB_bags"))==null?null:Qe.invalid)&&(((Qe=t.itemForm.get("AB_bags"))==null?null:Qe.dirty)||((Qe=t.itemForm.get("AB_bags"))==null?null:Qe.touched)))),m(2),d("ngIf",((Xe=t.itemForm.get("AB_bags"))==null?null:Xe.invalid)&&(((Xe=t.itemForm.get("AB_bags"))==null?null:Xe.dirty)||((Xe=t.itemForm.get("AB_bags"))==null?null:Xe.touched))),m(5),c("ngModel",t.item.batch.PB_bags),d("ngClass",u(190,C,((Ze=t.itemForm.get("PB_bags"))==null?null:Ze.invalid)&&(((Ze=t.itemForm.get("PB_bags"))==null?null:Ze.dirty)||((Ze=t.itemForm.get("PB_bags"))==null?null:Ze.touched)))),m(2),d("ngIf",(($e=t.itemForm.get("PB_bags"))==null?null:$e.invalid)&&((($e=t.itemForm.get("PB_bags"))==null?null:$e.dirty)||(($e=t.itemForm.get("PB_bags"))==null?null:$e.touched))),m(5),c("ngModel",t.item.batch.MH_bags),d("ngClass",u(192,C,((et=t.itemForm.get("MH_bags"))==null?null:et.invalid)&&(((et=t.itemForm.get("MH_bags"))==null?null:et.dirty)||((et=t.itemForm.get("MH_bags"))==null?null:et.touched)))),m(2),d("ngIf",((tt=t.itemForm.get("MH_bags"))==null?null:tt.invalid)&&(((tt=t.itemForm.get("MH_bags"))==null?null:tt.dirty)||((tt=t.itemForm.get("MH_bags"))==null?null:tt.touched))),m(5),c("ngModel",t.item.batch.ML_bags),d("ngClass",u(194,C,((it=t.itemForm.get("ML_bags"))==null?null:it.invalid)&&(((it=t.itemForm.get("ML_bags"))==null?null:it.dirty)||((it=t.itemForm.get("ML_bags"))==null?null:it.touched)))),m(2),d("ngIf",((nt=t.itemForm.get("ML_bags"))==null?null:nt.invalid)&&(((nt=t.itemForm.get("ML_bags"))==null?null:nt.dirty)||((nt=t.itemForm.get("ML_bags"))==null?null:nt.touched))),m(5),c("ngModel",t.item.batch.NH_bags),d("ngClass",u(196,C,((lt=t.itemForm.get("NH_bags"))==null?null:lt.invalid)&&(((lt=t.itemForm.get("NH_bags"))==null?null:lt.dirty)||((lt=t.itemForm.get("NH_bags"))==null?null:lt.touched)))),m(2),d("ngIf",((rt=t.itemForm.get("NH_bags"))==null?null:rt.invalid)&&(((rt=t.itemForm.get("NH_bags"))==null?null:rt.dirty)||((rt=t.itemForm.get("NH_bags"))==null?null:rt.touched))),m(5),c("ngModel",t.item.batch.NL_bags),d("ngClass",u(198,C,((ot=t.itemForm.get("NL_bags"))==null?null:ot.invalid)&&(((ot=t.itemForm.get("NL_bags"))==null?null:ot.dirty)||((ot=t.itemForm.get("NL_bags"))==null?null:ot.touched)))),m(2),d("ngIf",((at=t.itemForm.get("NL_bags"))==null?null:at.invalid)&&(((at=t.itemForm.get("NL_bags"))==null?null:at.dirty)||((at=t.itemForm.get("NL_bags"))==null?null:at.touched))),m(5),c("ngModel",t.item.batch.RH_bags),d("ngClass",u(200,C,((mt=t.itemForm.get("RH_bags"))==null?null:mt.invalid)&&(((mt=t.itemForm.get("RH_bags"))==null?null:mt.dirty)||((mt=t.itemForm.get("RH_bags"))==null?null:mt.touched)))),m(2),d("ngIf",((dt=t.itemForm.get("RH_bags"))==null?null:dt.invalid)&&(((dt=t.itemForm.get("RH_bags"))==null?null:dt.dirty)||((dt=t.itemForm.get("RH_bags"))==null?null:dt.touched))),m(5),c("ngModel",t.item.batch.total_bags_milled),d("ngClass",u(202,C,((st=t.itemForm.get("total_bags_milled"))==null?null:st.invalid)&&(((st=t.itemForm.get("total_bags_milled"))==null?null:st.dirty)||((st=t.itemForm.get("total_bags_milled"))==null?null:st.touched)))),m(2),d("ngIf",((pt=t.itemForm.get("total_bags_milled"))==null?null:pt.invalid)&&(((pt=t.itemForm.get("total_bags_milled"))==null?null:pt.dirty)||((pt=t.itemForm.get("total_bags_milled"))==null?null:pt.touched))),m(11),c("ngModel",t.item.batch.AA_pockets),d("ngClass",u(204,C,((_t=t.itemForm.get("AA_pockets"))==null?null:_t.invalid)&&(((_t=t.itemForm.get("AA_pockets"))==null?null:_t.dirty)||((_t=t.itemForm.get("AA_pockets"))==null?null:_t.touched)))),m(2),d("ngIf",((ut=t.itemForm.get("AA_pockets"))==null?null:ut.invalid)&&(((ut=t.itemForm.get("AA_pockets"))==null?null:ut.dirty)||((ut=t.itemForm.get("AA_pockets"))==null?null:ut.touched))),m(5),c("ngModel",t.item.batch.AB_pockets),d("ngClass",u(206,C,((gt=t.itemForm.get("AB_pockets"))==null?null:gt.invalid)&&(((gt=t.itemForm.get("AB_pockets"))==null?null:gt.dirty)||((gt=t.itemForm.get("AB_pockets"))==null?null:gt.touched)))),m(2),d("ngIf",((ct=t.itemForm.get("AB_pockets"))==null?null:ct.invalid)&&(((ct=t.itemForm.get("AB_pockets"))==null?null:ct.dirty)||((ct=t.itemForm.get("AB_pockets"))==null?null:ct.touched))),m(5),c("ngModel",t.item.batch.PB_pockets),d("ngClass",u(208,C,((ft=t.itemForm.get("PB_pockets"))==null?null:ft.invalid)&&(((ft=t.itemForm.get("PB_pockets"))==null?null:ft.dirty)||((ft=t.itemForm.get("PB_pockets"))==null?null:ft.touched)))),m(2),d("ngIf",((ht=t.itemForm.get("PB_pockets"))==null?null:ht.invalid)&&(((ht=t.itemForm.get("PB_pockets"))==null?null:ht.dirty)||((ht=t.itemForm.get("PB_pockets"))==null?null:ht.touched))),m(5),c("ngModel",t.item.batch.MH_pockets),d("ngClass",u(210,C,((vt=t.itemForm.get("MH_pockets"))==null?null:vt.invalid)&&(((vt=t.itemForm.get("MH_pockets"))==null?null:vt.dirty)||((vt=t.itemForm.get("MH_pockets"))==null?null:vt.touched)))),m(2),d("ngIf",((yt=t.itemForm.get("MH_pockets"))==null?null:yt.invalid)&&(((yt=t.itemForm.get("MH_pockets"))==null?null:yt.dirty)||((yt=t.itemForm.get("MH_pockets"))==null?null:yt.touched))),m(5),c("ngModel",t.item.batch.ML_pockets),d("ngClass",u(212,C,((Ct=t.itemForm.get("ML_pockets"))==null?null:Ct.invalid)&&(((Ct=t.itemForm.get("ML_pockets"))==null?null:Ct.dirty)||((Ct=t.itemForm.get("ML_pockets"))==null?null:Ct.touched)))),m(2),d("ngIf",((xt=t.itemForm.get("ML_pockets"))==null?null:xt.invalid)&&(((xt=t.itemForm.get("ML_pockets"))==null?null:xt.dirty)||((xt=t.itemForm.get("ML_pockets"))==null?null:xt.touched))),m(5),c("ngModel",t.item.batch.NH_pockets),d("ngClass",u(214,C,((bt=t.itemForm.get("NH_pockets"))==null?null:bt.invalid)&&(((bt=t.itemForm.get("NH_pockets"))==null?null:bt.dirty)||((bt=t.itemForm.get("NH_pockets"))==null?null:bt.touched)))),m(2),d("ngIf",((St=t.itemForm.get("NH_pockets"))==null?null:St.invalid)&&(((St=t.itemForm.get("NH_pockets"))==null?null:St.dirty)||((St=t.itemForm.get("NH_pockets"))==null?null:St.touched))),m(5),c("ngModel",t.item.batch.NL_pockets),d("ngClass",u(216,C,((Ft=t.itemForm.get("NL_pockets"))==null?null:Ft.invalid)&&(((Ft=t.itemForm.get("NL_pockets"))==null?null:Ft.dirty)||((Ft=t.itemForm.get("NL_pockets"))==null?null:Ft.touched)))),m(2),d("ngIf",((Mt=t.itemForm.get("NL_pockets"))==null?null:Mt.invalid)&&(((Mt=t.itemForm.get("NL_pockets"))==null?null:Mt.dirty)||((Mt=t.itemForm.get("NL_pockets"))==null?null:Mt.touched))),m(5),c("ngModel",t.item.batch.RH_pockets),d("ngClass",u(218,C,((Et=t.itemForm.get("RH_pockets"))==null?null:Et.invalid)&&(((Et=t.itemForm.get("RH_pockets"))==null?null:Et.dirty)||((Et=t.itemForm.get("RH_pockets"))==null?null:Et.touched)))),m(2),d("ngIf",((Tt=t.itemForm.get("RH_pockets"))==null?null:Tt.invalid)&&(((Tt=t.itemForm.get("RH_pockets"))==null?null:Tt.dirty)||((Tt=t.itemForm.get("RH_pockets"))==null?null:Tt.touched))),m(5),c("ngModel",t.item.batch.total_pockets_milled),d("ngClass",u(220,C,((wt=t.itemForm.get("total_pockets_milled"))==null?null:wt.invalid)&&(((wt=t.itemForm.get("total_pockets_milled"))==null?null:wt.dirty)||((wt=t.itemForm.get("total_pockets_milled"))==null?null:wt.touched)))),m(2),d("ngIf",((It=t.itemForm.get("total_pockets_milled"))==null?null:It.invalid)&&(((It=t.itemForm.get("total_pockets_milled"))==null?null:It.dirty)||((It=t.itemForm.get("total_pockets_milled"))==null?null:It.touched))),m(11),c("ngModel",t.item.batch.AA_class),d("ngClass",u(222,C,((Pt=t.itemForm.get("AA_class"))==null?null:Pt.invalid)&&(((Pt=t.itemForm.get("AA_class"))==null?null:Pt.dirty)||((Pt=t.itemForm.get("AA_class"))==null?null:Pt.touched)))),m(2),d("ngIf",((Nt=t.itemForm.get("AA_class"))==null?null:Nt.invalid)&&(((Nt=t.itemForm.get("AA_class"))==null?null:Nt.dirty)||((Nt=t.itemForm.get("AA_class"))==null?null:Nt.touched))),m(5),c("ngModel",t.item.batch.AB_class),d("ngClass",u(224,C,((Bt=t.itemForm.get("AB_class"))==null?null:Bt.invalid)&&(((Bt=t.itemForm.get("AB_class"))==null?null:Bt.dirty)||((Bt=t.itemForm.get("AB_class"))==null?null:Bt.touched)))),m(2),d("ngIf",((At=t.itemForm.get("AB_class"))==null?null:At.invalid)&&(((At=t.itemForm.get("AB_class"))==null?null:At.dirty)||((At=t.itemForm.get("AB_class"))==null?null:At.touched))),m(5),c("ngModel",t.item.batch.PB_class),d("ngClass",u(226,C,((Wt=t.itemForm.get("PB_class"))==null?null:Wt.invalid)&&(((Wt=t.itemForm.get("PB_class"))==null?null:Wt.dirty)||((Wt=t.itemForm.get("PB_class"))==null?null:Wt.touched)))),m(2),d("ngIf",((qt=t.itemForm.get("PB_class"))==null?null:qt.invalid)&&(((qt=t.itemForm.get("PB_class"))==null?null:qt.dirty)||((qt=t.itemForm.get("PB_class"))==null?null:qt.touched))),m(5),c("ngModel",t.item.batch.MH_class),d("ngClass",u(228,C,((Lt=t.itemForm.get("MH_class"))==null?null:Lt.invalid)&&(((Lt=t.itemForm.get("MH_class"))==null?null:Lt.dirty)||((Lt=t.itemForm.get("MH_class"))==null?null:Lt.touched)))),m(2),d("ngIf",((kt=t.itemForm.get("MH_class"))==null?null:kt.invalid)&&(((kt=t.itemForm.get("MH_class"))==null?null:kt.dirty)||((kt=t.itemForm.get("MH_class"))==null?null:kt.touched))),m(5),c("ngModel",t.item.batch.ML_class),d("ngClass",u(230,C,((Ht=t.itemForm.get("ML_class"))==null?null:Ht.invalid)&&(((Ht=t.itemForm.get("ML_class"))==null?null:Ht.dirty)||((Ht=t.itemForm.get("ML_class"))==null?null:Ht.touched)))),m(2),d("ngIf",((Rt=t.itemForm.get("ML_class"))==null?null:Rt.invalid)&&(((Rt=t.itemForm.get("ML_class"))==null?null:Rt.dirty)||((Rt=t.itemForm.get("ML_class"))==null?null:Rt.touched))),m(5),c("ngModel",t.item.batch.NH_class),d("ngClass",u(232,C,((Ot=t.itemForm.get("NH_class"))==null?null:Ot.invalid)&&(((Ot=t.itemForm.get("NH_class"))==null?null:Ot.dirty)||((Ot=t.itemForm.get("NH_class"))==null?null:Ot.touched)))),m(2),d("ngIf",((Dt=t.itemForm.get("NH_class"))==null?null:Dt.invalid)&&(((Dt=t.itemForm.get("NH_class"))==null?null:Dt.dirty)||((Dt=t.itemForm.get("NH_class"))==null?null:Dt.touched))),m(5),c("ngModel",t.item.batch.NL_class),d("ngClass",u(234,C,((Vt=t.itemForm.get("NL_class"))==null?null:Vt.invalid)&&(((Vt=t.itemForm.get("NL_class"))==null?null:Vt.dirty)||((Vt=t.itemForm.get("NL_class"))==null?null:Vt.touched)))),m(2),d("ngIf",((Gt=t.itemForm.get("NL_class"))==null?null:Gt.invalid)&&(((Gt=t.itemForm.get("NL_class"))==null?null:Gt.dirty)||((Gt=t.itemForm.get("NL_class"))==null?null:Gt.touched))),m(5),c("ngModel",t.item.batch.RH_class),d("ngClass",u(236,C,((jt=t.itemForm.get("RH_class"))==null?null:jt.invalid)&&(((jt=t.itemForm.get("RH_class"))==null?null:jt.dirty)||((jt=t.itemForm.get("RH_class"))==null?null:jt.touched)))),m(2),d("ngIf",((Ut=t.itemForm.get("RH_class"))==null?null:Ut.invalid)&&(((Ut=t.itemForm.get("RH_class"))==null?null:Ut.dirty)||((Ut=t.itemForm.get("RH_class"))==null?null:Ut.touched))),m(18),c("ngModel",t.item.batch.milled_at),d("ngClass",u(238,C,t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched))),m(2),d("ngIf",t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[U,z,A,V,R,W,q,L,k,X,fe,he,Y,Te,ce,J,Q,$,Z],encapsulation:2})}};var ue=r=>({"is-invalid":r});function io(r,o){r&1&&S(0,"app-progress")}function no(r,o){if(r&1&&(i(0,"option",35),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function lo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function ro(r,o){if(r&1&&(i(0,"div",36),e(1,`
                  `),s(2,lo,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("processing_method_id"))==null||l.errors==null?null:l.errors.required)}}function oo(r,o){if(r&1&&(i(0,"option",35),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function ao(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function mo(r,o){if(r&1&&(i(0,"div",36),e(1,`
                  `),s(2,ao,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("processing_type_id"))==null||l.errors==null?null:l.errors.required)}}function so(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function po(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,so,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("parchment_1"))==null||l.errors==null?null:l.errors.required)}}function _o(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function uo(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,_o,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("parchment_2"))==null||l.errors==null?null:l.errors.required)}}function go(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function co(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,go,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("parchment_3"))==null||l.errors==null?null:l.errors.required)}}function fo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function ho(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,fo,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("parchment_light"))==null||l.errors==null?null:l.errors.required)}}function vo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function yo(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,vo,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("naturals"))==null||l.errors==null?null:l.errors.required)}}function Co(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function xo(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,Co,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("mbuni"))==null||l.errors==null?null:l.errors.required)}}function bo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function So(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,bo,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("clean_coffee"))==null||l.errors==null?null:l.errors.required)}}function Fo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Mo(r,o){if(r&1&&(i(0,"div",36),e(1,`
                            `),s(2,Fo,2,0,"div",0),e(3,`
                          `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("total_processed_coffee"))==null||l.errors==null?null:l.errors.required)}}function Eo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function To(r,o){if(r&1&&(i(0,"div",36),e(1,`
                  `),s(2,Eo,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("moisture_content").errors)==null?null:l.required)}}function wo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Io(r,o){if(r&1&&(i(0,"div",36),e(1,`
                  `),s(2,wo,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("processed_at").errors)==null?null:l.required)}}var si=class r{constructor(o,l,t,p,a){this.mCoffeeOperationService=o;this.mToastrService=l;this.router=t;this.fb=p;this.route=a;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({processing_method_id:["",g.required],processing_type_id:["",g.nullValidator],parchment_1:["",g.nullValidator],parchment_2:["",g.nullValidator],parchment_3:["",g.nullValidator],parchment_light:["",g.nullValidator],naturals:["",g.nullValidator],mbuni:["",g.nullValidator],clean_coffee:["",g.nullValidator],total_processed_coffee:["",g.nullValidator],moisture_content:["",g.required],processed_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.processingItem(o,this.id).subscribe({next:l=>{l&&(this.mToastrService.success(l.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mProcessingMethods=o.data.processing_methods,this.mProcessingTypes=o.data.processing_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onProcessingMethodChange(o){let l=o.value;this.mProgress.set(!0),this.mCoffeeOperationService.filterProcessingMethodTypes(l).subscribe({next:t=>{t&&(this.mProcessingTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onProcessingTypeChange(o){let l=o.value;this.itemForm.patchValue({parchment_1:"",parchment_2:"",parchment_3:"",parchment_light:"",naturals:"",mbuni:"",clean_coffee:"",total_processed_coffee:""})}onGradeChange(o){let l=["parchment_1","parchment_2","parchment_3","parchment_light","naturals","mbuni","clean_coffee"],t=this.itemForm.getRawValue(),p=l.reduce((a,v)=>a+(Number(t[v])||0),0);this.itemForm.patchValue({total_processed_coffee:p})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(pe),y(_e),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-processing"]],standalone:!1,decls:204,vars:72,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","processing_method_id",1,"col-form-label","required"],["formControlName","processing_method_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","processing_type_id",1,"col-form-label","required"],["formControlName","processing_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","total_processed_coffee",1,"col-form-label","required"],[1,"table-responsive"],[1,"table"],["scope","col"],["scope","row"],["formControlName","parchment_1","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_2","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_3","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_light","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","naturals","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","mbuni","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","clean_coffee","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","total_processed_coffee","type","number","readonly","",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","processed_at",1,"col-form-label","required"],["formControlName","processed_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(l,t){if(l&1&&(s(0,io,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Processing Method:"),n(),e(19,`
                `),i(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.processing_method_id,a)||(t.item.batch.processing_method_id=a),a}),x("change",function(a){return t.onProcessingMethodChange(a.target)}),e(21,`
                  `),i(22,"option",9),e(23,"--- Select method ---"),n(),e(24,`
                  `),s(25,no,2,3,"option",10),e(26,`
                `),n(),e(27,`
                `),s(28,ro,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),i(32,"div",5),e(33,`
              `),i(34,"div",6),e(35,`
                `),i(36,"label",12),e(37,"Processing Type:"),n(),e(38,`
                `),i(39,"select",13),h("ngModelChange",function(a){return f(t.item.batch.processing_type_id,a)||(t.item.batch.processing_type_id=a),a}),x("change",function(a){return t.onProcessingTypeChange(a.target)}),e(40,`
                  `),i(41,"option",9),e(42,"--- Select type ---"),n(),e(43,`
                  `),s(44,oo,2,3,"option",10),e(45,`
                `),n(),e(46,`
                `),s(47,mo,4,1,"div",11),e(48,`
              `),n(),e(49,`
            `),n(),e(50,`
            `),i(51,"div",14),e(52,`
              `),i(53,"div",6),e(54,`
                `),i(55,"label",15),e(56,"Coffee Grades:"),n(),e(57,`
                `),i(58,"div",16),e(59,`
                  `),i(60,"table",17),e(61,`
                    `),i(62,"thead"),e(63,`
                      `),i(64,"tr"),e(65,`
                        `),i(66,"th",18),e(67,"GRADE"),n(),e(68,`
                        `),i(69,"th",18),e(70,"P1"),n(),e(71,`
                        `),i(72,"th",18),e(73,"P2"),n(),e(74,`
                        `),i(75,"th",18),e(76,"P3"),n(),e(77,`
                        `),i(78,"th",18),e(79,"PL"),n(),e(80,`
                        `),i(81,"th",18),e(82,"Naturals"),n(),e(83,`
                        `),i(84,"th",18),e(85,"Mbuni"),n(),e(86,`
                        `),i(87,"th",18),e(88,"Clean Coffee"),n(),e(89,`
                        `),i(90,"th",18),e(91,"Total"),n(),e(92,`
                      `),n(),e(93,`
                    `),n(),e(94,`
                    `),i(95,"tbody"),e(96,`
                      `),i(97,"tr"),e(98,`
                        `),i(99,"th",19),e(100,"No. of Bags"),n(),e(101,`
                        `),i(102,"td"),e(103,`
                          `),i(104,"input",20),h("ngModelChange",function(a){return f(t.item.batch.parchment_1,a)||(t.item.batch.parchment_1=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(105,`
                          `),s(106,po,4,1,"div",11),e(107,`
                        `),n(),e(108,`
                        `),i(109,"td"),e(110,`
                          `),i(111,"input",21),h("ngModelChange",function(a){return f(t.item.batch.parchment_2,a)||(t.item.batch.parchment_2=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(112,`
                          `),s(113,uo,4,1,"div",11),e(114,`
                        `),n(),e(115,`
                        `),i(116,"td"),e(117,`
                          `),i(118,"input",22),h("ngModelChange",function(a){return f(t.item.batch.parchment_3,a)||(t.item.batch.parchment_3=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(119,`
                          `),s(120,co,4,1,"div",11),e(121,`
                        `),n(),e(122,`
                        `),i(123,"td"),e(124,`
                          `),i(125,"input",23),h("ngModelChange",function(a){return f(t.item.batch.parchment_light,a)||(t.item.batch.parchment_light=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(126,`
                          `),s(127,ho,4,1,"div",11),e(128,`
                        `),n(),e(129,`
                        `),i(130,"td"),e(131,`
                          `),i(132,"input",24),h("ngModelChange",function(a){return f(t.item.batch.naturals,a)||(t.item.batch.naturals=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(133,`
                          `),s(134,yo,4,1,"div",11),e(135,`
                        `),n(),e(136,`
                        `),i(137,"td"),e(138,`
                          `),i(139,"input",25),h("ngModelChange",function(a){return f(t.item.batch.mbuni,a)||(t.item.batch.mbuni=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(140,`
                          `),s(141,xo,4,1,"div",11),e(142,`
                        `),n(),e(143,`
                        `),i(144,"td"),e(145,`
                          `),i(146,"input",26),h("ngModelChange",function(a){return f(t.item.batch.clean_coffee,a)||(t.item.batch.clean_coffee=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(147,`
                          `),s(148,So,4,1,"div",11),e(149,`
                        `),n(),e(150,`
                        `),i(151,"td"),e(152,`
                          `),i(153,"input",27),h("ngModelChange",function(a){return f(t.item.batch.total_processed_coffee,a)||(t.item.batch.total_processed_coffee=a),a}),x("change",function(a){return t.onGradeChange(a.target)}),n(),e(154,`
                          `),s(155,Mo,4,1,"div",11),e(156,`
                        `),n(),e(157,`
                      `),n(),e(158,`
                    `),n(),e(159,`
                  `),n(),e(160,`
                `),n(),e(161,`
              `),n(),e(162,`
            `),n(),e(163,`
            `),i(164,"div",5),e(165,`
              `),i(166,"div",6),e(167,`
                `),i(168,"label",28),e(169,"Moisture Content (%):"),n(),e(170,`
                `),i(171,"input",29),h("ngModelChange",function(a){return f(t.item.batch.moisture_content,a)||(t.item.batch.moisture_content=a),a}),n(),e(172,`
                `),s(173,To,4,1,"div",11),e(174,`
              `),n(),e(175,`
            `),n(),e(176,`
              `),i(177,"div",5),e(178,`
              `),i(179,"div",6),e(180,`
                `),i(181,"label",30),e(182,"Processed At:"),n(),e(183,`
                `),i(184,"input",31),h("ngModelChange",function(a){return f(t.item.batch.processed_at,a)||(t.item.batch.processed_at=a),a}),n(),e(185,`
                `),s(186,Io,4,1,"div",11),e(187,`
              `),n(),e(188,`
            `),n(),e(189,`

          `),n(),e(190,`
          `),i(191,"div",32),e(192,`
            `),i(193,"button",33),e(194,"Cancel"),n(),e(195,`
            `),i(196,"button",34),e(197,"Submit"),n(),e(198,`
          `),n(),e(199,`
        `),n(),e(200,`

      `),n(),e(201,`
    `),n(),e(202,`
  `),n(),e(203,`
`),n()),l&2){let p,a,v,F,E,I,T,w,P,M,G,ge,ee,te,ye,ie,ne,Ce,le,re,xe,oe,ae,be,me,de,se;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.processing_method_id),d("ngClass",u(48,ue,((p=t.itemForm.get("processing_method_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("processing_method_id"))==null?null:p.dirty)||((p=t.itemForm.get("processing_method_id"))==null?null:p.touched)))),m(5),d("ngForOf",t.mProcessingMethods),m(3),d("ngIf",((a=t.itemForm.get("processing_method_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("processing_method_id"))==null?null:a.dirty)||((a=t.itemForm.get("processing_method_id"))==null?null:a.touched))),m(11),c("ngModel",t.item.batch.processing_type_id),d("ngClass",u(50,ue,((v=t.itemForm.get("processing_type_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("processing_type_id"))==null?null:v.dirty)||((v=t.itemForm.get("processing_type_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mProcessingTypes),m(3),d("ngIf",((F=t.itemForm.get("processing_type_id"))==null?null:F.invalid)&&(((F=t.itemForm.get("processing_type_id"))==null?null:F.dirty)||((F=t.itemForm.get("processing_type_id"))==null?null:F.touched))),m(57),c("ngModel",t.item.batch.parchment_1),d("ngClass",u(52,ue,((E=t.itemForm.get("parchment_1"))==null?null:E.invalid)&&(((E=t.itemForm.get("parchment_1"))==null?null:E.dirty)||((E=t.itemForm.get("parchment_1"))==null?null:E.touched))))("readonly",((I=t.itemForm.get("processing_type_id"))==null?null:I.value)==2),m(2),d("ngIf",((T=t.itemForm.get("parchment_1"))==null?null:T.invalid)&&(((T=t.itemForm.get("parchment_1"))==null?null:T.dirty)||((T=t.itemForm.get("parchment_1"))==null?null:T.touched))),m(5),c("ngModel",t.item.batch.parchment_2),d("ngClass",u(54,ue,((w=t.itemForm.get("parchment_2"))==null?null:w.invalid)&&(((w=t.itemForm.get("parchment_2"))==null?null:w.dirty)||((w=t.itemForm.get("parchment_2"))==null?null:w.touched))))("readonly",((P=t.itemForm.get("processing_type_id"))==null?null:P.value)==2),m(2),d("ngIf",((M=t.itemForm.get("parchment_2"))==null?null:M.invalid)&&(((M=t.itemForm.get("parchment_2"))==null?null:M.dirty)||((M=t.itemForm.get("parchment_2"))==null?null:M.touched))),m(5),c("ngModel",t.item.batch.parchment_3),d("ngClass",u(56,ue,((G=t.itemForm.get("parchment_3"))==null?null:G.invalid)&&(((G=t.itemForm.get("parchment_3"))==null?null:G.dirty)||((G=t.itemForm.get("parchment_3"))==null?null:G.touched))))("readonly",((ge=t.itemForm.get("processing_type_id"))==null?null:ge.value)==2),m(2),d("ngIf",((ee=t.itemForm.get("parchment_3"))==null?null:ee.invalid)&&(((ee=t.itemForm.get("parchment_3"))==null?null:ee.dirty)||((ee=t.itemForm.get("parchment_3"))==null?null:ee.touched))),m(5),c("ngModel",t.item.batch.parchment_light),d("ngClass",u(58,ue,((te=t.itemForm.get("parchment_light"))==null?null:te.invalid)&&(((te=t.itemForm.get("parchment_light"))==null?null:te.dirty)||((te=t.itemForm.get("parchment_light"))==null?null:te.touched))))("readonly",((ye=t.itemForm.get("processing_type_id"))==null?null:ye.value)==2),m(2),d("ngIf",((ie=t.itemForm.get("parchment_light"))==null?null:ie.invalid)&&(((ie=t.itemForm.get("parchment_light"))==null?null:ie.dirty)||((ie=t.itemForm.get("parchment_light"))==null?null:ie.touched))),m(5),c("ngModel",t.item.batch.naturals),d("ngClass",u(60,ue,((ne=t.itemForm.get("naturals"))==null?null:ne.invalid)&&(((ne=t.itemForm.get("naturals"))==null?null:ne.dirty)||((ne=t.itemForm.get("naturals"))==null?null:ne.touched))))("readonly",((Ce=t.itemForm.get("processing_type_id"))==null?null:Ce.value)!=2),m(2),d("ngIf",((le=t.itemForm.get("naturals"))==null?null:le.invalid)&&(((le=t.itemForm.get("naturals"))==null?null:le.dirty)||((le=t.itemForm.get("naturals"))==null?null:le.touched))),m(5),c("ngModel",t.item.batch.mbuni),d("ngClass",u(62,ue,((re=t.itemForm.get("mbuni"))==null?null:re.invalid)&&(((re=t.itemForm.get("mbuni"))==null?null:re.dirty)||((re=t.itemForm.get("mbuni"))==null?null:re.touched))))("readonly",((xe=t.itemForm.get("processing_type_id"))==null?null:xe.value)==2),m(2),d("ngIf",((oe=t.itemForm.get("mbuni"))==null?null:oe.invalid)&&(((oe=t.itemForm.get("mbuni"))==null?null:oe.dirty)||((oe=t.itemForm.get("mbuni"))==null?null:oe.touched))),m(5),c("ngModel",t.item.batch.clean_coffee),d("ngClass",u(64,ue,((ae=t.itemForm.get("clean_coffee"))==null?null:ae.invalid)&&(((ae=t.itemForm.get("clean_coffee"))==null?null:ae.dirty)||((ae=t.itemForm.get("clean_coffee"))==null?null:ae.touched))))("readonly",((be=t.itemForm.get("processing_type_id"))==null?null:be.value)==2),m(2),d("ngIf",((me=t.itemForm.get("clean_coffee"))==null?null:me.invalid)&&(((me=t.itemForm.get("clean_coffee"))==null?null:me.dirty)||((me=t.itemForm.get("clean_coffee"))==null?null:me.touched))),m(5),c("ngModel",t.item.batch.total_processed_coffee),d("ngClass",u(66,ue,((de=t.itemForm.get("total_processed_coffee"))==null?null:de.invalid)&&(((de=t.itemForm.get("total_processed_coffee"))==null?null:de.dirty)||((de=t.itemForm.get("total_processed_coffee"))==null?null:de.touched)))),m(2),d("ngIf",((se=t.itemForm.get("total_processed_coffee"))==null?null:se.invalid)&&(((se=t.itemForm.get("total_processed_coffee"))==null?null:se.dirty)||((se=t.itemForm.get("total_processed_coffee"))==null?null:se.touched))),m(16),c("ngModel",t.item.batch.moisture_content),d("ngClass",u(68,ue,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),d("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(11),c("ngModel",t.item.batch.processed_at),d("ngClass",u(70,ue,t.itemForm.get("processed_at").invalid&&(t.itemForm.get("processed_at").dirty||t.itemForm.get("processed_at").touched))),m(2),d("ngIf",t.itemForm.get("processed_at").invalid&&(t.itemForm.get("processed_at").dirty||t.itemForm.get("processed_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[U,z,A,V,R,W,q,L,k,X,fe,he,Y,Te,ce,J,Q,$,Z],encapsulation:2})}};var Oi=r=>({"is-invalid":r});function No(r,o){r&1&&S(0,"app-progress")}function Bo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Ao(r,o){if(r&1&&(i(0,"div",15),e(1,`
                    `),s(2,Bo,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("booking_slip_number").errors)==null?null:l.required)}}function Wo(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function qo(r,o){if(r&1&&(i(0,"div",15),e(1,`
                    `),s(2,Wo,2,0,"div",0),e(3,`
                  `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("warehoused_at").errors)==null?null:l.required)}}var pi=class r{constructor(o,l,t,p,a){this.mCoffeeOperationService=o;this.mToastrService=l;this.router=t;this.fb=p;this.route=a;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({booking_slip_number:["",g.nullValidator],warehoused_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.warehousingItem(o,this.id).subscribe({next:l=>{l&&(this.mToastrService.success(l.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mMillingTypes=o.data.milling_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(pe),y(_e),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-warehousing"]],standalone:!1,decls:53,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","warehoused_at",1,"col-form-label","required"],["formControlName","warehoused_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"]],template:function(l,t){l&1&&(s(0,No,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),i(11,"div",4),e(12,`
              `),i(13,"div",5),e(14,`
                `),i(15,"div",6),e(16,`
                  `),i(17,"label",7),e(18,"Booking Slip Number:"),n(),e(19,`
                  `),i(20,"input",8),h("ngModelChange",function(a){return f(t.item.batch.booking_slip_number,a)||(t.item.batch.booking_slip_number=a),a}),n(),e(21,`
                  `),s(22,Ao,4,1,"div",9),e(23,`
                `),n(),e(24,`
              `),n(),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"div",6),e(29,`
                  `),i(30,"label",10),e(31,"Warehoused At:"),n(),e(32,`
                  `),i(33,"input",11),h("ngModelChange",function(a){return f(t.item.batch.warehoused_at,a)||(t.item.batch.warehoused_at=a),a}),n(),e(34,`
                  `),s(35,qo,4,1,"div",9),e(36,`
                `),n(),e(37,`
              `),n(),e(38,`

            `),n(),e(39,`
          `),i(40,"div",12),e(41,`
            `),i(42,"button",13),e(43,"Cancel"),n(),e(44,`
            `),i(45,"button",14),e(46,"Submit"),n(),e(47,`
          `),n(),e(48,`
        `),n(),e(49,`

      `),n(),e(50,`
    `),n(),e(51,`
  `),n(),e(52,`
`),n()),l&2&&(d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.booking_slip_number),d("ngClass",u(9,Oi,t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched))),m(2),d("ngIf",t.itemForm.get("booking_slip_number").invalid&&(t.itemForm.get("booking_slip_number").dirty||t.itemForm.get("booking_slip_number").touched)),m(11),c("ngModel",t.item.batch.warehoused_at),d("ngClass",u(11,Oi,t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched))),m(2),d("ngIf",t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched)),m(10),d("disabled",t.itemForm.invalid))},dependencies:[U,A,V,R,W,q,L,k,X,Y,J,Q,$,Z],encapsulation:2})}};var Di=r=>({"is-invalid":r});function ko(r,o){r&1&&S(0,"app-progress")}function Ho(r,o){if(r&1&&(i(0,"option",17),e(1),n()),r&2){let l=o.$implicit;d("value",D(l.id)),m(),b(l.name)}}function Ro(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Oo(r,o){if(r&1&&(i(0,"div",18),e(1,`
                  `),s(2,Ro,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("trading_method_id"))==null||l.errors==null?null:l.errors.required)}}function Do(r,o){r&1&&(i(0,"div"),e(1,"This field is required."),n())}function Vo(r,o){if(r&1&&(i(0,"div",18),e(1,`
                  `),s(2,Do,2,0,"div",0),e(3,`
                `),n()),r&2){let l,t=_();m(2),d("ngIf",(l=t.itemForm.get("dispatched_at").errors)==null?null:l.required)}}var _i=class r{constructor(o,l,t,p,a){this.mCoffeeOperationService=o;this.mToastrService=l;this.router=t;this.fb=p;this.route=a;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({trading_method_id:["",g.required],dispatched_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.dispatchingItem(o,this.id).subscribe({next:l=>{l&&(this.mToastrService.success(l.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mTradingMethods=o.data.coffee_trading_methods,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(pe),y(_e),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-dispatching"]],standalone:!1,decls:59,vars:14,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","trading_method_id",1,"col-form-label","required"],["formControlName","trading_method_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","dispatched_at",1,"col-form-label","required"],["formControlName","dispatched_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(l,t){if(l&1&&(s(0,ko,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),x("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Trading Method:"),n(),e(19,`
                `),i(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.trading_method_id,a)||(t.item.batch.trading_method_id=a),a}),e(21,`
                  `),i(22,"option",9),e(23,"--- Select method ---"),n(),e(24,`
                  `),s(25,Ho,2,3,"option",10),e(26,`
                `),n(),e(27,`
                `),s(28,Oo,4,1,"div",11),e(29,`
              `),n(),e(30,`
            `),n(),e(31,`
            `),i(32,"div",5),e(33,`
              `),i(34,"div",6),e(35,`
                `),i(36,"label",12),e(37,"Dispatched At:"),n(),e(38,`
                `),i(39,"input",13),h("ngModelChange",function(a){return f(t.item.batch.dispatched_at,a)||(t.item.batch.dispatched_at=a),a}),n(),e(40,`
                `),s(41,Vo,4,1,"div",11),e(42,`
              `),n(),e(43,`
            `),n(),e(44,`

          `),n(),e(45,`
          `),i(46,"div",14),e(47,`
            `),i(48,"button",15),e(49,"Cancel"),n(),e(50,`
            `),i(51,"button",16),e(52,"Submit"),n(),e(53,`
          `),n(),e(54,`
        `),n(),e(55,`

      `),n(),e(56,`
    `),n(),e(57,`
  `),n(),e(58,`
`),n()),l&2){let p,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.trading_method_id),d("ngClass",u(10,Di,((p=t.itemForm.get("trading_method_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("trading_method_id"))==null?null:p.dirty)||((p=t.itemForm.get("trading_method_id"))==null?null:p.touched)))),m(5),d("ngForOf",t.mTradingMethods),m(3),d("ngIf",((a=t.itemForm.get("trading_method_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("trading_method_id"))==null?null:a.dirty)||((a=t.itemForm.get("trading_method_id"))==null?null:a.touched))),m(11),c("ngModel",t.item.batch.dispatched_at),d("ngClass",u(12,Di,t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched))),m(2),d("ngIf",t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[U,z,A,V,R,W,q,L,k,X,fe,he,Y,ce,J,Q,$,Z],encapsulation:2})}};function jo(r,o){r&1&&S(0,"app-progress")}function Uo(r,o){if(r&1&&(i(0,"div",12),e(1),n()),r&2){let l=_();m(),b(l.item.traceability_mark)}}function zo(r,o){if(r&1&&(i(0,"div",12),e(1),n()),r&2){let l=_();m(),b(l.item.user==null?null:l.item.user.name)}}function Ko(r,o){if(r&1&&(i(0,"div",12),e(1),n()),r&2){let l=_();m(),j("",l.item.batch==null?null:l.item.batch.input_weight," kg")}}function Yo(r,o){if(r&1&&(i(0,"div",12),e(1),n()),r&2){let l=_();m(),b(l.item.stage==null?null:l.item.stage.name)}}function Jo(r,o){r&1&&(i(0,"div"),e(1,`
                    `),S(2,"app-processing"),e(3,`
                  `),n())}function Qo(r,o){r&1&&(i(0,"div"),e(1,`
                    `),S(2,"app-milling"),e(3,`
                  `),n())}function Xo(r,o){r&1&&(i(0,"div"),e(1,`
                    `),S(2,"app-warehousing"),e(3,`
                  `),n())}function Zo(r,o){r&1&&(i(0,"div"),e(1,`
                    `),S(2,"app-dispatching"),e(3,`
                  `),n())}var ui=class r{constructor(o,l,t){this.mCoffeeOperationService=o;this.mToastrService=l;this.route=t;this.mProgress=N(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(l){return new(l||r)(y(O),y(H),y(K))}}static{this.\u0275cmp=B({type:r,selectors:[["app-process"]],standalone:!1,decls:80,vars:10,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-3"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"text-muted"]],template:function(l,t){l&1&&(s(0,jo,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",3),e(12,`
            `),i(13,"div",4),e(14,`
              `),i(15,"div",5),e(16,`
                `),i(17,"label",6),e(18,"Traceability Mark:"),n(),e(19,`
                `),s(20,Uo,2,1,"div",7),e(21,`
              `),n(),e(22,`
            `),n(),e(23,`
            `),i(24,"div",4),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"label",6),e(29,"Grower:"),n(),e(30,`
                `),s(31,zo,2,1,"div",7),e(32,`
              `),n(),e(33,`
            `),n(),e(34,`
            `),i(35,"div",4),e(36,`
              `),i(37,"div",5),e(38,`
                `),i(39,"label",6),e(40,"Weight:"),n(),e(41,`
                `),s(42,Ko,2,1,"div",7),e(43,`
              `),n(),e(44,`
            `),n(),e(45,`
            `),i(46,"div",4),e(47,`
              `),i(48,"div",5),e(49,`
                `),i(50,"label",6),e(51,"Stage:"),n(),e(52,`
                `),s(53,Yo,2,1,"div",7),e(54,`
              `),n(),e(55,`
            `),n(),e(56,`
            `),i(57,"div",8),e(58,`
              `),i(59,"fieldset",9),e(60,`
                `),i(61,"legend",10)(62,"h6",11),e(63),n()(),e(64,`
                  `),s(65,Jo,4,0,"div",0),e(66,`
                  `),s(67,Qo,4,0,"div",0),e(68,`
                  `),s(69,Xo,4,0,"div",0),e(70,`
                  `),s(71,Zo,4,0,"div",0),e(72,`
              `),n(),e(73,`
            `),n(),e(74,`
          `),n(),e(75,`
        `),n(),e(76,`

      `),n(),e(77,`
    `),n(),e(78,`
  `),n(),e(79,`
`),n()),l&2&&(d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.user),m(11),d("ngIf",t.item.batch==null?null:t.item.batch.input_weight),m(11),d("ngIf",t.item.stage),m(10),j("",t.item.stage==null?null:t.item.stage.name," Details"),m(2),d("ngIf",t.item.stage_id==2),m(2),d("ngIf",t.item.stage_id==3),m(2),d("ngIf",t.item.stage_id==4),m(2),d("ngIf",t.item.stage_id==5))},dependencies:[A,R,W,q,L,k,di,si,pi,_i],encapsulation:2})}};var $o=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:ai,data:{title:"Coffee Operations"}},{path:"create",component:ri,data:{title:"Coffee Operations / Create"}},{path:"edit/:id",component:oi,data:{title:"Coffee Operations / Edit"}},{path:"show/:id",component:mi,data:{title:"Coffee Operations / Show"}},{path:"process/:id",component:ui,data:{title:"Coffee Operations / Process"}}],gi=class r{static{this.\u0275fac=function(l){return new(l||r)}}static{this.\u0275mod=ii({type:r})}static{this.\u0275inj=ti({imports:[li,fi.forChild($o),fi]})}};var Vi=class r{static{this.\u0275fac=function(l){return new(l||r)}}static{this.\u0275mod=ii({type:r})}static{this.\u0275inj=ti({imports:[li,gi,Wi,Mi,Ti,wi,Ii,Pi,Ai,ki,Fi]})}};export{Vi as CoffeeOperationModule};
