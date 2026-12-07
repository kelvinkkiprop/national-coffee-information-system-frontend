import{a as O}from"./chunk-K4TKFVYQ.js";import{a as ri}from"./chunk-D5MIKHAE.js";import{b as ie,c,d as le,e as re,f as Xn,g as Zn,h as oe,i as fe,j as me,k as ae,l as ve,m as xe,n as ye,o as he,p as ei}from"./chunk-G3NAMMG4.js";import{a as R}from"./chunk-7T2YPSZS.js";import{c as ge,e as B}from"./chunk-2KPZ36W4.js";import{$ as $n,Ca as Kn,Da as Yn,Ea as Jn,G as An,Ja as Qn,M as Vn,R as Gn,X as H,Y as P,_ as jn,c as te,d as X,e as A,f as Dn,g as Cn,ia as Wn,j as Sn,ka as k,la as L,na as Un,ta as zn,v as ne,x as ce,y as Z}from"./chunk-XQCJFHUT.js";import{Bc as On,Cb as a,Cc as _n,Db as i,Dc as cn,Eb as l,Fb as x,Gc as gn,Jb as dn,Kb as un,Na as kn,Ob as Zt,Sa as m,Sb as g,T as fn,Ub as s,aa as be,ab as y,ba as Fe,cc as en,fb as w,gb as vn,hc as e,ic as h,jc as Q,kc as pn,lb as d,lc as xn,ma as N,mc as yn,nc as hn,rc as q,sc as sn,tc as Ln,vc as Bn,wc as _,xc as Rn}from"./chunk-MJ23B7DY.js";import{e as li}from"./chunk-2WH2EVR6.js";var Ce=n=>({"is-invalid":n}),oi=(n,o)=>r=>{let t=be(o).$implicit;return Fe(r.id===t.id)};function mi(n,o){n&1&&x(0,"app-progress")}function ai(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function di(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function ui(n,o){if(n&1&&(i(0,"div",25),e(1,`
                  `),d(2,di,2,0,"div",0),e(3,`
                `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("user_id"))==null||r.errors==null?null:r.errors.required)}}function pi(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function si(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function _i(n,o){if(n&1&&(i(0,"div",25),e(1,`
                  `),d(2,si,2,0,"div",0),e(3,`
                `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("stage_id"))==null||r.errors==null?null:r.errors.required)}}function ci(n,o){if(n&1){let r=Zt();i(0,"div",29),e(1,`
                            `),i(2,"input",30),g("change",function(p){let u=be(r).$implicit,f=s(2);return Fe(f.onDeliveryChange(u,p))}),l(),e(3,`
                            `),i(4,"label",31),e(5),l(),e(6,`
                          `),l()}if(n&2){let r=o.$implicit,t=s(2);m(2),a("id","delivery_"+r.id)("checked",t.mSelectedDeliveries.includes(r.id)),m(2),a("for","delivery_"+r.id),m(),pn("",r.delivery_number," (",r.coffee_form==null?null:r.coffee_form.name,")")}}function gi(n,o){if(n&1&&(i(0,"div",5),e(1,`
                      `),i(2,"div",6),e(3,`
                        `),i(4,"label",26),e(5,"Coffee Deliveries:"),l(),e(6,`
                        `),i(7,"div",27),e(8,`
                          `),d(9,ci,7,5,"div",28),e(10,`
                        `),l(),e(11,`
                      `),l(),e(12,`
                    `),l()),n&2){let r=s();m(9),a("ngForOf",r.mDeliveries)}}function fi(n,o){if(n&1&&(i(0,"span",33),e(1),l()),n&2){let r=s().$implicit;m(),Q("(",r.coffee_form==null?null:r.coffee_form.name,")")}}function vi(n,o){if(n&1){let r=Zt();i(0,"div",29),e(1,`
                            `),i(2,"input",30),g("change",function(p){let u=be(r).$implicit,f=s(2);return Fe(f.onBatchChange(u,p))}),l(),e(3,`
                            `),i(4,"label",31),e(5),d(6,fi,2,1,"span",32),l(),e(7,`
                          `),l()}if(n&2){let r=o.$implicit,t=s(2);m(2),a("id","batch_"+r.id)("checked",t.mSelectedBatches.some(Ln(5,oi,o))),m(2),a("for","batch_"+r.id),m(),Q("",r.batch_number," "),m(),a("ngIf",r.coffee_form)}}function xi(n,o){if(n&1&&(i(0,"div",5),e(1,`
                      `),i(2,"div",6),e(3,`
                        `),i(4,"label",26),e(5,"Coffee Batches:"),l(),e(6,`
                        `),i(7,"div",27),e(8,`
                          `),d(9,vi,8,6,"div",28),e(10,`
                        `),l(),e(11,`
                      `),l(),e(12,`
                    `),l()),n&2){let r=s();m(9),a("ngForOf",r.mBatches)}}function yi(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function hi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ci(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,hi,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("factory_id"))==null||r.errors==null?null:r.errors.required)}}function Si(n,o){if(n&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",5),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",34),e(7,"Factory:"),l(),e(8,`
                        `),i(9,"select",35),e(10,`
                          `),i(11,"option",9),e(12,"--- Select factory ---"),l(),e(13,`
                          `),d(14,yi,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),d(17,Ci,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                  `),l()),n&2){let r,t,p=s();m(9),a("ngClass",_(3,Ce,((r=p.itemForm.get("factory_id"))==null?null:r.invalid)&&(((r=p.itemForm.get("factory_id"))==null?null:r.dirty)||((r=p.itemForm.get("factory_id"))==null?null:r.touched)))),m(5),a("ngForOf",p.mFactories),m(3),a("ngIf",((t=p.itemForm.get("factory_id"))==null?null:t.invalid)&&(((t=p.itemForm.get("factory_id"))==null?null:t.dirty)||((t=p.itemForm.get("factory_id"))==null?null:t.touched)))}}function bi(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function Fi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ei(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,Fi,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("miller_id"))==null||r.errors==null?null:r.errors.required)}}function Ti(n,o){if(n&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",5),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",36),e(7,"Miller:"),l(),e(8,`
                        `),i(9,"select",37),e(10,`
                          `),i(11,"option",9),e(12,"--- Select miller ---"),l(),e(13,`
                          `),d(14,bi,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),d(17,Ei,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                  `),l()),n&2){let r,t,p=s();m(9),a("ngClass",_(3,Ce,((r=p.itemForm.get("miller_id"))==null?null:r.invalid)&&(((r=p.itemForm.get("miller_id"))==null?null:r.dirty)||((r=p.itemForm.get("miller_id"))==null?null:r.touched)))),m(5),a("ngForOf",p.mCoffeeMillers),m(3),a("ngIf",((t=p.itemForm.get("miller_id"))==null?null:t.invalid)&&(((t=p.itemForm.get("miller_id"))==null?null:t.dirty)||((t=p.itemForm.get("miller_id"))==null?null:t.touched)))}}function Mi(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function Ii(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ni(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,Ii,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("warehouse_id"))==null||r.errors==null?null:r.errors.required)}}function wi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function qi(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,wi,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("booking_slip_number").errors)==null?null:r.required)}}function Ai(n,o){if(n&1&&(i(0,"option",24),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.application_number)}}function Hi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Pi(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,Hi,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("movement_permit_id"))==null||r.errors==null?null:r.errors.required)}}function ki(n,o){if(n&1&&(i(0,"div",4),e(1,`
                    `),i(2,"div",38),e(3,`
                      `),i(4,"div",6),e(5,`
                        `),i(6,"label",39),e(7,"Warehouse:"),l(),e(8,`
                        `),i(9,"select",40),e(10,`
                          `),i(11,"option",9),e(12,"--- Select warehouse ---"),l(),e(13,`
                          `),d(14,Mi,2,3,"option",10),e(15,`
                        `),l(),e(16,`
                        `),d(17,Ni,4,1,"div",11),e(18,`
                      `),l(),e(19,`
                    `),l(),e(20,`
                    `),i(21,"div",38),e(22,`
                      `),i(23,"div",6),e(24,`
                        `),i(25,"label",41),e(26,"Booking Slip Number:"),l(),e(27,`
                        `),x(28,"input",42),e(29,`
                        `),d(30,qi,4,1,"div",11),e(31,`
                      `),l(),e(32,`
                    `),l(),e(33,`
                    `),i(34,"div",5),e(35,`
                      `),i(36,"div",6),e(37,`
                        `),i(38,"label",43),e(39,"Movement Permit:"),l(),e(40,`
                        `),i(41,"select",44),e(42,`
                          `),i(43,"option",9),e(44,"--- Select permit ---"),l(),e(45,`
                          `),d(46,Ai,2,3,"option",10),e(47,`
                        `),l(),e(48,`
                        `),d(49,Pi,4,1,"div",11),e(50,`
                      `),l(),e(51,`
                    `),l(),e(52,`
                  `),l()),n&2){let r,t,p,u,f=s();m(9),a("ngClass",_(8,Ce,((r=f.itemForm.get("warehouse_id"))==null?null:r.invalid)&&(((r=f.itemForm.get("warehouse_id"))==null?null:r.dirty)||((r=f.itemForm.get("warehouse_id"))==null?null:r.touched)))),m(5),a("ngForOf",f.mWarehouses),m(3),a("ngIf",((t=f.itemForm.get("warehouse_id"))==null?null:t.invalid)&&(((t=f.itemForm.get("warehouse_id"))==null?null:t.dirty)||((t=f.itemForm.get("warehouse_id"))==null?null:t.touched))),m(11),a("ngClass",_(10,Ce,f.itemForm.get("booking_slip_number").invalid&&(f.itemForm.get("booking_slip_number").dirty||f.itemForm.get("booking_slip_number").touched))),m(2),a("ngIf",f.itemForm.get("booking_slip_number").invalid&&(f.itemForm.get("booking_slip_number").dirty||f.itemForm.get("booking_slip_number").touched)),m(11),a("ngClass",_(12,Ce,((p=f.itemForm.get("movement_permit_id"))==null?null:p.invalid)&&(((p=f.itemForm.get("movement_permit_id"))==null?null:p.dirty)||((p=f.itemForm.get("movement_permit_id"))==null?null:p.touched)))),m(5),a("ngForOf",f.mMovementPermits),m(3),a("ngIf",((u=f.itemForm.get("movement_permit_id"))==null?null:u.invalid)&&(((u=f.itemForm.get("movement_permit_id"))==null?null:u.dirty)||((u=f.itemForm.get("movement_permit_id"))==null?null:u.touched)))}}function Li(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Bi(n,o){if(n&1&&(i(0,"div",25),e(1,`
                          `),d(2,Li,2,0,"div",0),e(3,`
                        `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("input_weight").errors)==null?null:r.required)}}var bn=class n{constructor(o,r,t,p,u){this.mCoffeeOperationService=o;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=u;this.mProgress=N(!1);this.mSelectedDeliveries=[];this.mSelectedBatches=[];this.itemForm=this.fb.group({user_id:["",c.required],stage_id:["",c.required],deliveries:[[]],batches:[[]],moisture_content:["",c.nullValidator],input_weight:["",c.required],coffee_form_id:["",c.nullValidator],factory_id:["",c.nullValidator],miller_id:["",c.nullValidator],warehouse_id:["",c.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){this.mProgress.set(!0),o.deliveries=this.mSelectedDeliveries,o.batches=this.mSelectedBatches,this.mCoffeeOperationService.createItem(o).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mDealers=o.data.dealers,this.mOperationStages=o.data.operation_stages,this.mProcessingMethods=o.data.processing_methods,this.mCoffeeMillers=o.data.coffee_millers,this.mWarehouses=o.data.warehouses,this.mMovementPermits=o.data.movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onDealerStageChange(o,r){if(!o||!r)return;this.mSelectedDeliveries=[];let t={dealer_id:o,stage_id:r};this.mProgress.set(!0),this.mCoffeeOperationService.filterBatchesAndDeliveries(t).subscribe({next:p=>{p&&(this.mFactories=p.data.factories,this.mDeliveries=p.data.coffee_deliveries,this.mBatches=p.data.coffee_batches,this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}})}onDeliveryChange(o,r){if(r.target.checked){if(this.mSelectedDeliveries.some(f=>String(f.coffee_form_id)!==String(o.coffee_form_id))){this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedDeliveries[0].coffee_form?.name}`),r.target.checked=!1;return}this.mSelectedDeliveries.some(f=>f.id===o.id)||this.mSelectedDeliveries.push(o)}else this.mSelectedDeliveries=this.mSelectedDeliveries.filter(u=>u.id!==o.id);this.itemForm.patchValue({delivery_id:this.mSelectedDeliveries.map(u=>u.id),coffee_form_id:this.mSelectedDeliveries[0].coffee_form?.id});let p=this.mSelectedDeliveries.reduce((u,f)=>u+Number(f.weight||0),0);this.itemForm.patchValue({input_weight:p})}onBatchChange(o,r){r.target.checked?this.mSelectedBatches.some(u=>u.id===o.id)||this.mSelectedBatches.push(o):this.mSelectedBatches=this.mSelectedBatches.filter(u=>u.id!==o.id);let p=this.mSelectedBatches.reduce((u,f)=>u+Number(f.input_weight||0),0);this.itemForm.patchValue({input_weight:p,coffee_form_id:this.mSelectedBatches[0].coffee_form?.id??null})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ge),y(ce),y(he))}}static{this.\u0275cmp=w({type:n,selectors:[["app-create"]],standalone:!1,decls:111,vars:22,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","user_id",1,"col-form-label","required"],["formControlName","user_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","stage_id",1,"col-form-label","required"],["formControlName","stage_id","type","text",1,"form-control",3,"change","ngClass"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],["class","col-md-12",4,"ngIf"],["class","row",4,"ngIf"],["for","input_weight",1,"col-form-label","required"],["formControlName","input_weight","type","number","readonly","",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],["class","text-muted",4,"ngIf"],[1,"text-muted"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"ngClass"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngClass"],[1,"col-md-6"],["for","warehouse_id",1,"col-form-label","required"],["formControlName","warehouse_id","type","text",1,"form-control",3,"ngClass"],["for","booking_slip_number",1,"col-form-label","required"],["formControlName","booking_slip_number","type","text",1,"form-control",3,"ngClass"],["for","movement_permit_id",1,"col-form-label","required"],["formControlName","movement_permit_id","type","text",1,"form-control",3,"ngClass"]],template:function(r,t){if(r&1&&(d(0,mi,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),g("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Dealer:"),l(),e(19,`
                `),i(20,"select",8),g("change",function(){let u;return t.onDealerStageChange((u=t.itemForm.get("user_id"))==null?null:u.value,(u=t.itemForm.get("stage_id"))==null?null:u.value)}),e(21,`
                  `),i(22,"option",9),e(23,"--- Select dealer ---"),l(),e(24,`
                  `),d(25,ai,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),d(28,ui,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),i(32,"div",5),e(33,`
              `),i(34,"div",6),e(35,`
                `),i(36,"label",12),e(37,"Stage:"),l(),e(38,`
                `),i(39,"select",13),g("change",function(){let u;return t.onDealerStageChange((u=t.itemForm.get("user_id"))==null?null:u.value,(u=t.itemForm.get("stage_id"))==null?null:u.value)}),e(40,`
                  `),i(41,"option",9),e(42,"--- Select stage ---"),l(),e(43,`
                  `),d(44,pi,2,3,"option",10),e(45,`
                `),l(),e(46,`
                `),d(47,_i,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`
            `),i(51,"div",5),e(52,`
              `),i(53,"fieldset",14),e(54,`
                `),i(55,"legend",15)(56,"h6",16),e(57,"Operation Details"),l()(),e(58,`
                  `),e(59,`
                  `),i(60,"div",4),e(61,`
                    `),e(62,`
                    `),d(63,gi,13,1,"div",17),e(64,`
                    `),e(65,`
                    `),d(66,xi,13,1,"div",17),e(67,`
                  `),l(),e(68,`
                  `),e(69,`
                  `),d(70,Si,21,5,"div",18),e(71,`
                  `),e(72,`
                  `),d(73,Ti,21,5,"div",18),e(74,`

                  `),e(75,`
                  `),d(76,ki,53,14,"div",18),e(77,`
                  `),e(78,`
                  `),i(79,"div",4),e(80,`
                    `),i(81,"div",5),e(82,`
                      `),i(83,"div",6),e(84,`
                        `),i(85,"label",19),e(86,"Total Weight (Kg):"),l(),e(87,`
                        `),x(88,"input",20),e(89,`
                        `),d(90,Bi,4,1,"div",11),e(91,`
                      `),l(),e(92,`
                    `),l(),e(93,`
                  `),l(),e(94,`
              `),l(),e(95,`
            `),l(),e(96,`
          `),l(),e(97,`

          `),i(98,"div",21),e(99,`
            `),i(100,"button",22),e(101,"Cancel"),l(),e(102,`
            `),i(103,"button",23),e(104,"Submit"),l(),e(105,`
          `),l(),e(106,`

        `),l(),e(107,`

      `),l(),e(108,`
    `),l(),e(109,`
  `),l(),e(110,`
`),l()),r&2){let p,u,f,C,b,I,F,E,S;a("ngIf",t.mProgress()),m(9),a("formGroup",t.itemForm),m(11),a("ngClass",_(16,Ce,((p=t.itemForm.get("user_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("user_id"))==null?null:p.dirty)||((p=t.itemForm.get("user_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mDealers),m(3),a("ngIf",((u=t.itemForm.get("user_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("user_id"))==null?null:u.dirty)||((u=t.itemForm.get("user_id"))==null?null:u.touched))),m(11),a("ngClass",_(18,Ce,((f=t.itemForm.get("stage_id"))==null?null:f.invalid)&&(((f=t.itemForm.get("stage_id"))==null?null:f.dirty)||((f=t.itemForm.get("stage_id"))==null?null:f.touched)))),m(5),a("ngForOf",t.mOperationStages),m(3),a("ngIf",((C=t.itemForm.get("stage_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("stage_id"))==null?null:C.dirty)||((C=t.itemForm.get("stage_id"))==null?null:C.touched))),m(16),a("ngIf",((b=t.itemForm.get("stage_id"))==null?null:b.value)==1),m(3),a("ngIf",((I=t.itemForm.get("stage_id"))==null?null:I.value)!=1),m(4),a("ngIf",((F=t.itemForm.get("stage_id"))==null?null:F.value)==2),m(3),a("ngIf",((E=t.itemForm.get("stage_id"))==null?null:E.value)==4),m(3),a("ngIf",((S=t.itemForm.get("stage_id"))==null?null:S.value)==6),m(12),a("ngClass",_(20,Ce,t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched))),m(2),a("ngIf",t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched)),m(13),a("disabled",t.itemForm.invalid)}},dependencies:[te,X,A,Z,R,H,P,k,L,oe,xe,ye,ie,fe,ve,le,re,ae,me],encapsulation:2})}};var Pn=n=>({"is-invalid":n});function Ri(n,o){n&1&&x(0,"app-progress")}function Oi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Di(n,o){if(n&1&&(i(0,"div",19),e(1,`
                  `),d(2,Oi,2,0,"div",0),e(3,`
                `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("id").errors)==null?null:r.required)}}function Vi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Gi(n,o){if(n&1&&(i(0,"div",19),e(1,`
                  `),d(2,Vi,2,0,"div",0),e(3,`
                `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("name").errors)==null?null:r.required)}}function ji(n,o){if(n&1&&(i(0,"option",20),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function $i(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Wi(n,o){if(n&1&&(i(0,"div",19),e(1,`
                  `),d(2,$i,2,0,"div",0),e(3,`
                `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("type_id"))==null||r.errors==null?null:r.errors.required)}}var En=class n{constructor(o,r,t,p,u,f){this.mCoffeeOperationService=o;this.mToastrService=r;this.mAppContextService=t;this.router=p;this.fb=u;this.route=f;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({id:["",c.required],name:["",c.required],type_id:["",c.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let r={id:this.item.id,name:o.name,type_id:o.type_id};this.mProgress.set(!0),this.mCoffeeOperationService.updateItem(r).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mRoleTypes=o.data.role_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ge),y(ce),y(he),y(ne))}}static{this.\u0275cmp=w({type:n,selectors:[["app-edit"]],standalone:!1,decls:72,vars:19,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","id",1,"col-form-label","required"],["formControlName","id","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(r,t){if(r&1&&(d(0,Ri,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),g("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),i(11,"div",4),e(12,`
            `),i(13,"div",5),e(14,`
              `),i(15,"div",6),e(16,`
                `),i(17,"label",7),e(18,"Id:"),l(),e(19,`
                `),i(20,"input",8),hn("ngModelChange",function(u){return yn(t.item.id,u)||(t.item.id=u),u}),l(),e(21,`
                `),d(22,Di,4,1,"div",9),e(23,`
              `),l(),e(24,`
            `),l(),e(25,`
            `),i(26,"div",5),e(27,`
              `),i(28,"div",6),e(29,`
                `),i(30,"label",10),e(31,"Name:"),l(),e(32,`
                `),i(33,"input",11),hn("ngModelChange",function(u){return yn(t.item.name,u)||(t.item.name=u),u}),l(),e(34,`
                `),d(35,Gi,4,1,"div",9),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
            `),i(39,"div",5),e(40,`
              `),i(41,"div",6),e(42,`
                `),i(43,"label",12),e(44,"Type:"),l(),e(45,`
                `),i(46,"select",13),hn("ngModelChange",function(u){return yn(t.item.type_id,u)||(t.item.type_id=u),u}),e(47,`
                  `),i(48,"option",14),e(49,"--- Select type ---"),l(),e(50,`
                  `),d(51,ji,2,3,"option",15),e(52,`
                `),l(),e(53,`
                `),d(54,Wi,4,1,"div",9),e(55,`
              `),l(),e(56,`
            `),l(),e(57,`
          `),l(),e(58,`

          `),i(59,"div",16),e(60,`
            `),i(61,"button",17),e(62,"Cancel"),l(),e(63,`
            `),i(64,"button",18),e(65,"Submit"),l(),e(66,`
          `),l(),e(67,`

        `),l(),e(68,`

      `),l(),e(69,`
    `),l(),e(70,`
  `),l(),e(71,`
`),l()),r&2){let p,u;a("ngIf",t.mProgress()),m(9),a("formGroup",t.itemForm),m(11),xn("ngModel",t.item.id),a("ngClass",_(13,Pn,t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched))),m(2),a("ngIf",t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched)),m(11),xn("ngModel",t.item.name),a("ngClass",_(15,Pn,t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched))),m(2),a("ngIf",t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched)),m(11),xn("ngModel",t.item.type_id),a("ngClass",_(17,Pn,((p=t.itemForm.get("type_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("type_id"))==null?null:p.dirty)||((p=t.itemForm.get("type_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mRoleTypes),m(3),a("ngIf",((u=t.itemForm.get("type_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("type_id"))==null?null:u.dirty)||((u=t.itemForm.get("type_id"))==null?null:u.touched))),m(10),a("disabled",t.itemForm.invalid)}},dependencies:[te,X,A,Z,R,H,P,k,L,oe,xe,ye,ie,fe,ve,le,re,ae,me],encapsulation:2})}};var ti=li(ri());var Ui=n=>({"is-invalid":n}),zi=(n,o,r,t,p,u,f,C)=>({"bg-primary":n,"bg-secondary":o,"bg-success":r,"bg-danger":t,"bg-warning":p,"bg-info":u,"bg-light":f,"bg-dark":C}),Ki=()=>[1],Yi=(n,o)=>({active:n,disabled:o});function Ji(n,o){n&1&&x(0,"app-progress")}function Qi(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Xi(n,o){if(n&1&&(i(0,"div",16),e(1,`
                  `),d(2,Qi,2,0,"div",1),e(3,`
                `),l()),n&2){let r=s();m(2),a("ngIf",r.search_term.errors==null?null:r.search_term.errors.required)}}function Zi(n,o){if(n&1){let r=Zt();i(0,"button",30),g("click",function(){be(r);let p=s().$implicit,u=s(2);return Fe(u.onDelete(p))}),x(1,"i",31),l()}}function el(n,o){if(n&1&&(i(0,"tr"),e(1,`
                `),i(2,"td"),e(3),l(),e(4,`
                `),i(5,"td")(6,"a",22),e(7),l()(),e(8,`
                `),i(9,"td"),e(10),l(),e(11,`
                `),i(12,"td"),e(13),l(),e(14,`
                `),i(15,"td"),e(16),l(),e(17,`
                `),i(18,"td")(19,"span",23),e(20),l()(),e(21,`
                `),i(22,"td"),e(23),_n(24,"date"),l(),e(25,`
                `),i(26,"td"),e(27,`
                  `),i(28,"div",24),e(29,`
                    `),i(30,"button",25),x(31,"i",26),l(),e(32,`
                    `),i(33,"button",27),e(34," "),x(35,"i",28),l(),e(36,`
                    `),d(37,Zi,2,0,"button",29),e(38,`
                  `),l(),e(39,`
                `),l(),e(40,`
              `),l()),n&2){let r=o.$implicit,t=o.index,p=s(2);m(3),Q("",p.mPageFrom+t,"."),m(3),a("routerLink",sn("/coffee-operations/show/",r.id)),m(),h(r.traceability_mark),m(3),h(r.user==null?null:r.user.name),m(3),h(r.transaction_number),m(3),h(r.coffee_form==null?null:r.coffee_form.name),m(3),a("routerLink",sn("/coffee-operations/process/",r.id))("ngClass",On(19,zi,r.stage_id==1,r.stage_id==2,r.stage_id==3,r.stage_id==4,r.stage_id==5,r.stage_id==6,r.stage_id==7,r.stage_id==8)),m(),h(r.stage==null?null:r.stage.alias),m(3),h(cn(24,17,r.created_at)),m(7),a("routerLink",sn("/coffee-operations/show/",r.id)),m(3),a("routerLink",sn("/coffee-operations/edit/",r.id)),m(4),a("ngIf",p.mAppContextService.hasRoles(Bn(28,Ki)))}}function tl(n,o){if(n&1&&(i(0,"div",17),e(1,`
          `),i(2,"table",18),e(3,`
            `),i(4,"thead",19),e(5,`
              `),i(6,"tr"),e(7,`
                `),i(8,"th",20),e(9,"#"),l(),e(10,`
                `),i(11,"th",20),e(12,"Traceability Mark"),l(),e(13,`
                `),i(14,"th",20),e(15,"Dealer"),l(),e(16,`
                `),i(17,"th",20),e(18,"Batch No."),l(),e(19,`
                `),i(20,"th",20),e(21,"Form"),l(),e(22,`
                `),i(23,"th",20),e(24,"Stage"),l(),e(25,`
                `),i(26,"th",20),e(27,"Created"),l(),e(28,`
                `),i(29,"th",20),e(30,"Action"),l(),e(31,`
              `),l(),e(32,`
            `),l(),e(33,`
            `),i(34,"tbody"),e(35,`
              `),d(36,el,41,29,"tr",21),e(37,`
            `),l(),e(38,`
          `),l(),e(39,`
        `),l()),n&2){let r=s();m(36),a("ngForOf",r.mTransactions)}}function nl(n,o){if(n&1){let r=Zt();i(0,"li",34),e(1,`
              `),i(2,"a",35),g("click",function(){let p=be(r).$implicit,u=s(2);return Fe(u.onChangePage(p.url))}),l(),e(3,`
            `),l()}if(n&2){let r=o.$implicit;a("ngClass",Rn(2,Yi,r.active,!r.url)),m(2),a("innerHTML",r.label,kn)}}function il(n,o){if(n&1&&(i(0,"div"),e(1,`
          `),i(2,"ul",32),e(3,`
            `),d(4,nl,4,5,"li",33),e(5,`
          `),l(),e(6,`
        `),l()),n&2){let r=s();m(4),a("ngForOf",r.links)}}function ll(n,o){n&1&&(e(0,`
          `),i(1,"p",36),e(2,"No items"),l(),e(3,`
        `))}var Tn=class n{constructor(o,r,t){this.mCoffeeOperationService=o;this.mToastrService=r;this.mAppContextService=t;this.mTransactions={};this.links=[];this.mProgress=N(!1)}ngOnInit(){this.index(),this.search_term=new Zn("",c.required),this.itemForm=new Xn({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeeOperationService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mTransactions=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mCoffeeOperationService.paginateItems(o).subscribe({next:r=>{r&&(this.mPageFrom=r.from,this.mTransactions=r.data,this.links=r.links,this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onDelete(o){ti.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.traceability_mark+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeeOperationService.deleteItem(o).subscribe({next:p=>{p&&(this.mTransactions=this.mTransactions.filter(u=>u.id!==o.id),this.mToastrService.warning(p.message),this.mProgress.set(!1))},error:p=>{p.error.message&&this.mToastrService.warning(p.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:r=>{r&&(this.mTransactions=r.salutations,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mCoffeeOperationService.searchItems(o).subscribe({next:r=>{r&&(this.mTransactions=r.data,this.mToastrService.success(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ge))}}static{this.\u0275cmp=w({type:n,selectors:[["app-index"]],standalone:!1,decls:54,vars:10,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-operations/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm",3,"disabled"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(r,t){if(r&1&&(d(0,Ji,1,0,"app-progress",1),i(1,"c-row"),e(2,`
  `),i(3,"c-col",2),e(4,`
    `),i(5,"c-card",3),e(6,`
      `),i(7,"c-card-header"),e(8,`
        `),i(9,"div",4),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"a",6),e(14,`
              `),x(15,"i",7),e(16,` Add
            `),l(),e(17,`
          `),l(),e(18,`
          `),i(19,"div"),e(20,`
            `),i(21,"form",8),g("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),i(23,"div",9),e(24,`
                `),x(25,"input",10),e(26,`
                `),i(27,"div",11),e(28,`
                  `),i(29,"button",12),e(30,`
                    `),x(31,"i",13),e(32,`
                  `),l(),e(33,`
                `),l(),e(34,`
                `),d(35,Xi,4,1,"div",14),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
          `),l(),e(39,`
        `),l(),e(40,`
      `),l(),e(41,`
      `),i(42,"c-card-body"),e(43,`

        `),d(44,tl,40,1,"div",15),e(45,`

        `),d(46,il,7,1,"div",1),e(47,`

        `),d(48,ll,4,0,"ng-template",null,0,gn),e(50,`

      `),l(),e(51,`
    `),l(),e(52,`
  `),l(),e(53,`
`),l()),r&2){let p=en(49);a("ngIf",t.mProgress()),m(21),a("formGroup",t.itemForm),m(4),a("ngClass",_(8,Ui,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(4),a("disabled",t.itemForm.invalid),m(6),a("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),a("ngIf",t.mTransactions.length>0)("ngIfElse",p),m(2),a("ngIf",t.links)}},dependencies:[te,X,A,Z,R,H,P,jn,k,L,Yn,Kn,oe,ie,le,re,ae,me,Cn],encapsulation:2})}};var ni=n=>({$implicit:n});function rl(n,o){n&1&&x(0,"app-progress")}function ol(n,o){if(n&1&&(i(0,"div",17),e(1),l()),n&2){let r=s();m(),h(r.item.traceability_mark)}}function ml(n,o){if(n&1&&(i(0,"div",17),e(1),l()),n&2){let r=s();m(),h(r.item.user==null?null:r.item.user.name)}}function al(n,o){if(n&1&&(i(0,"div",17),e(1),l()),n&2){let r=s();m(),h(r.item.stage==null?null:r.item.stage.name)}}function dl(n,o){if(n&1&&(i(0,"div",17),e(1),l()),n&2){let r=s();m(),Q("",r.item.input_weight," kg")}}function ul(n,o){n&1&&(dn(0),e(1,`
                  `),un())}function pl(n,o){if(n&1&&(dn(0),e(1,`
                  `),d(2,ul,2,0,"ng-container",18),e(3,`
                `),un()),n&2){let r=o.ngIf;s();let t=en(73);m(2),a("ngTemplateOutlet",t)("ngTemplateOutletContext",_(2,ni,r))}}function sl(n,o){if(n&1&&(i(0,"small"),e(1),l()),n&2){let r=s().$implicit;m(),Q("Grade: ",r.grade)}}function _l(n,o){if(n&1&&(i(0,"small"),e(1),l()),n&2){let r=s().$implicit;m(),pn("",r.coffee_form==null?null:r.coffee_form.name,"  | Weight: ",r.input_weight," kg")}}function cl(n,o){if(n&1&&(i(0,"small"),e(1),l()),n&2){let r=s().$implicit;m(),Q("| Moisture: ",r.moisture_content,"%")}}function gl(n,o){if(n&1&&(i(0,"small"),e(1),l()),n&2){let r=s().$implicit;m(),pn("Plot: ",r.plot.size," ha(",r.weight," kg)")}}function fl(n,o){if(n&1&&(i(0,"td"),e(1,`
                                    `),i(2,"div",21),e(3),l(),e(4,`
                                    `),i(5,"div",17),e(6,`
                                      `),d(7,gl,2,2,"small",2),e(8,`
                                    `),l(),e(9,`
                                  `),l()),n&2){let r=o.$implicit;m(3),Q(" ",r.delivery_number),m(4),a("ngIf",r.plot)}}function vl(n,o){if(n&1&&(i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3,`
                            `),i(4,"table",22),e(5,`
                              `),i(6,"tbody"),e(7,`
                                `),i(8,"tr"),e(9,`
                                  `),d(10,fl,10,2,"td",23),e(11,`
                                `),l(),e(12,`
                              `),l(),e(13,`
                            `),l(),e(14,`
                          `),l(),e(15,`
                        `),l()),n&2){let r=s().$implicit;m(10),a("ngForOf",r.deliveries)}}function xl(n,o){n&1&&(dn(0),e(1,`
                              `),un())}function yl(n,o){if(n&1&&(dn(0),e(1,`
                              `),d(2,xl,2,0,"ng-container",18),e(3,`
                            `),un()),n&2){let r=o.$implicit;s(3);let t=en(73);m(2),a("ngTemplateOutlet",t)("ngTemplateOutletContext",_(2,ni,r))}}function hl(n,o){if(n&1&&(i(0,"tr"),e(1,`
                          `),i(2,"td"),e(3,`
                            `),d(4,yl,4,4,"ng-container",23),e(5,`
                          `),l(),e(6,`
                        `),l()),n&2){let r=s().$implicit;m(4),a("ngForOf",r.parent_batches)}}function Cl(n,o){if(n&1&&(e(0,`
                  `),i(1,"div",19),e(2,`
                    `),i(3,"table",20),e(4,`
                      `),i(5,"tbody"),e(6,`
                        `),e(7,`
                        `),i(8,"tr"),e(9,`
                          `),i(10,"td"),e(11,`
                            `),i(12,"div",21),e(13),l(),e(14,`
                            `),i(15,"div",17),e(16,`
                              `),d(17,sl,2,1,"small",2),e(18,`
                              `),d(19,_l,2,2,"small",2),e(20,`
                              `),d(21,cl,2,1,"small",2),e(22,`
                            `),l(),e(23,`
                          `),l(),e(24,`
                        `),l(),e(25,`
                        `),e(26,`
                        `),d(27,vl,16,1,"tr",2),e(28,`
                        `),e(29,`
                        `),d(30,hl,7,1,"tr",2),e(31,`
                      `),l(),e(32,`
                    `),l(),e(33,`
                  `),l(),e(34,`
                `)),n&2){let r=o.$implicit;m(13),Q(`
                              `,r.batch_number,`
                            `),m(4),a("ngIf",r.grade),m(2),a("ngIf",r.input_weight),m(2),a("ngIf",r.moisture_content),m(6),a("ngIf",r.deliveries==null?null:r.deliveries.length),m(3),a("ngIf",r.parent_batches==null?null:r.parent_batches.length)}}function Sl(n,o){n&1&&(e(0,`
                  `),i(1,"p",24),e(2,"No items"),l(),e(3,`
                `))}function bl(n,o){if(n&1&&(i(0,"div",17),e(1),_n(2,"date"),l()),n&2){let r=s();m(),h(cn(2,1,r.item.created_at))}}function Fl(n,o){if(n&1&&(i(0,"div",17),e(1),_n(2,"date"),l()),n&2){let r=s();m(),h(cn(2,1,r.item.updated_at))}}var Mn=class n{constructor(o,r,t,p){this.mCoffeeOperationService=o;this.mToastrService=r;this.mAppContextService=t;this.route=p;this.mProgress=N(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ge),y(ne))}}static{this.\u0275cmp=w({type:n,selectors:[["app-show"]],standalone:!1,decls:114,vars:10,consts:[["batchNode",""],["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[4,"ngIf","ngIfElse"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],[1,"text-muted"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"table-responsive","mb-3"],[1,"table","table-bordered","table-striped","text-center"],[1,"text-success","fw-bold"],[1,"table","table-bordered","text-center","mb-0"],[4,"ngFor","ngForOf"],[1,"p-5","text-center","text-muted"]],template:function(r,t){if(r&1&&(d(0,rl,1,0,"app-progress",2),i(1,"c-row"),e(2,`
  `),i(3,"c-col",3),e(4,`
    `),i(5,"c-card",4),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",5),e(12,`
            `),i(13,"div",6),e(14,`
              `),i(15,"div",7),e(16,`
                `),i(17,"label",8),e(18,"Traceability Mark:"),l(),e(19,`
                `),d(20,ol,2,1,"div",9),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),i(24,"div",6),e(25,`
              `),i(26,"div",7),e(27,`
                `),i(28,"label",8),e(29,"Entity:"),l(),e(30,`
                `),d(31,ml,2,1,"div",9),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),i(35,"div",6),e(36,`
              `),i(37,"div",7),e(38,`
                `),i(39,"label",8),e(40,"Stage:"),l(),e(41,`
                `),d(42,al,2,1,"div",9),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),i(46,"div",6),e(47,`
              `),i(48,"div",7),e(49,`
                `),i(50,"label",8),e(51,"Weight:"),l(),e(52,`
                `),d(53,dl,2,1,"div",9),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),e(57,`
            `),i(58,"div",10),e(59,`
              `),i(60,"fieldset",11),e(61,`
                `),i(62,"legend",12),e(63,`
                  `),i(64,"h6",13),e(65),l(),e(66,`
                `),l(),e(67,`
                `),e(68,`
                `),d(69,pl,4,4,"ng-container",14),e(70,`
                `),e(71,`
                `),d(72,Cl,35,6,"ng-template",null,0,gn),e(74,`
                `),e(75,`
                `),d(76,Sl,4,0,"ng-template",null,1,gn),e(78,`
              `),l(),e(79,`
            `),l(),e(80,`
            `),i(81,"div",6),e(82,`
              `),i(83,"div",7),e(84,`
                `),i(85,"label",8),e(86,"Created At:"),l(),e(87,`
                `),d(88,bl,3,3,"div",9),e(89,`
              `),l(),e(90,`
            `),l(),e(91,`
            `),i(92,"div",6),e(93,`
              `),i(94,"div",7),e(95,`
                `),i(96,"label",8),e(97,"Updated At:"),l(),e(98,`
                `),d(99,Fl,3,3,"div",9),e(100,`
              `),l(),e(101,`
            `),l(),e(102,`
          `),l(),e(103,`
          `),i(104,"div",15),e(105,`
            `),i(106,"button",16),e(107,"Cancel"),l(),e(108,`
          `),l(),e(109,`
        `),l(),e(110,`

      `),l(),e(111,`
    `),l(),e(112,`
  `),l(),e(113,`
`),l()),r&2){let p=en(77);a("ngIf",t.mProgress()),m(20),a("ngIf",t.item.traceability_mark),m(11),a("ngIf",t.item.user),m(11),a("ngIf",t.item.stage),m(11),a("ngIf",t.item.input_weight),m(12),h(t.item.stage==null?null:t.item.stage.name),m(4),a("ngIf",t.item.batch)("ngIfElse",p),m(19),a("ngIf",t.item.created_at),m(11),a("ngIf",t.item.updated_at)}},dependencies:[X,A,Dn,Z,R,H,P,k,L,Cn],encapsulation:2})}};var v=n=>({"is-invalid":n});function El(n,o){n&1&&x(0,"app-progress")}function Tl(n,o){if(n&1&&(i(0,"option",75),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function Ml(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Il(n,o){if(n&1&&(i(0,"div",76),e(1,`
                    `),d(2,Ml,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("milling_type_id"))==null||r.errors==null?null:r.errors.required)}}function Nl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function wl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                    `),d(2,Nl,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("outturn_number").errors)==null?null:r.required)}}function ql(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Al(n,o){if(n&1&&(i(0,"div",76),e(1,`
                    `),d(2,ql,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s(2);m(2),a("ngIf",(r=t.itemForm.get("bulk_outturn_number").errors)==null?null:r.required)}}function Hl(n,o){if(n&1&&(i(0,"div",8),e(1,`
                `),i(2,"div",9),e(3,`
                  `),i(4,"label",77),e(5,"Bulk Outurn Number:"),l(),e(6,`
                  `),x(7,"input",78),e(8,`
                  `),d(9,Al,4,1,"div",14),e(10,`
                `),l(),e(11,`
              `),l()),n&2){let r=s();m(7),a("ngClass",_(2,v,r.itemForm.get("bulk_outturn_number").invalid&&(r.itemForm.get("bulk_outturn_number").dirty||r.itemForm.get("bulk_outturn_number").touched))),m(2),a("ngIf",r.itemForm.get("bulk_outturn_number").invalid&&(r.itemForm.get("bulk_outturn_number").dirty||r.itemForm.get("bulk_outturn_number").touched))}}function Pl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function kl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Pl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_weight"))==null||r.errors==null?null:r.errors.required)}}function Ll(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Bl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Ll,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_weight"))==null||r.errors==null?null:r.errors.required)}}function Rl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ol(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Rl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_weight"))==null||r.errors==null?null:r.errors.required)}}function Dl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Vl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Dl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_weight"))==null||r.errors==null?null:r.errors.required)}}function Gl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function jl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Gl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_weight"))==null||r.errors==null?null:r.errors.required)}}function $l(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Wl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,$l,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_weight"))==null||r.errors==null?null:r.errors.required)}}function Ul(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function zl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Ul,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_weight"))==null||r.errors==null?null:r.errors.required)}}function Kl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Yl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Kl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_weight"))==null||r.errors==null?null:r.errors.required)}}function Jl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ql(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Jl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("total_milled_weight"))==null||r.errors==null?null:r.errors.required)}}function Xl(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Zl(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Xl,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_bags"))==null||r.errors==null?null:r.errors.required)}}function er(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function tr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,er,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_bags"))==null||r.errors==null?null:r.errors.required)}}function nr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function ir(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,nr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_bags"))==null||r.errors==null?null:r.errors.required)}}function lr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function rr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,lr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_bags"))==null||r.errors==null?null:r.errors.required)}}function or(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function mr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,or,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_bags"))==null||r.errors==null?null:r.errors.required)}}function ar(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function dr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,ar,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_bags"))==null||r.errors==null?null:r.errors.required)}}function ur(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function pr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,ur,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_bags"))==null||r.errors==null?null:r.errors.required)}}function sr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function _r(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,sr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_bags"))==null||r.errors==null?null:r.errors.required)}}function cr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function gr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,cr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("total_milled_bags"))==null||r.errors==null?null:r.errors.required)}}function fr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function vr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,fr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_pockets"))==null||r.errors==null?null:r.errors.required)}}function xr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function yr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,xr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_pockets"))==null||r.errors==null?null:r.errors.required)}}function hr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Cr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,hr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_pockets"))==null||r.errors==null?null:r.errors.required)}}function Sr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function br(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Sr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_pockets"))==null||r.errors==null?null:r.errors.required)}}function Fr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Er(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Fr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_pockets"))==null||r.errors==null?null:r.errors.required)}}function Tr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Mr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Tr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_pockets"))==null||r.errors==null?null:r.errors.required)}}function Ir(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Nr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Ir,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_pockets"))==null||r.errors==null?null:r.errors.required)}}function wr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function qr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,wr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_pockets"))==null||r.errors==null?null:r.errors.required)}}function Ar(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Hr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Ar,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("total_milled_pockets"))==null||r.errors==null?null:r.errors.required)}}function Pr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function kr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Pr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_total"))==null||r.errors==null?null:r.errors.required)}}function Lr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Br(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Lr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_total"))==null||r.errors==null?null:r.errors.required)}}function Rr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Or(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Rr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_total"))==null||r.errors==null?null:r.errors.required)}}function Dr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Vr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Dr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_total"))==null||r.errors==null?null:r.errors.required)}}function Gr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function jr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Gr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_total"))==null||r.errors==null?null:r.errors.required)}}function $r(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Wr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,$r,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_total"))==null||r.errors==null?null:r.errors.required)}}function Ur(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function zr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Ur,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_total"))==null||r.errors==null?null:r.errors.required)}}function Kr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Yr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Kr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_total"))==null||r.errors==null?null:r.errors.required)}}function Jr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Qr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Jr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("grade_total_milled"))==null||r.errors==null?null:r.errors.required)}}function Xr(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Zr(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Xr,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function eo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function to(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,eo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function no(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function io(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,no,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function lo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function ro(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,lo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function oo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function mo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,oo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function ao(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function uo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,ao,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function po(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function so(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,po,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function _o(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function co(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,_o,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_percentage_of_total"))==null||r.errors==null?null:r.errors.required)}}function go(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function fo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,go,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("grade_percentage_of_total_milled"))==null||r.errors==null?null:r.errors.required)}}function vo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function xo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,vo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AA_class"))==null||r.errors==null?null:r.errors.required)}}function yo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function ho(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,yo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("AB_class"))==null||r.errors==null?null:r.errors.required)}}function Co(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function So(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Co,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_class"))==null||r.errors==null?null:r.errors.required)}}function bo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Fo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,bo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("MH_class"))==null||r.errors==null?null:r.errors.required)}}function Eo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function To(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Eo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("ML_class"))==null||r.errors==null?null:r.errors.required)}}function Mo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Io(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,Mo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NH_class"))==null||r.errors==null?null:r.errors.required)}}function No(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function wo(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,No,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("NL_class"))==null||r.errors==null?null:r.errors.required)}}function qo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ao(n,o){if(n&1&&(i(0,"div",76),e(1,`
                              `),d(2,qo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("RH_class"))==null||r.errors==null?null:r.errors.required)}}function Ho(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Po(n,o){if(n&1&&(i(0,"div",76),e(1,`
                    `),d(2,Ho,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("milled_at").errors)==null?null:r.required)}}var In=class n{constructor(o,r,t,p,u){this.mCoffeeOperationService=o;this.mToastrService=r;this.router=t;this.fb=p;this.route=u;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({milling_type_id:["",c.required],outturn_number:["",c.required],bulk_outturn_number:["",c.nullValidator],AA_weight:["",c.required],AB_weight:["",c.required],MH_weight:["",c.required],ML_weight:["",c.required],NH_weight:["",c.required],NL_weight:["",c.required],RH_weight:["",c.required],total_milled_weight:["",c.required],AA_bags:["",c.required],AB_bags:["",c.required],MH_bags:["",c.required],ML_bags:["",c.required],NH_bags:["",c.required],NL_bags:["",c.required],RH_bags:["",c.required],total_milled_bags:["",c.required],AA_pockets:["",c.required],AB_pockets:["",c.required],MH_pockets:["",c.required],ML_pockets:["",c.required],NH_pockets:["",c.required],NL_pockets:["",c.required],RH_pockets:["",c.required],total_milled_pockets:["",c.required],AA_total:["",c.required],AB_total:["",c.required],MH_total:["",c.required],ML_total:["",c.required],NH_total:["",c.required],NL_total:["",c.required],RH_total:["",c.required],grade_total_milled:["",c.required],AA_percentage_of_total:["",c.required],AB_percentage_of_total:["",c.required],MH_percentage_of_total:["",c.required],ML_percentage_of_total:["",c.required],NH_percentage_of_total:["",c.required],NL_percentage_of_total:["",c.required],RH_percentage_of_total:["",c.required],grade_percentage_of_total_milled:["",c.required],AA_class:["",c.required],AB_class:["",c.required],MH_class:["",c.required],ML_class:["",c.required],NH_class:["",c.required],NL_class:["",c.required],RH_class:["",c.required],milled_at:["",c.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.millingItem(o,this.id).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mMillingTypes=o.data.milling_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onMillingTypeChange(o){let r=o.value;this.mProgress.set(!0),this.mCoffeeOperationService.filterProcessingMethodTypes(r).subscribe({next:t=>{t&&this.mProgress.set(!1)},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onGradeChange(o){let r=["AA_weight","AB_weight","MH_weight","ML_weight","NH_weight","NL_weight","RH_weight"],t=this.itemForm.getRawValue(),p=r.reduce((u,f)=>u+(Number(t[f])||0),0);this.itemForm.patchValue({total_milled_weight:p})}onBagChange(o){let r=["AA_bags","AB_bags","MH_bags","ML_bags","NH_bags","NL_bags","RH_bags"],t=this.itemForm.getRawValue(),p=r.reduce((u,f)=>u+(Number(t[f])||0),0);this.itemForm.patchValue({total_milled_bags:p})}onPocketChange(o){let r=["AA_pockets","AB_pockets","MH_pockets","ML_pockets","NH_pockets","NL_pockets","RH_pockets"],t=this.itemForm.getRawValue(),p=r.reduce((u,f)=>u+(Number(t[f])||0),0);this.itemForm.patchValue({total_milled_pockets:p})}onTotalsChange(o){let r=["AA_total","AB_total","MH_total","ML_total","NH_total","NL_total","RH_total"],t=this.itemForm.getRawValue(),p=r.reduce((T,M)=>T+(Number(t[M])||0),0);this.itemForm.patchValue({grade_total_milled:p});let u=this.itemForm.get("AA_total").value,f=this.itemForm.get("AB_total").value,C=this.itemForm.get("MH_total").value,b=this.itemForm.get("ML_total").value,I=this.itemForm.get("NH_total").value,F=this.itemForm.get("NL_total").value,E=this.itemForm.get("RH_total").value,S=this.itemForm.get("grade_total_milled").value;this.itemForm.patchValue({AA_percentage_of_total:u/S*100,AB_percentage_of_total:f/S*100,MH_percentage_of_total:C/S*100,ML_percentage_of_total:b/S*100,NH_percentage_of_total:I/S*100,NL_percentage_of_total:F/S*100,RH_percentage_of_total:E/S*100,grade_percentage_of_total_milled:S/S*100})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ce),y(he),y(ne))}}static{this.\u0275cmp=w({type:n,selectors:[["app-milling"]],standalone:!1,decls:544,vars:229,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","milling_type_id",1,"col-form-label","required"],["formControlName","milling_type_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","outturn_number",1,"col-form-label","required"],["formControlName","outturn_number","type","text",1,"form-control",3,"ngClass"],["class","col-md-12",4,"ngIf"],["for","total_milled_weight",1,"col-form-label","required"],[1,"table-responsive"],[1,"table","table-striped"],["scope","col"],["scope","row"],["formControlName","AA_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AB_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","MH_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","ML_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NH_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NL_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","RH_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","total_milled_weight","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AA_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AB_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","MH_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","ML_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NH_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NL_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","RH_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","total_milled_bags","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AA_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AB_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","MH_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","ML_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NH_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NL_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","RH_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","total_milled_pockets","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AA_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AB_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","MH_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","ML_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NH_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","NL_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","RH_total","type","number",1,"form-control",3,"change","ngClass"],["formControlName","grade_total_milled","type","number",1,"form-control",3,"change","ngClass"],["formControlName","AA_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","AB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","MH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","ML_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","NH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","NL_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","RH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","grade_percentage_of_total_milled","type","number","readonly","",1,"form-control",3,"ngClass"],["formControlName","AA_class","type","text",1,"form-control",3,"ngClass"],["formControlName","AB_class","type","text",1,"form-control",3,"ngClass"],["formControlName","MH_class","type","text",1,"form-control",3,"ngClass"],["formControlName","ML_class","type","text",1,"form-control",3,"ngClass"],["formControlName","NH_class","type","text",1,"form-control",3,"ngClass"],["formControlName","NL_class","type","text",1,"form-control",3,"ngClass"],["formControlName","RH_class","type","text",1,"form-control",3,"ngClass"],["for","milled_at",1,"col-form-label","required"],["formControlName","milled_at","type","datetime-local",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["for","bulk_outturn_number",1,"col-form-label","required"],["formControlName","bulk_outturn_number","type","text",1,"form-control",3,"ngClass"]],template:function(r,t){if(r&1&&(d(0,El,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),g("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),i(11,"fieldset",4),e(12,`
            `),i(13,"legend",5)(14,"h6",6),e(15,"Coffee Processing"),l()(),e(16,`
            `),i(17,"div",7),e(18,`
              `),i(19,"div",8),e(20,`
                `),i(21,"div",9),e(22,`
                  `),i(23,"label",10),e(24,"Milling Type:"),l(),e(25,`
                  `),i(26,"select",11),g("change",function(u){return t.onMillingTypeChange(u.target)}),e(27,`
                    `),i(28,"option",12),e(29,"--- Select type ---"),l(),e(30,`
                    `),d(31,Tl,2,3,"option",13),e(32,`
                  `),l(),e(33,`
                  `),d(34,Il,4,1,"div",14),e(35,`
                `),l(),e(36,`
              `),l(),e(37,`
              `),i(38,"div",8),e(39,`
                `),i(40,"div",9),e(41,`
                  `),i(42,"label",15),e(43,"Outurn Number:"),l(),e(44,`
                  `),x(45,"input",16),e(46,`
                  `),d(47,wl,4,1,"div",14),e(48,`
                `),l(),e(49,`
              `),l(),e(50,`
              `),d(51,Hl,12,4,"div",17),e(52,`
              `),i(53,"div",8),e(54,`
                `),i(55,"div",9),e(56,`
                  `),i(57,"label",18),e(58,"Coffee Grades:"),l(),e(59,`
                  `),i(60,"div",19),e(61,`
                    `),i(62,"table",20),e(63,`
                      `),i(64,"thead"),e(65,`
                        `),i(66,"tr"),e(67,`
                          `),i(68,"th",21),e(69,"GRADE"),l(),e(70,`
                          `),i(71,"th",21),e(72,"AA"),l(),e(73,`
                          `),i(74,"th",21),e(75,"AB"),l(),e(76,`
                          `),i(77,"th",21),e(78,"PB"),l(),e(79,`
                          `),i(80,"th",21),e(81,"MH"),l(),e(82,`
                          `),i(83,"th",21),e(84,"ML"),l(),e(85,`
                          `),i(86,"th",21),e(87,"NH"),l(),e(88,`
                          `),i(89,"th",21),e(90,"NL"),l(),e(91,`
                          `),i(92,"th",21),e(93,"RH"),l(),e(94,`
                          `),i(95,"th",21),e(96,"TOTAL"),l(),e(97,`
                        `),l(),e(98,`
                      `),l(),e(99,`
                      `),i(100,"tbody"),e(101,`
                        `),i(102,"tr"),e(103,`
                          `),i(104,"th",22),e(105,"Unit(Kg)"),l(),e(106,`
                          `),i(107,"td"),e(108,`
                            `),i(109,"input",23),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(110,`
                            `),d(111,kl,4,1,"div",14),e(112,`
                          `),l(),e(113,`
                          `),i(114,"td"),e(115,`
                            `),i(116,"input",24),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(117,`
                            `),d(118,Bl,4,1,"div",14),e(119,`
                          `),l(),e(120,`
                          `),i(121,"td"),e(122,`
                            `),i(123,"input",25),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(124,`
                            `),d(125,Ol,4,1,"div",14),e(126,`
                          `),l(),e(127,`
                          `),i(128,"td"),e(129,`
                            `),i(130,"input",25),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(131,`
                            `),d(132,Vl,4,1,"div",14),e(133,`
                          `),l(),e(134,`
                          `),i(135,"td"),e(136,`
                            `),i(137,"input",26),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(138,`
                            `),d(139,jl,4,1,"div",14),e(140,`
                          `),l(),e(141,`
                          `),i(142,"td"),e(143,`
                            `),i(144,"input",27),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(145,`
                            `),d(146,Wl,4,1,"div",14),e(147,`
                          `),l(),e(148,`
                          `),i(149,"td"),e(150,`
                            `),i(151,"input",28),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(152,`
                            `),d(153,zl,4,1,"div",14),e(154,`
                          `),l(),e(155,`
                          `),i(156,"td"),e(157,`
                            `),i(158,"input",29),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(159,`
                            `),d(160,Yl,4,1,"div",14),e(161,`
                          `),l(),e(162,`
                          `),i(163,"td"),e(164,`
                            `),i(165,"input",30),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(166,`
                            `),d(167,Ql,4,1,"div",14),e(168,`
                          `),l(),e(169,`
                        `),l(),e(170,`
                        `),i(171,"tr"),e(172,`
                          `),i(173,"th",22),e(174,"Bags"),l(),e(175,`
                          `),i(176,"td"),e(177,`
                            `),i(178,"input",31),g("change",function(u){return t.onBagChange(u.target)}),l(),e(179,`
                            `),d(180,Zl,4,1,"div",14),e(181,`
                          `),l(),e(182,`
                          `),i(183,"td"),e(184,`
                            `),i(185,"input",32),g("change",function(u){return t.onBagChange(u.target)}),l(),e(186,`
                            `),d(187,tr,4,1,"div",14),e(188,`
                          `),l(),e(189,`
                          `),i(190,"td"),e(191,`
                            `),i(192,"input",33),g("change",function(u){return t.onBagChange(u.target)}),l(),e(193,`
                            `),d(194,ir,4,1,"div",14),e(195,`
                          `),l(),e(196,`
                          `),i(197,"td"),e(198,`
                            `),i(199,"input",33),g("change",function(u){return t.onBagChange(u.target)}),l(),e(200,`
                            `),d(201,rr,4,1,"div",14),e(202,`
                          `),l(),e(203,`
                          `),i(204,"td"),e(205,`
                            `),i(206,"input",34),g("change",function(u){return t.onBagChange(u.target)}),l(),e(207,`
                            `),d(208,mr,4,1,"div",14),e(209,`
                          `),l(),e(210,`
                          `),i(211,"td"),e(212,`
                            `),i(213,"input",35),g("change",function(u){return t.onBagChange(u.target)}),l(),e(214,`
                            `),d(215,dr,4,1,"div",14),e(216,`
                          `),l(),e(217,`
                          `),i(218,"td"),e(219,`
                            `),i(220,"input",36),g("change",function(u){return t.onBagChange(u.target)}),l(),e(221,`
                            `),d(222,pr,4,1,"div",14),e(223,`
                          `),l(),e(224,`
                          `),i(225,"td"),e(226,`
                            `),i(227,"input",37),g("change",function(u){return t.onBagChange(u.target)}),l(),e(228,`
                            `),d(229,_r,4,1,"div",14),e(230,`
                          `),l(),e(231,`
                          `),i(232,"td"),e(233,`
                            `),i(234,"input",38),g("change",function(u){return t.onBagChange(u.target)}),l(),e(235,`
                            `),d(236,gr,4,1,"div",14),e(237,`
                          `),l(),e(238,`
                        `),l(),e(239,`
                        `),i(240,"tr"),e(241,`
                          `),i(242,"th",22),e(243,"Pockets"),l(),e(244,`
                          `),i(245,"td"),e(246,`
                            `),i(247,"input",39),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(248,`
                            `),d(249,vr,4,1,"div",14),e(250,`
                          `),l(),e(251,`
                          `),i(252,"td"),e(253,`
                            `),i(254,"input",40),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(255,`
                            `),d(256,yr,4,1,"div",14),e(257,`
                          `),l(),e(258,`
                          `),i(259,"td"),e(260,`
                            `),i(261,"input",41),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(262,`
                            `),d(263,Cr,4,1,"div",14),e(264,`
                          `),l(),e(265,`
                          `),i(266,"td"),e(267,`
                            `),i(268,"input",41),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(269,`
                            `),d(270,br,4,1,"div",14),e(271,`
                          `),l(),e(272,`
                          `),i(273,"td"),e(274,`
                            `),i(275,"input",42),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(276,`
                            `),d(277,Er,4,1,"div",14),e(278,`
                          `),l(),e(279,`
                          `),i(280,"td"),e(281,`
                            `),i(282,"input",43),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(283,`
                            `),d(284,Mr,4,1,"div",14),e(285,`
                          `),l(),e(286,`
                          `),i(287,"td"),e(288,`
                            `),i(289,"input",44),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(290,`
                            `),d(291,Nr,4,1,"div",14),e(292,`
                          `),l(),e(293,`
                          `),i(294,"td"),e(295,`
                            `),i(296,"input",45),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(297,`
                            `),d(298,qr,4,1,"div",14),e(299,`
                          `),l(),e(300,`
                          `),i(301,"td"),e(302,`
                            `),i(303,"input",46),g("change",function(u){return t.onPocketChange(u.target)}),l(),e(304,`
                            `),d(305,Hr,4,1,"div",14),e(306,`
                          `),l(),e(307,`
                        `),l(),e(308,`
                        `),i(309,"tr"),e(310,`
                          `),i(311,"th",22),e(312,"Totals"),l(),e(313,`
                          `),i(314,"td"),e(315,`
                            `),i(316,"input",47),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(317,`
                            `),d(318,kr,4,1,"div",14),e(319,`
                          `),l(),e(320,`
                          `),i(321,"td"),e(322,`
                            `),i(323,"input",48),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(324,`
                            `),d(325,Br,4,1,"div",14),e(326,`
                          `),l(),e(327,`
                          `),i(328,"td"),e(329,`
                            `),i(330,"input",49),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(331,`
                            `),d(332,Or,4,1,"div",14),e(333,`
                          `),l(),e(334,`
                          `),i(335,"td"),e(336,`
                            `),i(337,"input",49),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(338,`
                            `),d(339,Vr,4,1,"div",14),e(340,`
                          `),l(),e(341,`
                          `),i(342,"td"),e(343,`
                            `),i(344,"input",50),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(345,`
                            `),d(346,jr,4,1,"div",14),e(347,`
                          `),l(),e(348,`
                          `),i(349,"td"),e(350,`
                            `),i(351,"input",51),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(352,`
                            `),d(353,Wr,4,1,"div",14),e(354,`
                          `),l(),e(355,`
                          `),i(356,"td"),e(357,`
                            `),i(358,"input",52),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(359,`
                            `),d(360,zr,4,1,"div",14),e(361,`
                          `),l(),e(362,`
                          `),i(363,"td"),e(364,`
                            `),i(365,"input",53),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(366,`
                            `),d(367,Yr,4,1,"div",14),e(368,`
                          `),l(),e(369,`
                          `),i(370,"td"),e(371,`
                            `),i(372,"input",54),g("change",function(u){return t.onTotalsChange(u.target)}),l(),e(373,`
                            `),d(374,Qr,4,1,"div",14),e(375,`
                          `),l(),e(376,`
                        `),l(),e(377,`
                        `),i(378,"tr"),e(379,`
                          `),i(380,"th",22),e(381,"% of Total"),l(),e(382,`
                          `),i(383,"td"),e(384,`
                            `),x(385,"input",55),e(386,`
                            `),d(387,Zr,4,1,"div",14),e(388,`
                          `),l(),e(389,`
                          `),i(390,"td"),e(391,`
                            `),x(392,"input",56),e(393,`
                            `),d(394,to,4,1,"div",14),e(395,`
                          `),l(),e(396,`
                          `),i(397,"td"),e(398,`
                            `),x(399,"input",57),e(400,`
                            `),d(401,io,4,1,"div",14),e(402,`
                          `),l(),e(403,`
                          `),i(404,"td"),e(405,`
                            `),x(406,"input",57),e(407,`
                            `),d(408,ro,4,1,"div",14),e(409,`
                          `),l(),e(410,`
                          `),i(411,"td"),e(412,`
                            `),x(413,"input",58),e(414,`
                            `),d(415,mo,4,1,"div",14),e(416,`
                          `),l(),e(417,`
                          `),i(418,"td"),e(419,`
                            `),x(420,"input",59),e(421,`
                            `),d(422,uo,4,1,"div",14),e(423,`
                          `),l(),e(424,`
                          `),i(425,"td"),e(426,`
                            `),x(427,"input",60),e(428,`
                            `),d(429,so,4,1,"div",14),e(430,`
                          `),l(),e(431,`
                          `),i(432,"td"),e(433,`
                            `),x(434,"input",61),e(435,`
                            `),d(436,co,4,1,"div",14),e(437,`
                          `),l(),e(438,`
                          `),i(439,"td"),e(440,`
                            `),x(441,"input",62),e(442,`
                            `),d(443,fo,4,1,"div",14),e(444,`
                          `),l(),e(445,`
                        `),l(),e(446,`
                        `),i(447,"tr"),e(448,`
                          `),i(449,"th",22),e(450,"Class"),l(),e(451,`
                          `),i(452,"td"),e(453,`
                            `),x(454,"input",63),e(455,`
                            `),d(456,xo,4,1,"div",14),e(457,`
                          `),l(),e(458,`
                          `),i(459,"td"),e(460,`
                            `),x(461,"input",64),e(462,`
                            `),d(463,ho,4,1,"div",14),e(464,`
                          `),l(),e(465,`
                          `),i(466,"td"),e(467,`
                            `),x(468,"input",65),e(469,`
                            `),d(470,So,4,1,"div",14),e(471,`
                          `),l(),e(472,`
                          `),i(473,"td"),e(474,`
                            `),x(475,"input",65),e(476,`
                            `),d(477,Fo,4,1,"div",14),e(478,`
                          `),l(),e(479,`
                          `),i(480,"td"),e(481,`
                            `),x(482,"input",66),e(483,`
                            `),d(484,To,4,1,"div",14),e(485,`
                          `),l(),e(486,`
                          `),i(487,"td"),e(488,`
                            `),x(489,"input",67),e(490,`
                            `),d(491,Io,4,1,"div",14),e(492,`
                          `),l(),e(493,`
                          `),i(494,"td"),e(495,`
                            `),x(496,"input",68),e(497,`
                            `),d(498,wo,4,1,"div",14),e(499,`
                          `),l(),e(500,`
                          `),i(501,"td"),e(502,`
                            `),x(503,"input",69),e(504,`
                            `),d(505,Ao,4,1,"div",14),e(506,`
                          `),l(),e(507,`
                          `),x(508,"td"),e(509,`
                        `),l(),e(510,`
                      `),l(),e(511,`
                    `),l(),e(512,`
                  `),l(),e(513,`
                `),l(),e(514,`
              `),l(),e(515,`
              `),i(516,"div",8),e(517,`
                `),i(518,"div",9),e(519,`
                  `),i(520,"label",70),e(521,"Milled At:"),l(),e(522,`
                  `),x(523,"input",71),e(524,`
                  `),d(525,Po,4,1,"div",14),e(526,`
                `),l(),e(527,`
              `),l(),e(528,`

            `),l(),e(529,`
          `),l(),e(530,`
          `),i(531,"div",72),e(532,`
            `),i(533,"button",73),e(534,"Cancel"),l(),e(535,`
            `),i(536,"button",74),e(537,"Submit"),l(),e(538,`
          `),l(),e(539,`
        `),l(),e(540,`

      `),l(),e(541,`
    `),l(),e(542,`
  `),l(),e(543,`
`),l()),r&2){let p,u,f,C,b,I,F,E,S,T,M,de,D,V,ue,G,j,pe,$,W,se,U,z,_e,K,Y,J,Ee,Te,Me,Ie,Ne,we,qe,Ae,He,Pe,ke,Le,Be,Re,Oe,De,Ve,Ge,je,$e,We,Ue,ze,Ke,Ye,Je,Qe,Xe,Ze,et,tt,nt,it,lt,rt,ot,mt,at,dt,ut,pt,st,_t,ct,gt,ft,vt,xt,yt,ht,Ct,St,bt,Ft,Et,Tt,Mt,It,Nt,wt,qt,At,Ht,Pt,kt,Lt,Bt,Rt,Ot,Dt,Vt,Gt,jt,$t,Wt,Ut,zt,Kt,Yt,Jt,Qt,Xt;a("ngIf",t.mProgress()),m(9),a("formGroup",t.itemForm),m(17),a("ngClass",_(117,v,((p=t.itemForm.get("milling_type_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("milling_type_id"))==null?null:p.dirty)||((p=t.itemForm.get("milling_type_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mMillingTypes),m(3),a("ngIf",((u=t.itemForm.get("milling_type_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("milling_type_id"))==null?null:u.dirty)||((u=t.itemForm.get("milling_type_id"))==null?null:u.touched))),m(11),a("ngClass",_(119,v,t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched))),m(2),a("ngIf",t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched)),m(4),a("ngIf",((f=t.itemForm.get("milling_type_id"))==null?null:f.value)==2),m(58),a("ngClass",_(121,v,((C=t.itemForm.get("AA_weight"))==null?null:C.invalid)&&(((C=t.itemForm.get("AA_weight"))==null?null:C.dirty)||((C=t.itemForm.get("AA_weight"))==null?null:C.touched)))),m(2),a("ngIf",((b=t.itemForm.get("AA_weight"))==null?null:b.invalid)&&(((b=t.itemForm.get("AA_weight"))==null?null:b.dirty)||((b=t.itemForm.get("AA_weight"))==null?null:b.touched))),m(5),a("ngClass",_(123,v,((I=t.itemForm.get("AB_weight"))==null?null:I.invalid)&&(((I=t.itemForm.get("AB_weight"))==null?null:I.dirty)||((I=t.itemForm.get("AB_weight"))==null?null:I.touched)))),m(2),a("ngIf",((F=t.itemForm.get("AB_weight"))==null?null:F.invalid)&&(((F=t.itemForm.get("AB_weight"))==null?null:F.dirty)||((F=t.itemForm.get("AB_weight"))==null?null:F.touched))),m(5),a("ngClass",_(125,v,((E=t.itemForm.get("MH_weight"))==null?null:E.invalid)&&(((E=t.itemForm.get("MH_weight"))==null?null:E.dirty)||((E=t.itemForm.get("MH_weight"))==null?null:E.touched)))),m(2),a("ngIf",((S=t.itemForm.get("MH_weight"))==null?null:S.invalid)&&(((S=t.itemForm.get("MH_weight"))==null?null:S.dirty)||((S=t.itemForm.get("MH_weight"))==null?null:S.touched))),m(5),a("ngClass",_(127,v,((T=t.itemForm.get("MH_weight"))==null?null:T.invalid)&&(((T=t.itemForm.get("MH_weight"))==null?null:T.dirty)||((T=t.itemForm.get("MH_weight"))==null?null:T.touched)))),m(2),a("ngIf",((M=t.itemForm.get("MH_weight"))==null?null:M.invalid)&&(((M=t.itemForm.get("MH_weight"))==null?null:M.dirty)||((M=t.itemForm.get("MH_weight"))==null?null:M.touched))),m(5),a("ngClass",_(129,v,((de=t.itemForm.get("ML_weight"))==null?null:de.invalid)&&(((de=t.itemForm.get("ML_weight"))==null?null:de.dirty)||((de=t.itemForm.get("ML_weight"))==null?null:de.touched)))),m(2),a("ngIf",((D=t.itemForm.get("ML_weight"))==null?null:D.invalid)&&(((D=t.itemForm.get("ML_weight"))==null?null:D.dirty)||((D=t.itemForm.get("ML_weight"))==null?null:D.touched))),m(5),a("ngClass",_(131,v,((V=t.itemForm.get("NH_weight"))==null?null:V.invalid)&&(((V=t.itemForm.get("NH_weight"))==null?null:V.dirty)||((V=t.itemForm.get("NH_weight"))==null?null:V.touched)))),m(2),a("ngIf",((ue=t.itemForm.get("NH_weight"))==null?null:ue.invalid)&&(((ue=t.itemForm.get("NH_weight"))==null?null:ue.dirty)||((ue=t.itemForm.get("NH_weight"))==null?null:ue.touched))),m(5),a("ngClass",_(133,v,((G=t.itemForm.get("NL_weight"))==null?null:G.invalid)&&(((G=t.itemForm.get("NL_weight"))==null?null:G.dirty)||((G=t.itemForm.get("NL_weight"))==null?null:G.touched)))),m(2),a("ngIf",((j=t.itemForm.get("NL_weight"))==null?null:j.invalid)&&(((j=t.itemForm.get("NL_weight"))==null?null:j.dirty)||((j=t.itemForm.get("NL_weight"))==null?null:j.touched))),m(5),a("ngClass",_(135,v,((pe=t.itemForm.get("RH_weight"))==null?null:pe.invalid)&&(((pe=t.itemForm.get("RH_weight"))==null?null:pe.dirty)||((pe=t.itemForm.get("RH_weight"))==null?null:pe.touched)))),m(2),a("ngIf",(($=t.itemForm.get("RH_weight"))==null?null:$.invalid)&&((($=t.itemForm.get("RH_weight"))==null?null:$.dirty)||(($=t.itemForm.get("RH_weight"))==null?null:$.touched))),m(5),a("ngClass",_(137,v,((W=t.itemForm.get("total_milled_weight"))==null?null:W.invalid)&&(((W=t.itemForm.get("total_milled_weight"))==null?null:W.dirty)||((W=t.itemForm.get("total_milled_weight"))==null?null:W.touched)))),m(2),a("ngIf",((se=t.itemForm.get("total_milled_weight"))==null?null:se.invalid)&&(((se=t.itemForm.get("total_milled_weight"))==null?null:se.dirty)||((se=t.itemForm.get("total_milled_weight"))==null?null:se.touched))),m(11),a("ngClass",_(139,v,((U=t.itemForm.get("AA_bags"))==null?null:U.invalid)&&(((U=t.itemForm.get("AA_bags"))==null?null:U.dirty)||((U=t.itemForm.get("AA_bags"))==null?null:U.touched)))),m(2),a("ngIf",((z=t.itemForm.get("AA_bags"))==null?null:z.invalid)&&(((z=t.itemForm.get("AA_bags"))==null?null:z.dirty)||((z=t.itemForm.get("AA_bags"))==null?null:z.touched))),m(5),a("ngClass",_(141,v,((_e=t.itemForm.get("AB_bags"))==null?null:_e.invalid)&&(((_e=t.itemForm.get("AB_bags"))==null?null:_e.dirty)||((_e=t.itemForm.get("AB_bags"))==null?null:_e.touched)))),m(2),a("ngIf",((K=t.itemForm.get("AB_bags"))==null?null:K.invalid)&&(((K=t.itemForm.get("AB_bags"))==null?null:K.dirty)||((K=t.itemForm.get("AB_bags"))==null?null:K.touched))),m(5),a("ngClass",_(143,v,((Y=t.itemForm.get("MH_bags"))==null?null:Y.invalid)&&(((Y=t.itemForm.get("MH_bags"))==null?null:Y.dirty)||((Y=t.itemForm.get("MH_bags"))==null?null:Y.touched)))),m(2),a("ngIf",((J=t.itemForm.get("MH_bags"))==null?null:J.invalid)&&(((J=t.itemForm.get("MH_bags"))==null?null:J.dirty)||((J=t.itemForm.get("MH_bags"))==null?null:J.touched))),m(5),a("ngClass",_(145,v,((Ee=t.itemForm.get("MH_bags"))==null?null:Ee.invalid)&&(((Ee=t.itemForm.get("MH_bags"))==null?null:Ee.dirty)||((Ee=t.itemForm.get("MH_bags"))==null?null:Ee.touched)))),m(2),a("ngIf",((Te=t.itemForm.get("MH_bags"))==null?null:Te.invalid)&&(((Te=t.itemForm.get("MH_bags"))==null?null:Te.dirty)||((Te=t.itemForm.get("MH_bags"))==null?null:Te.touched))),m(5),a("ngClass",_(147,v,((Me=t.itemForm.get("ML_bags"))==null?null:Me.invalid)&&(((Me=t.itemForm.get("ML_bags"))==null?null:Me.dirty)||((Me=t.itemForm.get("ML_bags"))==null?null:Me.touched)))),m(2),a("ngIf",((Ie=t.itemForm.get("ML_bags"))==null?null:Ie.invalid)&&(((Ie=t.itemForm.get("ML_bags"))==null?null:Ie.dirty)||((Ie=t.itemForm.get("ML_bags"))==null?null:Ie.touched))),m(5),a("ngClass",_(149,v,((Ne=t.itemForm.get("NH_bags"))==null?null:Ne.invalid)&&(((Ne=t.itemForm.get("NH_bags"))==null?null:Ne.dirty)||((Ne=t.itemForm.get("NH_bags"))==null?null:Ne.touched)))),m(2),a("ngIf",((we=t.itemForm.get("NH_bags"))==null?null:we.invalid)&&(((we=t.itemForm.get("NH_bags"))==null?null:we.dirty)||((we=t.itemForm.get("NH_bags"))==null?null:we.touched))),m(5),a("ngClass",_(151,v,((qe=t.itemForm.get("NL_bags"))==null?null:qe.invalid)&&(((qe=t.itemForm.get("NL_bags"))==null?null:qe.dirty)||((qe=t.itemForm.get("NL_bags"))==null?null:qe.touched)))),m(2),a("ngIf",((Ae=t.itemForm.get("NL_bags"))==null?null:Ae.invalid)&&(((Ae=t.itemForm.get("NL_bags"))==null?null:Ae.dirty)||((Ae=t.itemForm.get("NL_bags"))==null?null:Ae.touched))),m(5),a("ngClass",_(153,v,((He=t.itemForm.get("RH_bags"))==null?null:He.invalid)&&(((He=t.itemForm.get("RH_bags"))==null?null:He.dirty)||((He=t.itemForm.get("RH_bags"))==null?null:He.touched)))),m(2),a("ngIf",((Pe=t.itemForm.get("RH_bags"))==null?null:Pe.invalid)&&(((Pe=t.itemForm.get("RH_bags"))==null?null:Pe.dirty)||((Pe=t.itemForm.get("RH_bags"))==null?null:Pe.touched))),m(5),a("ngClass",_(155,v,((ke=t.itemForm.get("total_milled_bags"))==null?null:ke.invalid)&&(((ke=t.itemForm.get("total_milled_bags"))==null?null:ke.dirty)||((ke=t.itemForm.get("total_milled_bags"))==null?null:ke.touched)))),m(2),a("ngIf",((Le=t.itemForm.get("total_milled_bags"))==null?null:Le.invalid)&&(((Le=t.itemForm.get("total_milled_bags"))==null?null:Le.dirty)||((Le=t.itemForm.get("total_milled_bags"))==null?null:Le.touched))),m(11),a("ngClass",_(157,v,((Be=t.itemForm.get("AA_pockets"))==null?null:Be.invalid)&&(((Be=t.itemForm.get("AA_pockets"))==null?null:Be.dirty)||((Be=t.itemForm.get("AA_pockets"))==null?null:Be.touched)))),m(2),a("ngIf",((Re=t.itemForm.get("AA_pockets"))==null?null:Re.invalid)&&(((Re=t.itemForm.get("AA_pockets"))==null?null:Re.dirty)||((Re=t.itemForm.get("AA_pockets"))==null?null:Re.touched))),m(5),a("ngClass",_(159,v,((Oe=t.itemForm.get("AB_pockets"))==null?null:Oe.invalid)&&(((Oe=t.itemForm.get("AB_pockets"))==null?null:Oe.dirty)||((Oe=t.itemForm.get("AB_pockets"))==null?null:Oe.touched)))),m(2),a("ngIf",((De=t.itemForm.get("AB_pockets"))==null?null:De.invalid)&&(((De=t.itemForm.get("AB_pockets"))==null?null:De.dirty)||((De=t.itemForm.get("AB_pockets"))==null?null:De.touched))),m(5),a("ngClass",_(161,v,((Ve=t.itemForm.get("MH_pockets"))==null?null:Ve.invalid)&&(((Ve=t.itemForm.get("MH_pockets"))==null?null:Ve.dirty)||((Ve=t.itemForm.get("MH_pockets"))==null?null:Ve.touched)))),m(2),a("ngIf",((Ge=t.itemForm.get("MH_pockets"))==null?null:Ge.invalid)&&(((Ge=t.itemForm.get("MH_pockets"))==null?null:Ge.dirty)||((Ge=t.itemForm.get("MH_pockets"))==null?null:Ge.touched))),m(5),a("ngClass",_(163,v,((je=t.itemForm.get("MH_pockets"))==null?null:je.invalid)&&(((je=t.itemForm.get("MH_pockets"))==null?null:je.dirty)||((je=t.itemForm.get("MH_pockets"))==null?null:je.touched)))),m(2),a("ngIf",(($e=t.itemForm.get("MH_pockets"))==null?null:$e.invalid)&&((($e=t.itemForm.get("MH_pockets"))==null?null:$e.dirty)||(($e=t.itemForm.get("MH_pockets"))==null?null:$e.touched))),m(5),a("ngClass",_(165,v,((We=t.itemForm.get("ML_pockets"))==null?null:We.invalid)&&(((We=t.itemForm.get("ML_pockets"))==null?null:We.dirty)||((We=t.itemForm.get("ML_pockets"))==null?null:We.touched)))),m(2),a("ngIf",((Ue=t.itemForm.get("ML_pockets"))==null?null:Ue.invalid)&&(((Ue=t.itemForm.get("ML_pockets"))==null?null:Ue.dirty)||((Ue=t.itemForm.get("ML_pockets"))==null?null:Ue.touched))),m(5),a("ngClass",_(167,v,((ze=t.itemForm.get("NH_pockets"))==null?null:ze.invalid)&&(((ze=t.itemForm.get("NH_pockets"))==null?null:ze.dirty)||((ze=t.itemForm.get("NH_pockets"))==null?null:ze.touched)))),m(2),a("ngIf",((Ke=t.itemForm.get("NH_pockets"))==null?null:Ke.invalid)&&(((Ke=t.itemForm.get("NH_pockets"))==null?null:Ke.dirty)||((Ke=t.itemForm.get("NH_pockets"))==null?null:Ke.touched))),m(5),a("ngClass",_(169,v,((Ye=t.itemForm.get("NL_pockets"))==null?null:Ye.invalid)&&(((Ye=t.itemForm.get("NL_pockets"))==null?null:Ye.dirty)||((Ye=t.itemForm.get("NL_pockets"))==null?null:Ye.touched)))),m(2),a("ngIf",((Je=t.itemForm.get("NL_pockets"))==null?null:Je.invalid)&&(((Je=t.itemForm.get("NL_pockets"))==null?null:Je.dirty)||((Je=t.itemForm.get("NL_pockets"))==null?null:Je.touched))),m(5),a("ngClass",_(171,v,((Qe=t.itemForm.get("RH_pockets"))==null?null:Qe.invalid)&&(((Qe=t.itemForm.get("RH_pockets"))==null?null:Qe.dirty)||((Qe=t.itemForm.get("RH_pockets"))==null?null:Qe.touched)))),m(2),a("ngIf",((Xe=t.itemForm.get("RH_pockets"))==null?null:Xe.invalid)&&(((Xe=t.itemForm.get("RH_pockets"))==null?null:Xe.dirty)||((Xe=t.itemForm.get("RH_pockets"))==null?null:Xe.touched))),m(5),a("ngClass",_(173,v,((Ze=t.itemForm.get("total_milled_pockets"))==null?null:Ze.invalid)&&(((Ze=t.itemForm.get("total_milled_pockets"))==null?null:Ze.dirty)||((Ze=t.itemForm.get("total_milled_pockets"))==null?null:Ze.touched)))),m(2),a("ngIf",((et=t.itemForm.get("total_milled_pockets"))==null?null:et.invalid)&&(((et=t.itemForm.get("total_milled_pockets"))==null?null:et.dirty)||((et=t.itemForm.get("total_milled_pockets"))==null?null:et.touched))),m(11),a("ngClass",_(175,v,((tt=t.itemForm.get("AA_total"))==null?null:tt.invalid)&&(((tt=t.itemForm.get("AA_total"))==null?null:tt.dirty)||((tt=t.itemForm.get("AA_total"))==null?null:tt.touched)))),m(2),a("ngIf",((nt=t.itemForm.get("AA_total"))==null?null:nt.invalid)&&(((nt=t.itemForm.get("AA_total"))==null?null:nt.dirty)||((nt=t.itemForm.get("AA_total"))==null?null:nt.touched))),m(5),a("ngClass",_(177,v,((it=t.itemForm.get("AB_total"))==null?null:it.invalid)&&(((it=t.itemForm.get("AB_total"))==null?null:it.dirty)||((it=t.itemForm.get("AB_total"))==null?null:it.touched)))),m(2),a("ngIf",((lt=t.itemForm.get("AB_total"))==null?null:lt.invalid)&&(((lt=t.itemForm.get("AB_total"))==null?null:lt.dirty)||((lt=t.itemForm.get("AB_total"))==null?null:lt.touched))),m(5),a("ngClass",_(179,v,((rt=t.itemForm.get("MH_total"))==null?null:rt.invalid)&&(((rt=t.itemForm.get("MH_total"))==null?null:rt.dirty)||((rt=t.itemForm.get("MH_total"))==null?null:rt.touched)))),m(2),a("ngIf",((ot=t.itemForm.get("MH_total"))==null?null:ot.invalid)&&(((ot=t.itemForm.get("MH_total"))==null?null:ot.dirty)||((ot=t.itemForm.get("MH_total"))==null?null:ot.touched))),m(5),a("ngClass",_(181,v,((mt=t.itemForm.get("MH_total"))==null?null:mt.invalid)&&(((mt=t.itemForm.get("MH_total"))==null?null:mt.dirty)||((mt=t.itemForm.get("MH_total"))==null?null:mt.touched)))),m(2),a("ngIf",((at=t.itemForm.get("MH_total"))==null?null:at.invalid)&&(((at=t.itemForm.get("MH_total"))==null?null:at.dirty)||((at=t.itemForm.get("MH_total"))==null?null:at.touched))),m(5),a("ngClass",_(183,v,((dt=t.itemForm.get("ML_total"))==null?null:dt.invalid)&&(((dt=t.itemForm.get("ML_total"))==null?null:dt.dirty)||((dt=t.itemForm.get("ML_total"))==null?null:dt.touched)))),m(2),a("ngIf",((ut=t.itemForm.get("ML_total"))==null?null:ut.invalid)&&(((ut=t.itemForm.get("ML_total"))==null?null:ut.dirty)||((ut=t.itemForm.get("ML_total"))==null?null:ut.touched))),m(5),a("ngClass",_(185,v,((pt=t.itemForm.get("NH_total"))==null?null:pt.invalid)&&(((pt=t.itemForm.get("NH_total"))==null?null:pt.dirty)||((pt=t.itemForm.get("NH_total"))==null?null:pt.touched)))),m(2),a("ngIf",((st=t.itemForm.get("NH_total"))==null?null:st.invalid)&&(((st=t.itemForm.get("NH_total"))==null?null:st.dirty)||((st=t.itemForm.get("NH_total"))==null?null:st.touched))),m(5),a("ngClass",_(187,v,((_t=t.itemForm.get("NL_total"))==null?null:_t.invalid)&&(((_t=t.itemForm.get("NL_total"))==null?null:_t.dirty)||((_t=t.itemForm.get("NL_total"))==null?null:_t.touched)))),m(2),a("ngIf",((ct=t.itemForm.get("NL_total"))==null?null:ct.invalid)&&(((ct=t.itemForm.get("NL_total"))==null?null:ct.dirty)||((ct=t.itemForm.get("NL_total"))==null?null:ct.touched))),m(5),a("ngClass",_(189,v,((gt=t.itemForm.get("RH_total"))==null?null:gt.invalid)&&(((gt=t.itemForm.get("RH_total"))==null?null:gt.dirty)||((gt=t.itemForm.get("RH_total"))==null?null:gt.touched)))),m(2),a("ngIf",((ft=t.itemForm.get("RH_total"))==null?null:ft.invalid)&&(((ft=t.itemForm.get("RH_total"))==null?null:ft.dirty)||((ft=t.itemForm.get("RH_total"))==null?null:ft.touched))),m(5),a("ngClass",_(191,v,((vt=t.itemForm.get("grade_total_milled"))==null?null:vt.invalid)&&(((vt=t.itemForm.get("grade_total_milled"))==null?null:vt.dirty)||((vt=t.itemForm.get("grade_total_milled"))==null?null:vt.touched)))),m(2),a("ngIf",((xt=t.itemForm.get("grade_total_milled"))==null?null:xt.invalid)&&(((xt=t.itemForm.get("total_milled_total"))==null?null:xt.dirty)||((xt=t.itemForm.get("grade_total_milled"))==null?null:xt.touched))),m(11),a("ngClass",_(193,v,((yt=t.itemForm.get("AA_percentage_of_total"))==null?null:yt.invalid)&&(((yt=t.itemForm.get("AA_percentage_of_total"))==null?null:yt.dirty)||((yt=t.itemForm.get("AA_percentage_of_total"))==null?null:yt.touched)))),m(2),a("ngIf",((ht=t.itemForm.get("AA_percentage_of_total"))==null?null:ht.invalid)&&(((ht=t.itemForm.get("AA_percentage_of_total"))==null?null:ht.dirty)||((ht=t.itemForm.get("AA_percentage_of_total"))==null?null:ht.touched))),m(5),a("ngClass",_(195,v,((Ct=t.itemForm.get("AB_percentage_of_total"))==null?null:Ct.invalid)&&(((Ct=t.itemForm.get("AB_percentage_of_total"))==null?null:Ct.dirty)||((Ct=t.itemForm.get("AB_percentage_of_total"))==null?null:Ct.touched)))),m(2),a("ngIf",((St=t.itemForm.get("AB_percentage_of_total"))==null?null:St.invalid)&&(((St=t.itemForm.get("AB_percentage_of_total"))==null?null:St.dirty)||((St=t.itemForm.get("AB_percentage_of_total"))==null?null:St.touched))),m(5),a("ngClass",_(197,v,((bt=t.itemForm.get("MH_percentage_of_total"))==null?null:bt.invalid)&&(((bt=t.itemForm.get("MH_percentage_of_total"))==null?null:bt.dirty)||((bt=t.itemForm.get("MH_percentage_of_total"))==null?null:bt.touched)))),m(2),a("ngIf",((Ft=t.itemForm.get("MH_percentage_of_total"))==null?null:Ft.invalid)&&(((Ft=t.itemForm.get("MH_percentage_of_total"))==null?null:Ft.dirty)||((Ft=t.itemForm.get("MH_percentage_of_total"))==null?null:Ft.touched))),m(5),a("ngClass",_(199,v,((Et=t.itemForm.get("MH_percentage_of_total"))==null?null:Et.invalid)&&(((Et=t.itemForm.get("MH_percentage_of_total"))==null?null:Et.dirty)||((Et=t.itemForm.get("MH_percentage_of_total"))==null?null:Et.touched)))),m(2),a("ngIf",((Tt=t.itemForm.get("MH_percentage_of_total"))==null?null:Tt.invalid)&&(((Tt=t.itemForm.get("MH_percentage_of_total"))==null?null:Tt.dirty)||((Tt=t.itemForm.get("MH_percentage_of_total"))==null?null:Tt.touched))),m(5),a("ngClass",_(201,v,((Mt=t.itemForm.get("ML_percentage_of_total"))==null?null:Mt.invalid)&&(((Mt=t.itemForm.get("ML_percentage_of_total"))==null?null:Mt.dirty)||((Mt=t.itemForm.get("ML_percentage_of_total"))==null?null:Mt.touched)))),m(2),a("ngIf",((It=t.itemForm.get("ML_percentage_of_total"))==null?null:It.invalid)&&(((It=t.itemForm.get("ML_percentage_of_total"))==null?null:It.dirty)||((It=t.itemForm.get("ML_percentage_of_total"))==null?null:It.touched))),m(5),a("ngClass",_(203,v,((Nt=t.itemForm.get("NH_percentage_of_total"))==null?null:Nt.invalid)&&(((Nt=t.itemForm.get("NH_percentage_of_total"))==null?null:Nt.dirty)||((Nt=t.itemForm.get("NH_percentage_of_total"))==null?null:Nt.touched)))),m(2),a("ngIf",((wt=t.itemForm.get("NH_percentage_of_total"))==null?null:wt.invalid)&&(((wt=t.itemForm.get("NH_percentage_of_total"))==null?null:wt.dirty)||((wt=t.itemForm.get("NH_percentage_of_total"))==null?null:wt.touched))),m(5),a("ngClass",_(205,v,((qt=t.itemForm.get("NL_percentage_of_total"))==null?null:qt.invalid)&&(((qt=t.itemForm.get("NL_percentage_of_total"))==null?null:qt.dirty)||((qt=t.itemForm.get("NL_percentage_of_total"))==null?null:qt.touched)))),m(2),a("ngIf",((At=t.itemForm.get("NL_percentage_of_total"))==null?null:At.invalid)&&(((At=t.itemForm.get("NL_percentage_of_total"))==null?null:At.dirty)||((At=t.itemForm.get("NL_percentage_of_total"))==null?null:At.touched))),m(5),a("ngClass",_(207,v,((Ht=t.itemForm.get("RH_percentage_of_total"))==null?null:Ht.invalid)&&(((Ht=t.itemForm.get("RH_percentage_of_total"))==null?null:Ht.dirty)||((Ht=t.itemForm.get("RH_percentage_of_total"))==null?null:Ht.touched)))),m(2),a("ngIf",((Pt=t.itemForm.get("RH_percentage_of_total"))==null?null:Pt.invalid)&&(((Pt=t.itemForm.get("RH_percentage_of_total"))==null?null:Pt.dirty)||((Pt=t.itemForm.get("RH_percentage_of_total"))==null?null:Pt.touched))),m(5),a("ngClass",_(209,v,((kt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:kt.invalid)&&(((kt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:kt.dirty)||((kt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:kt.touched)))),m(2),a("ngIf",((Lt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:Lt.invalid)&&(((Lt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:Lt.dirty)||((Lt=t.itemForm.get("grade_percentage_of_total_milled"))==null?null:Lt.touched))),m(11),a("ngClass",_(211,v,((Bt=t.itemForm.get("AA_class"))==null?null:Bt.invalid)&&(((Bt=t.itemForm.get("AA_class"))==null?null:Bt.dirty)||((Bt=t.itemForm.get("AA_class"))==null?null:Bt.touched)))),m(2),a("ngIf",((Rt=t.itemForm.get("AA_class"))==null?null:Rt.invalid)&&(((Rt=t.itemForm.get("AA_class"))==null?null:Rt.dirty)||((Rt=t.itemForm.get("AA_class"))==null?null:Rt.touched))),m(5),a("ngClass",_(213,v,((Ot=t.itemForm.get("AB_class"))==null?null:Ot.invalid)&&(((Ot=t.itemForm.get("AB_class"))==null?null:Ot.dirty)||((Ot=t.itemForm.get("AB_class"))==null?null:Ot.touched)))),m(2),a("ngIf",((Dt=t.itemForm.get("AB_class"))==null?null:Dt.invalid)&&(((Dt=t.itemForm.get("AB_class"))==null?null:Dt.dirty)||((Dt=t.itemForm.get("AB_class"))==null?null:Dt.touched))),m(5),a("ngClass",_(215,v,((Vt=t.itemForm.get("MH_class"))==null?null:Vt.invalid)&&(((Vt=t.itemForm.get("MH_class"))==null?null:Vt.dirty)||((Vt=t.itemForm.get("MH_class"))==null?null:Vt.touched)))),m(2),a("ngIf",((Gt=t.itemForm.get("MH_class"))==null?null:Gt.invalid)&&(((Gt=t.itemForm.get("MH_class"))==null?null:Gt.dirty)||((Gt=t.itemForm.get("MH_class"))==null?null:Gt.touched))),m(5),a("ngClass",_(217,v,((jt=t.itemForm.get("MH_class"))==null?null:jt.invalid)&&(((jt=t.itemForm.get("MH_class"))==null?null:jt.dirty)||((jt=t.itemForm.get("MH_class"))==null?null:jt.touched)))),m(2),a("ngIf",(($t=t.itemForm.get("MH_class"))==null?null:$t.invalid)&&((($t=t.itemForm.get("MH_class"))==null?null:$t.dirty)||(($t=t.itemForm.get("MH_class"))==null?null:$t.touched))),m(5),a("ngClass",_(219,v,((Wt=t.itemForm.get("ML_class"))==null?null:Wt.invalid)&&(((Wt=t.itemForm.get("ML_class"))==null?null:Wt.dirty)||((Wt=t.itemForm.get("ML_class"))==null?null:Wt.touched)))),m(2),a("ngIf",((Ut=t.itemForm.get("ML_class"))==null?null:Ut.invalid)&&(((Ut=t.itemForm.get("ML_class"))==null?null:Ut.dirty)||((Ut=t.itemForm.get("ML_class"))==null?null:Ut.touched))),m(5),a("ngClass",_(221,v,((zt=t.itemForm.get("NH_class"))==null?null:zt.invalid)&&(((zt=t.itemForm.get("NH_class"))==null?null:zt.dirty)||((zt=t.itemForm.get("NH_class"))==null?null:zt.touched)))),m(2),a("ngIf",((Kt=t.itemForm.get("NH_class"))==null?null:Kt.invalid)&&(((Kt=t.itemForm.get("NH_class"))==null?null:Kt.dirty)||((Kt=t.itemForm.get("NH_class"))==null?null:Kt.touched))),m(5),a("ngClass",_(223,v,((Yt=t.itemForm.get("NL_class"))==null?null:Yt.invalid)&&(((Yt=t.itemForm.get("NL_class"))==null?null:Yt.dirty)||((Yt=t.itemForm.get("NL_class"))==null?null:Yt.touched)))),m(2),a("ngIf",((Jt=t.itemForm.get("NL_class"))==null?null:Jt.invalid)&&(((Jt=t.itemForm.get("NL_class"))==null?null:Jt.dirty)||((Jt=t.itemForm.get("NL_class"))==null?null:Jt.touched))),m(5),a("ngClass",_(225,v,((Qt=t.itemForm.get("RH_class"))==null?null:Qt.invalid)&&(((Qt=t.itemForm.get("RH_class"))==null?null:Qt.dirty)||((Qt=t.itemForm.get("RH_class"))==null?null:Qt.touched)))),m(2),a("ngIf",((Xt=t.itemForm.get("RH_class"))==null?null:Xt.invalid)&&(((Xt=t.itemForm.get("RH_class"))==null?null:Xt.dirty)||((Xt=t.itemForm.get("RH_class"))==null?null:Xt.touched))),m(18),a("ngClass",_(227,v,t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched))),m(2),a("ngIf",t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched)),m(11),a("disabled",t.itemForm.invalid)}},dependencies:[te,X,A,Z,R,H,P,k,L,oe,xe,ye,ie,fe,ve,le,re,ae,me],encapsulation:2})}};var ee=n=>({"is-invalid":n});function Lo(n,o){n&1&&x(0,"app-progress")}function Bo(n,o){if(n&1&&(i(0,"option",38),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function Ro(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Oo(n,o){if(n&1&&(i(0,"div",39),e(1,`
                    `),d(2,Ro,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("processing_method_id"))==null||r.errors==null?null:r.errors.required)}}function Do(n,o){if(n&1&&(i(0,"option",38),e(1),l()),n&2){let r=o.$implicit;a("value",q(r.id)),m(),h(r.name)}}function Vo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Go(n,o){if(n&1&&(i(0,"div",39),e(1,`
                    `),d(2,Vo,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("processing_type_id"))==null||r.errors==null?null:r.errors.required)}}function jo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function $o(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,jo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("parchment_1"))==null||r.errors==null?null:r.errors.required)}}function Wo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Uo(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,Wo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("parchment_2"))==null||r.errors==null?null:r.errors.required)}}function zo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Ko(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,zo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("parchment_3"))==null||r.errors==null?null:r.errors.required)}}function Yo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Jo(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,Yo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("parchment_light"))==null||r.errors==null?null:r.errors.required)}}function Qo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function Xo(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,Qo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("naturals"))==null||r.errors==null?null:r.errors.required)}}function Zo(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function em(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,Zo,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("mbuni"))==null||r.errors==null?null:r.errors.required)}}function tm(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function nm(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,tm,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("clean_coffee"))==null||r.errors==null?null:r.errors.required)}}function im(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function lm(n,o){if(n&1&&(i(0,"div",39),e(1,`
                              `),d(2,im,2,0,"div",0),e(3,`
                            `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("total_processed_coffee"))==null||r.errors==null?null:r.errors.required)}}function rm(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function om(n,o){if(n&1&&(i(0,"div",39),e(1,`
                    `),d(2,rm,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("moisture_content").errors)==null?null:r.required)}}function mm(n,o){n&1&&(i(0,"div"),e(1,"This field is required."),l())}function am(n,o){if(n&1&&(i(0,"div",39),e(1,`
                    `),d(2,mm,2,0,"div",0),e(3,`
                  `),l()),n&2){let r,t=s();m(2),a("ngIf",(r=t.itemForm.get("processed_at").errors)==null?null:r.required)}}var Nn=class n{constructor(o,r,t,p,u){this.mCoffeeOperationService=o;this.mToastrService=r;this.router=t;this.fb=p;this.route=u;this.mProgress=N(!1);this.item={};this.itemForm=this.fb.group({processing_method_id:["",c.required],processing_type_id:["",c.nullValidator],parchment_1:["",c.nullValidator],parchment_2:["",c.nullValidator],parchment_3:["",c.nullValidator],parchment_light:["",c.nullValidator],naturals:["",c.nullValidator],mbuni:["",c.nullValidator],clean_coffee:["",c.nullValidator],total_processed_coffee:["",c.nullValidator],moisture_content:["",c.required],processed_at:["",c.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mCoffeeOperationService.processingItem(o,this.id).subscribe({next:r=>{r&&(this.mToastrService.success(r.message),this.router.navigateByUrl("/coffee-operations"),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeeOperationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mProcessingMethods=o.data.processing_methods,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onProcessingMethodChange(o){let r=o.value;this.mProgress.set(!0),this.mCoffeeOperationService.filterProcessingMethodTypes(r).subscribe({next:t=>{t&&(this.mProcessingTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onProcessingTypeChange(o){let r=o.value;this.itemForm.patchValue({parchment_1:"",parchment_2:"",parchment_3:"",parchment_light:"",naturals:"",mbuni:"",clean_coffee:"",total_processed_coffee:""})}onGradeChange(o){let r=["parchment_1","parchment_2","parchment_3","parchment_light","naturals","mbuni","clean_coffee"],t=this.itemForm.getRawValue(),p=r.reduce((u,f)=>u+(Number(t[f])||0),0);this.itemForm.patchValue({total_processed_coffee:p})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ce),y(he),y(ne))}}static{this.\u0275cmp=w({type:n,selectors:[["app-processing"]],standalone:!1,decls:211,vars:60,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","processing_method_id",1,"col-form-label","required"],["formControlName","processing_method_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","processing_type_id",1,"col-form-label","required"],["formControlName","processing_type_id","type","text",1,"form-control",3,"change","ngClass"],[1,"col-md-12"],["for","total_processed_coffee",1,"col-form-label","required"],[1,"table-responsive"],[1,"table"],["scope","col"],["scope","row"],["formControlName","parchment_1","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","parchment_2","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","parchment_3","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","parchment_light","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","naturals","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","mbuni","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","clean_coffee","type","number",1,"form-control",3,"change","ngClass","readonly"],["formControlName","total_processed_coffee","type","number","readonly","",1,"form-control",3,"change","ngClass"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","processed_at",1,"col-form-label","required"],["formControlName","processed_at","type","datetime-local",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(r,t){if(r&1&&(d(0,Lo,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"form",3),g("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),i(11,"fieldset",4),e(12,`
            `),i(13,"legend",5)(14,"h6",6),e(15,"Coffee Processing"),l()(),e(16,`
            `),i(17,"div",7),e(18,`

              `),i(19,"div",8),e(20,`
                `),i(21,"div",9),e(22,`
                  `),i(23,"label",10),e(24,"Processing Method:"),l(),e(25,`
                  `),i(26,"select",11),g("change",function(u){return t.onProcessingMethodChange(u.target)}),e(27,`
                    `),i(28,"option",12),e(29,"--- Select method ---"),l(),e(30,`
                    `),d(31,Bo,2,3,"option",13),e(32,`
                  `),l(),e(33,`
                  `),d(34,Oo,4,1,"div",14),e(35,`
                `),l(),e(36,`
              `),l(),e(37,`
              `),i(38,"div",8),e(39,`
                `),i(40,"div",9),e(41,`
                  `),i(42,"label",15),e(43,"Processing Type:"),l(),e(44,`
                  `),i(45,"select",16),g("change",function(u){return t.onProcessingTypeChange(u.target)}),e(46,`
                    `),i(47,"option",12),e(48,"--- Select type ---"),l(),e(49,`
                    `),d(50,Do,2,3,"option",13),e(51,`
                  `),l(),e(52,`
                  `),d(53,Go,4,1,"div",14),e(54,`
                `),l(),e(55,`
              `),l(),e(56,`
              `),i(57,"div",17),e(58,`
                `),i(59,"div",9),e(60,`
                  `),i(61,"label",18),e(62,"Coffee Grades:"),l(),e(63,`
                  `),i(64,"div",19),e(65,`
                    `),i(66,"table",20),e(67,`
                      `),i(68,"thead"),e(69,`
                        `),i(70,"tr"),e(71,`
                          `),i(72,"th",21),e(73,"GRADE"),l(),e(74,`
                          `),i(75,"th",21),e(76,"P1"),l(),e(77,`
                          `),i(78,"th",21),e(79,"P2"),l(),e(80,`
                          `),i(81,"th",21),e(82,"P3"),l(),e(83,`
                          `),i(84,"th",21),e(85,"PL"),l(),e(86,`
                          `),i(87,"th",21),e(88,"Naturals"),l(),e(89,`
                          `),i(90,"th",21),e(91,"Mbuni"),l(),e(92,`
                          `),i(93,"th",21),e(94,"Clean Coffee"),l(),e(95,`
                          `),i(96,"th",21),e(97,"Total"),l(),e(98,`
                        `),l(),e(99,`
                      `),l(),e(100,`
                      `),i(101,"tbody"),e(102,`
                        `),i(103,"tr"),e(104,`
                          `),i(105,"th",22),e(106,"No. of Bags"),l(),e(107,`
                          `),i(108,"td"),e(109,`
                            `),i(110,"input",23),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(111,`
                            `),d(112,$o,4,1,"div",14),e(113,`
                          `),l(),e(114,`
                          `),i(115,"td"),e(116,`
                            `),i(117,"input",24),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(118,`
                            `),d(119,Uo,4,1,"div",14),e(120,`
                          `),l(),e(121,`
                          `),i(122,"td"),e(123,`
                            `),i(124,"input",25),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(125,`
                            `),d(126,Ko,4,1,"div",14),e(127,`
                          `),l(),e(128,`
                          `),i(129,"td"),e(130,`
                            `),i(131,"input",26),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(132,`
                            `),d(133,Jo,4,1,"div",14),e(134,`
                          `),l(),e(135,`
                          `),i(136,"td"),e(137,`
                            `),i(138,"input",27),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(139,`
                            `),d(140,Xo,4,1,"div",14),e(141,`
                          `),l(),e(142,`
                          `),i(143,"td"),e(144,`
                            `),i(145,"input",28),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(146,`
                            `),d(147,em,4,1,"div",14),e(148,`
                          `),l(),e(149,`
                          `),i(150,"td"),e(151,`
                            `),i(152,"input",29),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(153,`
                            `),d(154,nm,4,1,"div",14),e(155,`
                          `),l(),e(156,`
                          `),i(157,"td"),e(158,`
                            `),i(159,"input",30),g("change",function(u){return t.onGradeChange(u.target)}),l(),e(160,`
                            `),d(161,lm,4,1,"div",14),e(162,`
                          `),l(),e(163,`
                        `),l(),e(164,`
                      `),l(),e(165,`
                    `),l(),e(166,`
                  `),l(),e(167,`
                `),l(),e(168,`
              `),l(),e(169,`
              `),i(170,"div",8),e(171,`
                `),i(172,"div",9),e(173,`
                  `),i(174,"label",31),e(175,"Moisture Content (%):"),l(),e(176,`
                  `),x(177,"input",32),e(178,`
                  `),d(179,om,4,1,"div",14),e(180,`
                `),l(),e(181,`
              `),l(),e(182,`
               `),i(183,"div",8),e(184,`
                `),i(185,"div",9),e(186,`
                  `),i(187,"label",33),e(188,"Processed At:"),l(),e(189,`
                  `),x(190,"input",34),e(191,`
                  `),d(192,am,4,1,"div",14),e(193,`
                `),l(),e(194,`
              `),l(),e(195,`

            `),l(),e(196,`
          `),l(),e(197,`
          `),i(198,"div",35),e(199,`
            `),i(200,"button",36),e(201,"Cancel"),l(),e(202,`
            `),i(203,"button",37),e(204,"Submit"),l(),e(205,`
          `),l(),e(206,`
        `),l(),e(207,`

      `),l(),e(208,`
    `),l(),e(209,`
  `),l(),e(210,`
`),l()),r&2){let p,u,f,C,b,I,F,E,S,T,M,de,D,V,ue,G,j,pe,$,W,se,U,z,_e,K,Y,J;a("ngIf",t.mProgress()),m(9),a("formGroup",t.itemForm),m(17),a("ngClass",_(36,ee,((p=t.itemForm.get("processing_method_id"))==null?null:p.invalid)&&(((p=t.itemForm.get("processing_method_id"))==null?null:p.dirty)||((p=t.itemForm.get("processing_method_id"))==null?null:p.touched)))),m(5),a("ngForOf",t.mProcessingMethods),m(3),a("ngIf",((u=t.itemForm.get("processing_method_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("processing_method_id"))==null?null:u.dirty)||((u=t.itemForm.get("processing_method_id"))==null?null:u.touched))),m(11),a("ngClass",_(38,ee,((f=t.itemForm.get("processing_type_id"))==null?null:f.invalid)&&(((f=t.itemForm.get("processing_type_id"))==null?null:f.dirty)||((f=t.itemForm.get("processing_type_id"))==null?null:f.touched)))),m(5),a("ngForOf",t.mProcessingTypes),m(3),a("ngIf",((C=t.itemForm.get("processing_type_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("processing_type_id"))==null?null:C.dirty)||((C=t.itemForm.get("processing_type_id"))==null?null:C.touched))),m(57),a("ngClass",_(40,ee,((b=t.itemForm.get("parchment_1"))==null?null:b.invalid)&&(((b=t.itemForm.get("parchment_1"))==null?null:b.dirty)||((b=t.itemForm.get("parchment_1"))==null?null:b.touched))))("readonly",((I=t.itemForm.get("processing_type_id"))==null?null:I.value)==2),m(2),a("ngIf",((F=t.itemForm.get("parchment_1"))==null?null:F.invalid)&&(((F=t.itemForm.get("parchment_1"))==null?null:F.dirty)||((F=t.itemForm.get("parchment_1"))==null?null:F.touched))),m(5),a("ngClass",_(42,ee,((E=t.itemForm.get("parchment_2"))==null?null:E.invalid)&&(((E=t.itemForm.get("parchment_2"))==null?null:E.dirty)||((E=t.itemForm.get("parchment_2"))==null?null:E.touched))))("readonly",((S=t.itemForm.get("processing_type_id"))==null?null:S.value)==2),m(2),a("ngIf",((T=t.itemForm.get("parchment_2"))==null?null:T.invalid)&&(((T=t.itemForm.get("parchment_2"))==null?null:T.dirty)||((T=t.itemForm.get("parchment_2"))==null?null:T.touched))),m(5),a("ngClass",_(44,ee,((M=t.itemForm.get("parchment_3"))==null?null:M.invalid)&&(((M=t.itemForm.get("parchment_3"))==null?null:M.dirty)||((M=t.itemForm.get("parchment_3"))==null?null:M.touched))))("readonly",((de=t.itemForm.get("processing_type_id"))==null?null:de.value)==2),m(2),a("ngIf",((D=t.itemForm.get("parchment_3"))==null?null:D.invalid)&&(((D=t.itemForm.get("parchment_3"))==null?null:D.dirty)||((D=t.itemForm.get("parchment_3"))==null?null:D.touched))),m(5),a("ngClass",_(46,ee,((V=t.itemForm.get("parchment_light"))==null?null:V.invalid)&&(((V=t.itemForm.get("parchment_light"))==null?null:V.dirty)||((V=t.itemForm.get("parchment_light"))==null?null:V.touched))))("readonly",((ue=t.itemForm.get("processing_type_id"))==null?null:ue.value)==2),m(2),a("ngIf",((G=t.itemForm.get("parchment_light"))==null?null:G.invalid)&&(((G=t.itemForm.get("parchment_light"))==null?null:G.dirty)||((G=t.itemForm.get("parchment_light"))==null?null:G.touched))),m(5),a("ngClass",_(48,ee,((j=t.itemForm.get("naturals"))==null?null:j.invalid)&&(((j=t.itemForm.get("naturals"))==null?null:j.dirty)||((j=t.itemForm.get("naturals"))==null?null:j.touched))))("readonly",((pe=t.itemForm.get("processing_type_id"))==null?null:pe.value)!=2),m(2),a("ngIf",(($=t.itemForm.get("naturals"))==null?null:$.invalid)&&((($=t.itemForm.get("naturals"))==null?null:$.dirty)||(($=t.itemForm.get("naturals"))==null?null:$.touched))),m(5),a("ngClass",_(50,ee,((W=t.itemForm.get("mbuni"))==null?null:W.invalid)&&(((W=t.itemForm.get("mbuni"))==null?null:W.dirty)||((W=t.itemForm.get("mbuni"))==null?null:W.touched))))("readonly",((se=t.itemForm.get("processing_type_id"))==null?null:se.value)==2),m(2),a("ngIf",((U=t.itemForm.get("mbuni"))==null?null:U.invalid)&&(((U=t.itemForm.get("mbuni"))==null?null:U.dirty)||((U=t.itemForm.get("mbuni"))==null?null:U.touched))),m(5),a("ngClass",_(52,ee,((z=t.itemForm.get("clean_coffee"))==null?null:z.invalid)&&(((z=t.itemForm.get("clean_coffee"))==null?null:z.dirty)||((z=t.itemForm.get("clean_coffee"))==null?null:z.touched))))("readonly",((_e=t.itemForm.get("processing_type_id"))==null?null:_e.value)==2),m(2),a("ngIf",((K=t.itemForm.get("clean_coffee"))==null?null:K.invalid)&&(((K=t.itemForm.get("clean_coffee"))==null?null:K.dirty)||((K=t.itemForm.get("clean_coffee"))==null?null:K.touched))),m(5),a("ngClass",_(54,ee,((Y=t.itemForm.get("total_processed_coffee"))==null?null:Y.invalid)&&(((Y=t.itemForm.get("total_processed_coffee"))==null?null:Y.dirty)||((Y=t.itemForm.get("total_processed_coffee"))==null?null:Y.touched)))),m(2),a("ngIf",((J=t.itemForm.get("total_processed_coffee"))==null?null:J.invalid)&&(((J=t.itemForm.get("total_processed_coffee"))==null?null:J.dirty)||((J=t.itemForm.get("total_processed_coffee"))==null?null:J.touched))),m(16),a("ngClass",_(56,ee,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),a("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(11),a("ngClass",_(58,ee,t.itemForm.get("processed_at").invalid&&(t.itemForm.get("processed_at").dirty||t.itemForm.get("processed_at").touched))),m(2),a("ngIf",t.itemForm.get("processed_at").invalid&&(t.itemForm.get("processed_at").dirty||t.itemForm.get("processed_at").touched)),m(11),a("disabled",t.itemForm.invalid)}},dependencies:[te,X,A,Z,R,H,P,k,L,oe,xe,ye,ie,fe,ve,le,re,ae,me],encapsulation:2})}};function um(n,o){n&1&&x(0,"app-progress")}function pm(n,o){if(n&1&&(i(0,"div",9),e(1),l()),n&2){let r=s();m(),h(r.item.traceability_mark)}}function sm(n,o){if(n&1&&(i(0,"div",9),e(1),l()),n&2){let r=s();m(),h(r.item.user==null?null:r.item.user.name)}}function _m(n,o){if(n&1&&(i(0,"div",9),e(1),l()),n&2){let r=s();m(),Q("",r.item.batch==null?null:r.item.batch.input_weight," kg")}}function cm(n,o){if(n&1&&(i(0,"div",9),e(1),l()),n&2){let r=s();m(),h(r.item.stage==null?null:r.item.stage.alias)}}function gm(n,o){n&1&&(i(0,"div"),e(1,`
                  `),x(2,"app-processing"),e(3,`
                `),l())}function fm(n,o){n&1&&(i(0,"div"),e(1,`
                  `),x(2,"app-milling"),e(3,`
                `),l())}var wn=class n{constructor(o,r,t){this.mCoffeeOperationService=o;this.mToastrService=r;this.route=t;this.mProgress=N(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeeOperationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(r){return new(r||n)(y(O),y(B),y(ne))}}static{this.\u0275cmp=w({type:n,selectors:[["app-process"]],standalone:!1,decls:72,vars:7,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"text-muted"]],template:function(r,t){r&1&&(d(0,um,1,0,"app-progress",0),i(1,"c-row"),e(2,`
  `),i(3,"c-col",1),e(4,`
    `),i(5,"c-card",2),e(6,`
      `),i(7,"c-card-body"),e(8,`

        `),i(9,"div"),e(10,`
          `),i(11,"div",3),e(12,`
            `),i(13,"div",4),e(14,`
              `),i(15,"div",5),e(16,`
                `),i(17,"label",6),e(18,"Traceability Mark:"),l(),e(19,`
                `),d(20,pm,2,1,"div",7),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),i(24,"div",4),e(25,`
              `),i(26,"div",5),e(27,`
                `),i(28,"label",6),e(29,"Grower:"),l(),e(30,`
                `),d(31,sm,2,1,"div",7),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),i(35,"div",4),e(36,`
              `),i(37,"div",5),e(38,`
                `),i(39,"label",6),e(40,"Weight:"),l(),e(41,`
                `),d(42,_m,2,1,"div",7),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),i(46,"div",4),e(47,`
              `),i(48,"div",5),e(49,`
                `),i(50,"label",6),e(51,"Stage:"),l(),e(52,`
                `),d(53,cm,2,1,"div",7),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),i(57,"div",8),e(58,`
              `),i(59,"section",5),e(60,`
                `),d(61,gm,4,0,"div",0),e(62,`
                `),d(63,fm,4,0,"div",0),e(64,`
              `),l(),e(65,`
            `),l(),e(66,`
          `),l(),e(67,`
        `),l(),e(68,`

      `),l(),e(69,`
    `),l(),e(70,`
  `),l(),e(71,`
`),l()),r&2&&(a("ngIf",t.mProgress()),m(20),a("ngIf",t.item.traceability_mark),m(11),a("ngIf",t.item.user),m(11),a("ngIf",t.item.batch==null?null:t.item.batch.input_weight),m(11),a("ngIf",t.item.stage),m(8),a("ngIf",t.item.stage_id==2),m(2),a("ngIf",t.item.stage_id==4))},dependencies:[A,R,H,P,k,L,In,Nn],encapsulation:2})}};var vm=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:Tn,data:{title:"Coffee Operations"}},{path:"create",component:bn,data:{title:"Coffee Operations / Create"}},{path:"edit/:id",component:En,data:{title:"Coffee Operations / Edit"}},{path:"show/:id",component:Mn,data:{title:"Coffee Operations / Show"}},{path:"process/:id",component:wn,data:{title:"Coffee Operations / Process"}}],qn=class n{static{this.\u0275fac=function(r){return new(r||n)}}static{this.\u0275mod=vn({type:n})}static{this.\u0275inj=fn({imports:[Sn,An.forChild(vm),An]})}};var ii=class n{static{this.\u0275fac=function(r){return new(r||n)}}static{this.\u0275mod=vn({type:n})}static{this.\u0275inj=fn({imports:[Sn,qn,Qn,Gn,$n,Wn,Un,zn,Jn,ei,Vn]})}};export{ii as CoffeeOperationModule};
