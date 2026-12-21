import{a as R}from"./chunk-4Y2RRTHF.js";import{a as en}from"./chunk-D5MIKHAE.js";import{b as ae,c as g,d as U,e as z,f as Vi,g as Ui,h as K,i as ke,j as zi,k as J,l as Y,m as te,n as ie,o as ne,p as Z,q as Ki}from"./chunk-Z54Z24M2.js";import{a as H}from"./chunk-C7Q3AUQ5.js";import{c as Ge,e as L}from"./chunk-6L4C3RMD.js";import{$ as qi,Ca as Di,Da as Oi,Ea as Gi,G as Si,Ja as ji,M as Ai,R as ki,X as A,Y as k,_ as Wi,c as G,d as j,e as B,f as Ni,g as Oe,h as Bi,ia as Li,j as ai,ka as W,la as q,na as Hi,ta as Ri,v as V,x as X,y as O}from"./chunk-LJGUVRCI.js";import{Cb as d,Cc as Pi,Db as n,Dc as Me,Eb as l,Ec as Ee,Fb as F,Hc as ii,Jb as $t,Kb as ei,Na as Ei,Ob as Fe,Sa as m,Sb as b,T as li,Ub as p,aa as $,ab as y,ba as ee,cc as Zt,fb as N,gb as ri,hc as e,ic as S,jc as oe,kc as Ce,lb as s,lc as c,ma as P,mc as f,nc as h,rc as M,sc as ti,tc as oi,vc as Ti,wc as u,xc as wi,zc as Ii}from"./chunk-XTMRHOEK.js";import{e as $i}from"./chunk-2WH2EVR6.js";var ni=r=>({"is-invalid":r}),tn=(r,o)=>i=>{let t=$(o).$implicit;return ee(i.id===t.id)};function nn(r,o){r&1&&F(0,"app-progress")}function ln(r,o){if(r&1&&(n(0,"option",26),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function rn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function on(r,o){if(r&1&&(n(0,"div",27),e(1,`
                  `),s(2,rn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("grower_id"))==null||i.errors==null?null:i.errors.required)}}function an(r,o){if(r&1&&(n(0,"option",26),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function mn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function dn(r,o){if(r&1&&(n(0,"div",27),e(1,`
                  `),s(2,mn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("factory_id"))==null||i.errors==null?null:i.errors.required)}}function sn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function _n(r,o){if(r&1&&(n(0,"div",27),e(1,`
                  `),s(2,sn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("aggregation_type_id"))==null||i.errors==null?null:i.errors.required)}}function pn(r,o){if(r&1){let i=Fe();n(0,"div",30),e(1,`
                    `),n(2,"input",31),b("change",function(_){let a=$(i).$implicit,v=p(2);return ee(v.onDeliveryChange(a,_))}),l(),e(3,`
                    `),n(4,"label",32),e(5),Me(6,"date"),n(7,"span",33),e(8),l()(),e(9,`
                  `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","delivery_"+i.id)("checked",t.mSelectedDeliveries.includes(i.id)),m(2),d("for","delivery_"+i.id),m(),oe("",Ee(6,6,i.delivery_date)," "),m(3),Ce("(",i.delivery_number,"/",i.coffee_form==null?null:i.coffee_form.name,")")}}function un(r,o){if(r&1&&(n(0,"div",14),e(1,`
              `),n(2,"div",6),e(3,`
                `),n(4,"label",15),e(5,"Deliveries:"),l(),e(6,`
                `),n(7,"div",28),e(8,`
                  `),s(9,pn,10,8,"div",29),e(10,`
                `),l(),e(11,`
              `),l(),e(12,`
            `),l()),r&2){let i=p();m(9),d("ngForOf",i.mDeliveries)}}function gn(r,o){if(r&1&&(n(0,"span",33),e(1),l()),r&2){let i=p().$implicit;m(),Ce("(",i.batch_number,"/",i.coffee_form==null?null:i.coffee_form.name,")")}}function cn(r,o){if(r&1){let i=Fe();n(0,"div",30),e(1,`
                    `),n(2,"input",31),b("change",function(_){let a=$(i).$implicit,v=p(2);return ee(v.onBatchChange(a,_))}),l(),e(3,`
                    `),n(4,"label",32),e(5),Me(6,"date"),s(7,gn,2,2,"span",34),l(),e(8,`
                  `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","batch_"+i.id)("checked",t.mSelectedBatches.some(oi(5,tn,o))),m(2),d("for","batch_"+i.id),m(),oe("",Ee(6,6,i.created_at)," "),m(2),d("ngIf",i.coffee_form)}}function fn(r,o){if(r&1&&(n(0,"div",14),e(1,`
              `),n(2,"div",6),e(3,`
                `),n(4,"label",15),e(5,"Batches:"),l(),e(6,`
                `),n(7,"div",28),e(8,`
                  `),s(9,cn,9,8,"div",29),e(10,`
                `),l(),e(11,`
              `),l(),e(12,`
            `),l()),r&2){let i=p();m(9),d("ngForOf",i.mBatches)}}function hn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function vn(r,o){if(r&1&&(n(0,"div",27),e(1,`
                  `),s(2,hn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("input_weight").errors)==null?null:i.required)}}var mi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.mAppContextService=t;this.router=_;this.fb=a;this.mProgress=P(!1);this.mSelectedDeliveries=[];this.mSelectedBatches=[];this.itemForm=this.fb.group({grower_id:["",g.required],factory_id:["",g.required],aggregation_type_id:["",g.required],deliveries:[[]],batches:[[]],coffee_form_id:["",g.nullValidator],input_weight:["",g.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){this.mProgress.set(!0),o.deliveries=this.mSelectedDeliveries,o.batches=this.mSelectedBatches,this.mTraceabilityService.createItem(o).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mGrowers=o.data.growers,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onGrowerChange(o){this.mProgress.set(!0),this.mTraceabilityService.filterFactories(o).subscribe({next:i=>{i&&(this.mFactories=i.data.factories,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onFactoryAggregationChange(o,i){if(o==""||i=="")return;let t={factory_id:o,aggregation_type_id:i};this.mProgress.set(!0),this.mTraceabilityService.filterDeliveriesAndBatches(t).subscribe({next:_=>{_&&(this.mDeliveries=_.data.coffee_deliveries,this.mBatches=_.data.coffee_batches,this.mProgress.set(!1))},error:_=>{_.error.message&&this.mToastrService.warning(_.error.message),this.mProgress.set(!1)}})}onDeliveryChange(o,i){if(i.target.checked){if(this.mSelectedDeliveries.some(v=>String(v.coffee_form_id)!==String(o.coffee_form_id))){this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedDeliveries[0].coffee_form?.name}`),i.target.checked=!1;return}this.mSelectedDeliveries.some(v=>v.id===o.id)||this.mSelectedDeliveries.push(o)}else this.mSelectedDeliveries=this.mSelectedDeliveries.filter(a=>a.id!==o.id);this.itemForm.patchValue({delivery_id:this.mSelectedDeliveries.map(a=>a.id),coffee_form_id:this.mSelectedDeliveries[0].coffee_form?.id});let _=this.mSelectedDeliveries.reduce((a,v)=>a+Number(v.weight||0),0);this.itemForm.patchValue({input_weight:_})}onBatchChange(o,i){if(i.target.checked){if(this.mSelectedBatches.some(v=>String(v.coffee_form_id)!==String(o.coffee_form_id))){this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedBatches[0].coffee_form?.name}`),i.target.checked=!1;return}this.mSelectedBatches.some(v=>v.id===o.id)||this.mSelectedBatches.push(o)}else this.mSelectedBatches=this.mSelectedBatches.filter(a=>a.id!==o.id);this.itemForm.patchValue({batch_id:this.mSelectedBatches.map(a=>a.id),coffee_form_id:this.mSelectedBatches[0].coffee_form?.id});let _=this.mSelectedBatches.reduce((a,v)=>a+Number(v.input_weight||0),0);this.itemForm.patchValue({input_weight:_})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(Ge),y(X),y(Z))}}static{this.\u0275cmp=N({type:r,selectors:[["app-create"]],standalone:!1,decls:111,vars:26,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","grower_id",1,"col-form-label","required"],["formControlName","grower_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","factory_id",1,"col-form-label","required"],["formControlName","factory_id","type","text",1,"form-control",3,"change","ngClass"],[1,"col-md-12"],[1,"col-form-label","required"],[1,"form-check","form-check-inline"],["formControlName","aggregation_type_id","type","radio","value","1",1,"form-check-input",3,"change","ngClass"],["for","inlineRadio1",1,"form-check-label"],["formControlName","aggregation_type_id","type","radio","value","2",1,"form-check-input",3,"change","ngClass"],["class","col-md-12",4,"ngIf"],["for","input_weight",1,"col-form-label","required"],["formControlName","input_weight","type","number","readonly","",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],[1,"text-muted"],["class","text-muted",4,"ngIf"]],template:function(i,t){if(i&1&&(s(0,nn,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Grower:"),l(),e(19,`
                `),n(20,"select",8),b("change",function(){let a;return t.onGrowerChange((a=t.itemForm.get("grower_id"))==null?null:a.value)}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select grower ---"),l(),e(24,`
                  `),s(25,ln,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,on,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Factory:"),l(),e(38,`
                `),n(39,"select",13),b("change",function(){let a;return t.onFactoryAggregationChange((a=t.itemForm.get("factory_id"))==null?null:a.value,(a=t.itemForm.get("aggregation_type_id"))==null?null:a.value)}),e(40,`
                  `),n(41,"option",9),e(42,"--- Select factory ---"),l(),e(43,`
                  `),s(44,an,2,3,"option",10),e(45,`
                `),l(),e(46,`
                `),s(47,dn,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`
            `),n(51,"div",14),e(52,`
              `),n(53,"div",6),e(54,`
                `),n(55,"label",15),e(56,"Aggregation:"),l(),e(57," "),F(58,"br"),e(59,`
                `),n(60,"div",16),e(61,`
                  `),n(62,"input",17),b("change",function(){let a;return t.onFactoryAggregationChange((a=t.itemForm.get("factory_id"))==null?null:a.value,(a=t.itemForm.get("aggregation_type_id"))==null?null:a.value)}),l(),e(63,`
                  `),n(64,"label",18),e(65,"Deliveries"),l(),e(66,`
                `),l(),e(67,`
                `),n(68,"div",16),e(69,`
                  `),n(70,"input",19),b("change",function(){let a;return t.onFactoryAggregationChange((a=t.itemForm.get("factory_id"))==null?null:a.value,(a=t.itemForm.get("aggregation_type_id"))==null?null:a.value)}),l(),e(71,`
                  `),n(72,"label",18),e(73,"Batches"),l(),e(74,`
                `),l(),e(75,`
                `),s(76,_n,4,1,"div",11),e(77,`
              `),l(),e(78,`
            `),l(),e(79,`
            `),s(80,un,13,1,"div",20),e(81,`
            `),s(82,fn,13,1,"div",20),e(83,`
            `),n(84,"div",14),e(85,`
              `),n(86,"div",6),e(87,`
                `),n(88,"label",21),e(89,"Total Weight (Kg):"),l(),e(90,`
                `),F(91,"input",22),e(92,`
                `),s(93,vn,4,1,"div",11),e(94,`
              `),l(),e(95,`
            `),l(),e(96,`
          `),l(),e(97,`

          `),n(98,"div",23),e(99,`
            `),n(100,"button",24),e(101,"Cancel"),l(),e(102,`
            `),n(103,"button",25),e(104,"Submit"),l(),e(105,`
          `),l(),e(106,`

        `),l(),e(107,`

      `),l(),e(108,`
    `),l(),e(109,`
  `),l(),e(110,`
`),l()),i&2){let _,a,v,C,E,T,w,D,Q;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(16,ni,((_=t.itemForm.get("grower_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("grower_id"))==null?null:_.dirty)||((_=t.itemForm.get("grower_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mGrowers),m(3),d("ngIf",((a=t.itemForm.get("grower_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("grower_id"))==null?null:a.dirty)||((a=t.itemForm.get("grower_id"))==null?null:a.touched))),m(11),d("ngClass",u(18,ni,((v=t.itemForm.get("factory_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("factory_id"))==null?null:v.dirty)||((v=t.itemForm.get("factory_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mFactories),m(3),d("ngIf",((C=t.itemForm.get("factory_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("factory_id"))==null?null:C.dirty)||((C=t.itemForm.get("factory_id"))==null?null:C.touched))),m(15),d("ngClass",u(20,ni,((E=t.itemForm.get("aggregation_type_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("aggregation_type_id"))==null?null:E.dirty)||((E=t.itemForm.get("aggregation_type_id"))==null?null:E.touched)))),m(8),d("ngClass",u(22,ni,((T=t.itemForm.get("aggregation_type_id"))==null?null:T.invalid)&&(((T=t.itemForm.get("aggregation_type_id"))==null?null:T.dirty)||((T=t.itemForm.get("aggregation_type_id"))==null?null:T.touched)))),m(6),d("ngIf",((w=t.itemForm.get("aggregation_type_id"))==null?null:w.invalid)&&(((w=t.itemForm.get("aggregation_type_id"))==null?null:w.dirty)||((w=t.itemForm.get("aggregation_type_id"))==null?null:w.touched))),m(4),d("ngIf",((D=t.itemForm.get("aggregation_type_id"))==null?null:D.value)==1),m(2),d("ngIf",((Q=t.itemForm.get("aggregation_type_id"))==null?null:Q.value)!=1),m(9),d("ngClass",u(24,ni,t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched))),m(2),d("ngIf",t.itemForm.get("input_weight").invalid&&(t.itemForm.get("input_weight").dirty||t.itemForm.get("input_weight").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,ae,ke,te,zi,U,z,Y,J,Oe],encapsulation:2})}};var Mi=r=>({"is-invalid":r});function yn(r,o){r&1&&F(0,"app-progress")}function bn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function xn(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),s(2,bn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("id").errors)==null?null:i.required)}}function Cn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Sn(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),s(2,Cn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("name").errors)==null?null:i.required)}}function Fn(r,o){if(r&1&&(n(0,"option",20),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Mn(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function En(r,o){if(r&1&&(n(0,"div",19),e(1,`
                  `),s(2,Mn,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("type_id"))==null||i.errors==null?null:i.errors.required)}}var di=class r{constructor(o,i,t,_,a,v){this.mTraceabilityService=o;this.mToastrService=i;this.mAppContextService=t;this.router=_;this.fb=a;this.route=v;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({id:["",g.required],name:["",g.required],type_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let i={id:this.item.id,name:o.name,type_id:o.type_id};this.mProgress.set(!0),this.mTraceabilityService.updateItem(i).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mRoleTypes=o.data.role_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(Ge),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-edit"]],standalone:!1,decls:72,vars:19,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","id",1,"col-form-label","required"],["formControlName","id","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","name",1,"col-form-label","required"],["formControlName","name","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","type_id",1,"col-form-label","required"],["formControlName","type_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"],[3,"value"]],template:function(i,t){if(i&1&&(s(0,yn,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`

          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Id:"),l(),e(19,`
                `),n(20,"input",8),h("ngModelChange",function(a){return f(t.item.id,a)||(t.item.id=a),a}),l(),e(21,`
                `),s(22,xn,4,1,"div",9),e(23,`
              `),l(),e(24,`
            `),l(),e(25,`
            `),n(26,"div",5),e(27,`
              `),n(28,"div",6),e(29,`
                `),n(30,"label",10),e(31,"Name:"),l(),e(32,`
                `),n(33,"input",11),h("ngModelChange",function(a){return f(t.item.name,a)||(t.item.name=a),a}),l(),e(34,`
                `),s(35,Sn,4,1,"div",9),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
            `),n(39,"div",5),e(40,`
              `),n(41,"div",6),e(42,`
                `),n(43,"label",12),e(44,"Type:"),l(),e(45,`
                `),n(46,"select",13),h("ngModelChange",function(a){return f(t.item.type_id,a)||(t.item.type_id=a),a}),e(47,`
                  `),n(48,"option",14),e(49,"--- Select type ---"),l(),e(50,`
                  `),s(51,Fn,2,3,"option",15),e(52,`
                `),l(),e(53,`
                `),s(54,En,4,1,"div",9),e(55,`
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
`),l()),i&2){let _,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.id),d("ngClass",u(13,Mi,t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched))),m(2),d("ngIf",t.itemForm.get("id").invalid&&(t.itemForm.get("id").dirty||t.itemForm.get("id").touched)),m(11),c("ngModel",t.item.name),d("ngClass",u(15,Mi,t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched))),m(2),d("ngIf",t.itemForm.get("name").invalid&&(t.itemForm.get("name").dirty||t.itemForm.get("name").touched)),m(11),c("ngModel",t.item.type_id),d("ngClass",u(17,Mi,((_=t.itemForm.get("type_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("type_id"))==null?null:_.dirty)||((_=t.itemForm.get("type_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mRoleTypes),m(3),d("ngIf",((a=t.itemForm.get("type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("type_id"))==null?null:a.dirty)||((a=t.itemForm.get("type_id"))==null?null:a.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,ae,ke,te,U,z,Y,J],encapsulation:2})}};var Ji=$i(en());var Tn=r=>({"is-invalid":r}),wn=(r,o,i,t,_)=>({"chip-dark":r,"chip-success":o,"chip-info":i,"chip-secondary":t,"chip-warning":_}),In=(r,o,i,t,_,a,v,C)=>({"bg-primary":r,"bg-secondary":o,"bg-dark":i,"bg-danger":t,"bg-light text-dark":_,"bg-info":a,"bg-warning":v,"bg-success":C}),Pn=()=>[1],Nn=(r,o)=>({active:r,disabled:o});function Bn(r,o){r&1&&F(0,"app-progress")}function An(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function kn(r,o){if(r&1&&(n(0,"div",16),e(1,`
                  `),s(2,An,2,0,"div",1),e(3,`
                `),l()),r&2){let i=p();m(2),d("ngIf",i.search_term.errors==null?null:i.search_term.errors.required)}}function Wn(r,o){if(r&1){let i=Fe();n(0,"button",31),b("click",function(){$(i);let _=p().$implicit,a=p(2);return ee(a.onDelete(_))}),F(1,"i",32),l()}}function qn(r,o){if(r&1&&(n(0,"tr"),e(1,`
                `),n(2,"td"),e(3),Me(4,"number"),l(),e(5,`
                `),n(6,"td")(7,"a",22),e(8),l()(),e(9,`
                `),n(10,"td")(11,"span",23),e(12),l()(),e(13,`
                `),n(14,"td"),e(15),l(),e(16,`
                `),e(17,`
                `),n(18,"td")(19,"span",24),e(20),l()(),e(21,`
                `),n(22,"td"),e(23),Me(24,"date"),l(),e(25,`
                `),n(26,"td"),e(27,`
                  `),n(28,"div",25),e(29,`
                    `),n(30,"button",26),F(31,"i",27),l(),e(32,`
                    `),n(33,"button",28),e(34," "),F(35,"i",29),l(),e(36,`
                    `),s(37,Wn,2,0,"button",30),e(38,`
                  `),l(),e(39,`
                `),l(),e(40,`
              `),l()),r&2){let i=o.$implicit,t=o.index,_=p(2);m(3),oe("",Ee(4,17,_.mPageFrom+t),"."),m(4),d("routerLink",ti("/traceabilities/show/",i.id)),m(),S(i.traceability_mark),m(3),d("ngClass",Ii(21,wn,i.stage_id==1,i.stage_id==2,i.stage_id==3,i.stage_id==4,i.stage_id==5)),m(),S(i.stage==null?null:i.stage.name),m(3),S(i.grower==null?null:i.grower.name),m(4),d("routerLink",ti("/traceabilities/process/",i.id))("ngClass",Pi(27,In,i.status_id==1,i.status_id==2,i.status_id==3,i.status_id==4,i.status_id==5,i.status_id==6,i.status_id==7,i.status_id==8)),m(),S(i==null||i.status==null?null:i.status.alias),m(3),S(Ee(24,19,i.created_at)),m(7),d("routerLink",ti("/traceabilities/show/",i.id)),m(3),d("routerLink",ti("/traceabilities/edit/",i.id)),m(4),d("ngIf",_.mAppContextService.hasRoles(Ti(36,Pn)))}}function Ln(r,o){if(r&1&&(n(0,"div",17),e(1,`
          `),n(2,"table",18),e(3,`
            `),n(4,"thead",19),e(5,`
              `),n(6,"tr"),e(7,`
                `),n(8,"th",20),e(9,"#"),l(),e(10,`
                `),n(11,"th",20),e(12,"Traceability Mark"),l(),e(13,`
                `),n(14,"th",20),e(15,"Stage"),l(),e(16,`
                `),n(17,"th",20),e(18,"Grower"),l(),e(19,`
                `),e(20,`
                `),n(21,"th",20),e(22,"Status"),l(),e(23,`
                `),n(24,"th",20),e(25,"Created"),l(),e(26,`
                `),n(27,"th",20),e(28,"Action"),l(),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"tbody"),e(33,`
              `),s(34,qn,41,37,"tr",21),e(35,`
            `),l(),e(36,`
          `),l(),e(37,`
        `),l()),r&2){let i=p();m(34),d("ngForOf",i.mTransactions)}}function Hn(r,o){if(r&1){let i=Fe();n(0,"li",35),e(1,`
              `),n(2,"a",36),b("click",function(){let _=$(i).$implicit,a=p(2);return ee(a.onChangePage(_.url))}),l(),e(3,`
            `),l()}if(r&2){let i=o.$implicit;d("ngClass",wi(2,Nn,i.active,!i.url)),m(2),d("innerHTML",i.label,Ei)}}function Rn(r,o){if(r&1&&(n(0,"div"),e(1,`
          `),n(2,"ul",33),e(3,`
            `),s(4,Hn,4,5,"li",34),e(5,`
          `),l(),e(6,`
        `),l()),r&2){let i=p();m(4),d("ngForOf",i.links)}}function Dn(r,o){r&1&&(e(0,`
          `),n(1,"p",37),e(2,"No items"),l(),e(3,`
        `))}var si=class r{constructor(o,i,t){this.mTraceabilityService=o;this.mToastrService=i;this.mAppContextService=t;this.mTransactions={};this.links=[];this.mProgress=P(!1)}ngOnInit(){this.index(),this.search_term=new Ui("",g.required),this.itemForm=new Vi({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mTraceabilityService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mTransactions=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mTraceabilityService.paginateItems(o).subscribe({next:i=>{i&&(this.mPageFrom=i.from,this.mTransactions=i.data,this.links=i.links,this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onDelete(o){Ji.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.traceability_mark+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mTraceabilityService.deleteItem(o).subscribe({next:_=>{_&&(this.mTransactions=this.mTransactions.filter(a=>a.id!==o.id),this.mToastrService.warning(_.message),this.mProgress.set(!1))},error:_=>{_.error.message&&this.mToastrService.warning(_.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.searchItems(o).subscribe({next:i=>{i&&(this.mTransactions=i.salutations,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mTraceabilityService.searchItems(o).subscribe({next:i=>{i&&(this.mTransactions=i.data,this.mToastrService.success(i.message),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(Ge))}}static{this.\u0275cmp=N({type:r,selectors:[["app-index"]],standalone:!1,decls:54,vars:10,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/traceabilities/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm",3,"disabled"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"chip","chip-sm",3,"ngClass"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(i,t){if(i&1&&(s(0,Bn,1,0,"app-progress",1),n(1,"c-row"),e(2,`
  `),n(3,"c-col",2),e(4,`
    `),n(5,"c-card",3),e(6,`
      `),n(7,"c-card-header"),e(8,`
        `),n(9,"div",4),e(10,`
          `),n(11,"div",5),e(12,`
            `),n(13,"a",6),e(14,`
              `),F(15,"i",7),e(16,` Add
            `),l(),e(17,`
          `),l(),e(18,`
          `),n(19,"div"),e(20,`
            `),n(21,"form",8),b("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),e(22,`
              `),n(23,"div",9),e(24,`
                `),F(25,"input",10),e(26,`
                `),n(27,"div",11),e(28,`
                  `),n(29,"button",12),e(30,`
                    `),F(31,"i",13),e(32,`
                  `),l(),e(33,`
                `),l(),e(34,`
                `),s(35,kn,4,1,"div",14),e(36,`
              `),l(),e(37,`
            `),l(),e(38,`
          `),l(),e(39,`
        `),l(),e(40,`
      `),l(),e(41,`
      `),n(42,"c-card-body"),e(43,`

        `),s(44,Ln,38,1,"div",15),e(45,`

        `),s(46,Rn,7,1,"div",1),e(47,`

        `),s(48,Dn,4,0,"ng-template",null,0,ii),e(50,`

      `),l(),e(51,`
    `),l(),e(52,`
  `),l(),e(53,`
`),l()),i&2){let _=Zt(49);d("ngIf",t.mProgress()),m(21),d("formGroup",t.itemForm),m(4),d("ngClass",u(8,Tn,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),m(4),d("disabled",t.itemForm.invalid),m(6),d("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),m(9),d("ngIf",t.mTransactions.length>0)("ngIfElse",_),m(2),d("ngIf",t.links)}},dependencies:[G,j,B,O,H,A,k,Wi,W,q,Oi,Di,K,ae,U,z,Y,J,Bi,Oe],encapsulation:2})}};var Yi=r=>({$implicit:r});function On(r,o){r&1&&F(0,"app-progress")}function Gn(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),S(i.item.traceability_mark)}}function jn(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),S(i.item.grower==null?null:i.item.grower.name)}}function Vn(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),S(i.item.stage==null?null:i.item.stage.name)}}function Un(r,o){if(r&1&&(n(0,"div",17),e(1),l()),r&2){let i=p();m(),oe("",i.item.input_weight," kg")}}function zn(r,o){r&1&&($t(0),e(1,`
                  `),ei())}function Kn(r,o){if(r&1&&($t(0),e(1,`
                  `),s(2,zn,2,0,"ng-container",18),e(3,`
                `),ei()),r&2){let i=o.ngIf;p();let t=Zt(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,Yi,i))}}function Jn(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),oe("Grade: ",i.grade)}}function Yn(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),Ce("",i.coffee_form==null?null:i.coffee_form.name,"  | Weight: ",i.input_weight," kg")}}function Qn(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),oe("| Moisture: ",i.moisture_content,"%")}}function Xn(r,o){if(r&1&&(n(0,"small"),e(1),l()),r&2){let i=p().$implicit;m(),Ce("Plot: ",i.plot.size," ha(",i.weight," kg)")}}function Zn(r,o){if(r&1&&(n(0,"td"),e(1,`
                                    `),n(2,"div",21),e(3),l(),e(4,`
                                    `),n(5,"div",17),e(6,`
                                      `),s(7,Xn,2,2,"small",2),e(8,`
                                    `),l(),e(9,`
                                  `),l()),r&2){let i=o.$implicit;m(3),oe(" ",i.delivery_number),m(4),d("ngIf",i.plot)}}function $n(r,o){if(r&1&&(n(0,"tr"),e(1,`
                          `),n(2,"td"),e(3,`
                            `),n(4,"table",22),e(5,`
                              `),n(6,"tbody"),e(7,`
                                `),n(8,"tr"),e(9,`
                                  `),s(10,Zn,10,2,"td",23),e(11,`
                                `),l(),e(12,`
                              `),l(),e(13,`
                            `),l(),e(14,`
                          `),l(),e(15,`
                        `),l()),r&2){let i=p().$implicit;m(10),d("ngForOf",i.deliveries)}}function el(r,o){r&1&&($t(0),e(1,`
                              `),ei())}function tl(r,o){if(r&1&&($t(0),e(1,`
                              `),s(2,el,2,0,"ng-container",18),e(3,`
                            `),ei()),r&2){let i=o.$implicit;p(3);let t=Zt(73);m(2),d("ngTemplateOutlet",t)("ngTemplateOutletContext",u(2,Yi,i))}}function il(r,o){if(r&1&&(n(0,"tr"),e(1,`
                          `),n(2,"td"),e(3,`
                            `),s(4,tl,4,4,"ng-container",23),e(5,`
                          `),l(),e(6,`
                        `),l()),r&2){let i=p().$implicit;m(4),d("ngForOf",i.parent_batches)}}function nl(r,o){if(r&1&&(e(0,`
                  `),n(1,"div",19),e(2,`
                    `),n(3,"table",20),e(4,`
                      `),n(5,"tbody"),e(6,`
                        `),e(7,`
                        `),n(8,"tr"),e(9,`
                          `),n(10,"td"),e(11,`
                            `),n(12,"div",21),e(13),l(),e(14,`
                            `),n(15,"div",17),e(16,`
                              `),s(17,Jn,2,1,"small",2),e(18,`
                              `),s(19,Yn,2,2,"small",2),e(20,`
                              `),s(21,Qn,2,1,"small",2),e(22,`
                            `),l(),e(23,`
                          `),l(),e(24,`
                        `),l(),e(25,`
                        `),e(26,`
                        `),s(27,$n,16,1,"tr",2),e(28,`
                        `),e(29,`
                        `),s(30,il,7,1,"tr",2),e(31,`
                      `),l(),e(32,`
                    `),l(),e(33,`
                  `),l(),e(34,`
                `)),r&2){let i=o.$implicit;m(13),oe(`
                              `,i.batch_number,`
                            `),m(4),d("ngIf",i.grade),m(2),d("ngIf",i.input_weight),m(2),d("ngIf",i.moisture_content),m(6),d("ngIf",i.deliveries==null?null:i.deliveries.length),m(3),d("ngIf",i.parent_batches==null?null:i.parent_batches.length)}}function ll(r,o){r&1&&(e(0,`
                  `),n(1,"p",24),e(2,"No items"),l(),e(3,`
                `))}function rl(r,o){if(r&1&&(n(0,"div",17),e(1),Me(2,"date"),l()),r&2){let i=p();m(),S(Ee(2,1,i.item.created_at))}}function ol(r,o){if(r&1&&(n(0,"div",17),e(1),Me(2,"date"),l()),r&2){let i=p();m(),S(Ee(2,1,i.item.updated_at))}}var _i=class r{constructor(o,i,t,_){this.mTraceabilityService=o;this.mToastrService=i;this.mAppContextService=t;this.route=_;this.mProgress=P(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(Ge),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-show"]],standalone:!1,decls:114,vars:9,consts:[["batchNode",""],["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"fw-bold"],[4,"ngIf","ngIfElse"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],[1,"text-muted"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"table-responsive","mb-3"],[1,"table","table-bordered","table-striped","text-center"],[1,"text-success","fw-bold"],[1,"table","table-bordered","text-center","mb-0"],[4,"ngFor","ngForOf"],[1,"p-5","text-center","text-muted"]],template:function(i,t){if(i&1&&(s(0,On,1,0,"app-progress",2),n(1,"c-row"),e(2,`
  `),n(3,"c-col",3),e(4,`
    `),n(5,"c-card",4),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div"),e(10,`
          `),n(11,"div",5),e(12,`
            `),n(13,"div",6),e(14,`
              `),n(15,"div",7),e(16,`
                `),n(17,"label",8),e(18,"Traceability Mark:"),l(),e(19,`
                `),s(20,Gn,2,1,"div",9),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),n(24,"div",6),e(25,`
              `),n(26,"div",7),e(27,`
                `),n(28,"label",8),e(29,"Grower:"),l(),e(30,`
                `),s(31,jn,2,1,"div",9),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),n(35,"div",6),e(36,`
              `),n(37,"div",7),e(38,`
                `),n(39,"label",8),e(40,"Stage:"),l(),e(41,`
                `),s(42,Vn,2,1,"div",9),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),n(46,"div",6),e(47,`
              `),n(48,"div",7),e(49,`
                `),n(50,"label",8),e(51,"Weight:"),l(),e(52,`
                `),s(53,Un,2,1,"div",9),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),e(57,`
            `),n(58,"div",10),e(59,`
              `),n(60,"fieldset",11),e(61,`
                `),n(62,"legend",12),e(63,`
                  `),n(64,"h6",13),e(65,"Traceability"),l(),e(66,`
                `),l(),e(67,`
                `),e(68,`
                `),s(69,Kn,4,4,"ng-container",14),e(70,`
                `),e(71,`
                `),s(72,nl,35,6,"ng-template",null,0,ii),e(74,`
                `),e(75,`
                `),s(76,ll,4,0,"ng-template",null,1,ii),e(78,`
              `),l(),e(79,`
            `),l(),e(80,`
            `),n(81,"div",6),e(82,`
              `),n(83,"div",7),e(84,`
                `),n(85,"label",8),e(86,"Created At:"),l(),e(87,`
                `),s(88,rl,3,3,"div",9),e(89,`
              `),l(),e(90,`
            `),l(),e(91,`
            `),n(92,"div",6),e(93,`
              `),n(94,"div",7),e(95,`
                `),n(96,"label",8),e(97,"Updated At:"),l(),e(98,`
                `),s(99,ol,3,3,"div",9),e(100,`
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
`),l()),i&2){let _=Zt(77);d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.grower),m(11),d("ngIf",t.item.stage),m(11),d("ngIf",t.item.input_weight),m(16),d("ngIf",t.item.batch)("ngIfElse",_),m(19),d("ngIf",t.item.created_at),m(11),d("ngIf",t.item.updated_at)}},dependencies:[j,B,Ni,O,H,A,k,W,q,Oe],encapsulation:2})}};var al=r=>({"is-invalid":r});function ml(r,o){r&1&&F(0,"app-progress")}function dl(r,o){if(r&1&&(n(0,"option",15),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function sl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function _l(r,o){if(r&1&&(n(0,"div",16),e(1,`
                  `),s(2,sl,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("harvest_season_id"))==null||i.errors==null?null:i.errors.required)}}var pi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({harvest_season_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.aggregationItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mCoffeeHarvestSeasons=o.data.coffee_harvest_seasons,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-aggregation"]],standalone:!1,decls:46,vars:9,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","harvest_season_id",1,"col-form-label","required"],["formControlName","harvest_season_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(s(0,ml,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Harvest Seasons:"),l(),e(19,`
                `),n(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.harvest_season_id,a)||(t.item.batch.harvest_season_id=a),a}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select season ---"),l(),e(24,`
                  `),s(25,dl,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,_l,4,1,"div",11),e(29,`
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
`),l()),i&2){let _,a;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.harvest_season_id),d("ngClass",u(7,al,((_=t.itemForm.get("harvest_season_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("harvest_season_id"))==null?null:_.dirty)||((_=t.itemForm.get("harvest_season_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mCoffeeHarvestSeasons),m(3),d("ngIf",((a=t.itemForm.get("harvest_season_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("harvest_season_id"))==null?null:a.dirty)||((a=t.itemForm.get("harvest_season_id"))==null?null:a.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,te,U,z,Y,J],encapsulation:2})}};var re=r=>({"is-invalid":r});function ul(r,o){r&1&&F(0,"app-progress")}function gl(r,o){if(r&1&&(n(0,"option",40),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function cl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function fl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                  `),s(2,cl,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("processing_method_id"))==null||i.errors==null?null:i.errors.required)}}function hl(r,o){if(r&1&&(n(0,"option",40),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function vl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function yl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                  `),s(2,vl,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("processing_type_id"))==null||i.errors==null?null:i.errors.required)}}function bl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function xl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,bl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_1"))==null||i.errors==null?null:i.errors.required)}}function Cl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Sl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,Cl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_2"))==null||i.errors==null?null:i.errors.required)}}function Fl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ml(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,Fl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_3"))==null||i.errors==null?null:i.errors.required)}}function El(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Tl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,El,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("parchment_light"))==null||i.errors==null?null:i.errors.required)}}function wl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Il(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,wl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("naturals"))==null||i.errors==null?null:i.errors.required)}}function Pl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Nl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,Pl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("mbuni"))==null||i.errors==null?null:i.errors.required)}}function Bl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Al(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,Bl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("estate_cured"))==null||i.errors==null?null:i.errors.required)}}function kl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Wl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                            `),s(2,kl,2,0,"div",0),e(3,`
                          `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_processed_coffee"))==null||i.errors==null?null:i.errors.required)}}function ql(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ll(r,o){if(r&1&&(n(0,"div",41),e(1,`
                  `),s(2,ql,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("moisture_content").errors)==null?null:i.required)}}function Hl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Rl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                    `),s(2,Hl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("fermentation_start_date"))==null||i.errors==null?null:i.errors.required)}}function Dl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ol(r,o){if(r&1&&(n(0,"div",41),e(1,`
                    `),s(2,Dl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("fermentation_end_date").errors)==null?null:i.required)}}function Gl(r,o){if(r&1){let i=Fe();n(0,"div",14),e(1,`
              `),n(2,"div",31),e(3,`
                `),n(4,"label",32),e(5,"Fermentation:"),l(),e(6,`
                `),n(7,"div",33),e(8,`
                  `),n(9,"span",34),e(10,"From"),l(),e(11,`
                  `),n(12,"input",42),h("ngModelChange",function(_){$(i);let a=p();return f(a.item.batch.fermentation_start_date,_)||(a.item.batch.fermentation_start_date=_),ee(_)}),l(),e(13,`
                  `),s(14,Rl,4,1,"div",11),e(15,`
                  `),n(16,"span",34),e(17,"To"),l(),e(18,`
                  `),n(19,"input",43),h("ngModelChange",function(_){$(i);let a=p();return f(a.item.batch.fermentation_end_date,_)||(a.item.batch.fermentation_end_date=_),ee(_)}),l(),e(20,`
                  `),s(21,Ol,4,1,"div",11),e(22,`
                `),l(),e(23,`
              `),l(),e(24,`
            `),l()}if(r&2){let i,t,_=p();m(12),c("ngModel",_.item.batch.fermentation_start_date),d("ngClass",u(6,re,((i=_.itemForm.get("fermentation_start_date"))==null?null:i.invalid)&&(((i=_.itemForm.get("fermentation_start_date"))==null?null:i.dirty)||((i=_.itemForm.get("fermentation_start_date"))==null?null:i.touched)))),m(2),d("ngIf",((t=_.itemForm.get("fermentation_start_date"))==null?null:t.invalid)&&(((t=_.itemForm.get("fermentation_start_date"))==null?null:t.dirty)||((t=_.itemForm.get("fermentation_start_date"))==null?null:t.touched))),m(5),c("ngModel",_.item.batch.fermentation_end_date),d("ngClass",u(8,re,_.itemForm.get("fermentation_end_date").invalid&&(_.itemForm.get("fermentation_end_date").dirty||_.itemForm.get("fermentation_end_date").touched))),m(2),d("ngIf",_.itemForm.get("fermentation_end_date").invalid&&(_.itemForm.get("fermentation_end_date").dirty||_.itemForm.get("fermentation_end_date").touched))}}function jl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Vl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                    `),s(2,jl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("drying_start_at"))==null||i.errors==null?null:i.errors.required)}}function Ul(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function zl(r,o){if(r&1&&(n(0,"div",41),e(1,`
                    `),s(2,Ul,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("drying_end_at").errors)==null?null:i.required)}}var ui=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({processing_method_id:["",g.required],processing_type_id:["",g.nullValidator],parchment_1:["",g.nullValidator],parchment_2:["",g.nullValidator],parchment_3:["",g.nullValidator],parchment_light:["",g.nullValidator],naturals:["",g.nullValidator],mbuni:["",g.nullValidator],estate_cured:["",g.nullValidator],total_processed_coffee:["",g.nullValidator],moisture_content:["",g.required],fermentation_start_date:["",g.nullValidator],fermentation_end_date:["",g.nullValidator],drying_start_at:["",g.nullValidator],drying_end_at:["",g.nullValidator]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.processingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mProcessingMethods=o.data.processing_methods,this.mProcessingTypes=o.data.processing_types,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onProcessingMethodChange(o){let i=o.value;this.mProgress.set(!0),this.mTraceabilityService.filterProcessingMethodTypes(i).subscribe({next:t=>{t&&(this.mProcessingTypes=t,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onProcessingTypeChange(o){let i=o.value;this.itemForm.patchValue({parchment_1:"",parchment_2:"",parchment_3:"",parchment_light:"",naturals:"",mbuni:"",estate_cured:"",total_processed_coffee:""})}onGradeChange(o){let i=["parchment_1","parchment_2","parchment_3","parchment_light","naturals","mbuni","estate_cured"],t=this.itemForm.getRawValue(),_=i.reduce((a,v)=>a+(Number(t[v])||0),0);this.itemForm.patchValue({total_processed_coffee:_})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-processing"]],standalone:!1,decls:220,vars:78,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","processing_method_id",1,"col-form-label","required"],["formControlName","processing_method_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","processing_type_id",1,"col-form-label","required"],["formControlName","processing_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","total_processed_coffee",1,"col-form-label","required"],[1,"table-responsive"],[1,"table"],["scope","col"],["scope","row"],["formControlName","parchment_1","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_2","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_3","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","parchment_light","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","naturals","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","mbuni","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","estate_cured","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass","readonly"],["formControlName","total_processed_coffee","type","number","readonly","",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","col-md-12",4,"ngIf"],[1,"mb-3"],[1,"col-form-label","required"],[1,"input-group"],[1,"input-group-text"],["formControlName","drying_start_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","drying_end_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-operations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],["formControlName","fermentation_start_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","fermentation_end_date","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"]],template:function(i,t){if(i&1&&(s(0,ul,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Processing Method:"),l(),e(19,`
                `),n(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.processing_method_id,a)||(t.item.batch.processing_method_id=a),a}),b("change",function(a){return t.onProcessingMethodChange(a.target)}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select method ---"),l(),e(24,`
                  `),s(25,gl,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,fl,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Processing Type:"),l(),e(38,`
                `),n(39,"select",13),h("ngModelChange",function(a){return f(t.item.batch.processing_type_id,a)||(t.item.batch.processing_type_id=a),a}),b("change",function(a){return t.onProcessingTypeChange(a.target)}),e(40,`
                  `),n(41,"option",9),e(42,"--- Select type ---"),l(),e(43,`
                  `),s(44,hl,2,3,"option",10),e(45,`
                `),l(),e(46,`
                `),s(47,yl,4,1,"div",11),e(48,`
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
                        `),n(87,"th",18),e(88,"Estate Cured"),l(),e(89,`
                        `),n(90,"th",18),e(91,"Total"),l(),e(92,`
                      `),l(),e(93,`
                    `),l(),e(94,`
                    `),n(95,"tbody"),e(96,`
                      `),n(97,"tr"),e(98,`
                        `),n(99,"th",19),e(100,"No. of Bags"),l(),e(101,`
                        `),n(102,"td"),e(103,`
                          `),n(104,"input",20),h("ngModelChange",function(a){return f(t.item.batch.parchment_1,a)||(t.item.batch.parchment_1=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(105,`
                          `),s(106,xl,4,1,"div",11),e(107,`
                        `),l(),e(108,`
                        `),n(109,"td"),e(110,`
                          `),n(111,"input",21),h("ngModelChange",function(a){return f(t.item.batch.parchment_2,a)||(t.item.batch.parchment_2=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(112,`
                          `),s(113,Sl,4,1,"div",11),e(114,`
                        `),l(),e(115,`
                        `),n(116,"td"),e(117,`
                          `),n(118,"input",22),h("ngModelChange",function(a){return f(t.item.batch.parchment_3,a)||(t.item.batch.parchment_3=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(119,`
                          `),s(120,Ml,4,1,"div",11),e(121,`
                        `),l(),e(122,`
                        `),n(123,"td"),e(124,`
                          `),n(125,"input",23),h("ngModelChange",function(a){return f(t.item.batch.parchment_light,a)||(t.item.batch.parchment_light=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(126,`
                          `),s(127,Tl,4,1,"div",11),e(128,`
                        `),l(),e(129,`
                        `),n(130,"td"),e(131,`
                          `),n(132,"input",24),h("ngModelChange",function(a){return f(t.item.batch.naturals,a)||(t.item.batch.naturals=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(133,`
                          `),s(134,Il,4,1,"div",11),e(135,`
                        `),l(),e(136,`
                        `),n(137,"td"),e(138,`
                          `),n(139,"input",25),h("ngModelChange",function(a){return f(t.item.batch.mbuni,a)||(t.item.batch.mbuni=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(140,`
                          `),s(141,Nl,4,1,"div",11),e(142,`
                        `),l(),e(143,`
                        `),n(144,"td"),e(145,`
                          `),n(146,"input",26),h("ngModelChange",function(a){return f(t.item.batch.estate_cured,a)||(t.item.batch.estate_cured=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(147,`
                          `),s(148,Al,4,1,"div",11),e(149,`
                        `),l(),e(150,`
                        `),n(151,"td"),e(152,`
                          `),n(153,"input",27),h("ngModelChange",function(a){return f(t.item.batch.total_processed_coffee,a)||(t.item.batch.total_processed_coffee=a),a}),b("change",function(a){return t.onGradeChange(a.target)}),l(),e(154,`
                          `),s(155,Wl,4,1,"div",11),e(156,`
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
                `),n(171,"input",29),h("ngModelChange",function(a){return f(t.item.batch.moisture_content,a)||(t.item.batch.moisture_content=a),a}),l(),e(172,`
                `),s(173,Ll,4,1,"div",11),e(174,`
              `),l(),e(175,`
            `),l(),e(176,`
            `),e(177,`
            `),s(178,Gl,25,10,"div",30),e(179,`
             `),n(180,"div",14),e(181,`
              `),n(182,"div",31),e(183,`
                `),n(184,"label",32),e(185,"Drying:"),l(),e(186,`
                `),n(187,"div",33),e(188,`
                  `),n(189,"span",34),e(190,"Start"),l(),e(191,`
                  `),n(192,"input",35),h("ngModelChange",function(a){return f(t.item.batch.drying_start_at,a)||(t.item.batch.drying_start_at=a),a}),l(),e(193,`
                  `),s(194,Vl,4,1,"div",11),e(195,`
                  `),n(196,"span",34),e(197,"End"),l(),e(198,`
                  `),n(199,"input",36),h("ngModelChange",function(a){return f(t.item.batch.drying_end_at,a)||(t.item.batch.drying_end_at=a),a}),l(),e(200,`
                  `),s(201,zl,4,1,"div",11),e(202,`
                `),l(),e(203,`
              `),l(),e(204,`
            `),l(),e(205,`
          `),l(),e(206,`
          `),n(207,"div",37),e(208,`
            `),n(209,"button",38),e(210,"Cancel"),l(),e(211,`
            `),n(212,"button",39),e(213,"Submit"),l(),e(214,`
          `),l(),e(215,`
        `),l(),e(216,`

      `),l(),e(217,`
    `),l(),e(218,`
  `),l(),e(219,`
`),l()),i&2){let _,a,v,C,E,T,w,D,Q,I,le,Se,me,de,We,se,_e,qe,pe,ue,Le,ge,ce,He,fe,he,ve,Re,ye,be;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.processing_method_id),d("ngClass",u(52,re,((_=t.itemForm.get("processing_method_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("processing_method_id"))==null?null:_.dirty)||((_=t.itemForm.get("processing_method_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mProcessingMethods),m(3),d("ngIf",((a=t.itemForm.get("processing_method_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("processing_method_id"))==null?null:a.dirty)||((a=t.itemForm.get("processing_method_id"))==null?null:a.touched))),m(11),c("ngModel",t.item.batch.processing_type_id),d("ngClass",u(54,re,((v=t.itemForm.get("processing_type_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("processing_type_id"))==null?null:v.dirty)||((v=t.itemForm.get("processing_type_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mProcessingTypes),m(3),d("ngIf",((C=t.itemForm.get("processing_type_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("processing_type_id"))==null?null:C.dirty)||((C=t.itemForm.get("processing_type_id"))==null?null:C.touched))),m(57),c("ngModel",t.item.batch.parchment_1),d("ngClass",u(56,re,((E=t.itemForm.get("parchment_1"))==null?null:E.invalid)&&(((E=t.itemForm.get("parchment_1"))==null?null:E.dirty)||((E=t.itemForm.get("parchment_1"))==null?null:E.touched))))("readonly",((T=t.itemForm.get("processing_type_id"))==null?null:T.value)==2),m(2),d("ngIf",((w=t.itemForm.get("parchment_1"))==null?null:w.invalid)&&(((w=t.itemForm.get("parchment_1"))==null?null:w.dirty)||((w=t.itemForm.get("parchment_1"))==null?null:w.touched))),m(5),c("ngModel",t.item.batch.parchment_2),d("ngClass",u(58,re,((D=t.itemForm.get("parchment_2"))==null?null:D.invalid)&&(((D=t.itemForm.get("parchment_2"))==null?null:D.dirty)||((D=t.itemForm.get("parchment_2"))==null?null:D.touched))))("readonly",((Q=t.itemForm.get("processing_type_id"))==null?null:Q.value)==2),m(2),d("ngIf",((I=t.itemForm.get("parchment_2"))==null?null:I.invalid)&&(((I=t.itemForm.get("parchment_2"))==null?null:I.dirty)||((I=t.itemForm.get("parchment_2"))==null?null:I.touched))),m(5),c("ngModel",t.item.batch.parchment_3),d("ngClass",u(60,re,((le=t.itemForm.get("parchment_3"))==null?null:le.invalid)&&(((le=t.itemForm.get("parchment_3"))==null?null:le.dirty)||((le=t.itemForm.get("parchment_3"))==null?null:le.touched))))("readonly",((Se=t.itemForm.get("processing_type_id"))==null?null:Se.value)==2),m(2),d("ngIf",((me=t.itemForm.get("parchment_3"))==null?null:me.invalid)&&(((me=t.itemForm.get("parchment_3"))==null?null:me.dirty)||((me=t.itemForm.get("parchment_3"))==null?null:me.touched))),m(5),c("ngModel",t.item.batch.parchment_light),d("ngClass",u(62,re,((de=t.itemForm.get("parchment_light"))==null?null:de.invalid)&&(((de=t.itemForm.get("parchment_light"))==null?null:de.dirty)||((de=t.itemForm.get("parchment_light"))==null?null:de.touched))))("readonly",((We=t.itemForm.get("processing_type_id"))==null?null:We.value)==2),m(2),d("ngIf",((se=t.itemForm.get("parchment_light"))==null?null:se.invalid)&&(((se=t.itemForm.get("parchment_light"))==null?null:se.dirty)||((se=t.itemForm.get("parchment_light"))==null?null:se.touched))),m(5),c("ngModel",t.item.batch.naturals),d("ngClass",u(64,re,((_e=t.itemForm.get("naturals"))==null?null:_e.invalid)&&(((_e=t.itemForm.get("naturals"))==null?null:_e.dirty)||((_e=t.itemForm.get("naturals"))==null?null:_e.touched))))("readonly",((qe=t.itemForm.get("processing_type_id"))==null?null:qe.value)!=2),m(2),d("ngIf",((pe=t.itemForm.get("naturals"))==null?null:pe.invalid)&&(((pe=t.itemForm.get("naturals"))==null?null:pe.dirty)||((pe=t.itemForm.get("naturals"))==null?null:pe.touched))),m(5),c("ngModel",t.item.batch.mbuni),d("ngClass",u(66,re,((ue=t.itemForm.get("mbuni"))==null?null:ue.invalid)&&(((ue=t.itemForm.get("mbuni"))==null?null:ue.dirty)||((ue=t.itemForm.get("mbuni"))==null?null:ue.touched))))("readonly",((Le=t.itemForm.get("processing_type_id"))==null?null:Le.value)==2),m(2),d("ngIf",((ge=t.itemForm.get("mbuni"))==null?null:ge.invalid)&&(((ge=t.itemForm.get("mbuni"))==null?null:ge.dirty)||((ge=t.itemForm.get("mbuni"))==null?null:ge.touched))),m(5),c("ngModel",t.item.batch.estate_cured),d("ngClass",u(68,re,((ce=t.itemForm.get("estate_cured"))==null?null:ce.invalid)&&(((ce=t.itemForm.get("estate_cured"))==null?null:ce.dirty)||((ce=t.itemForm.get("estate_cured"))==null?null:ce.touched))))("readonly",((He=t.itemForm.get("processing_type_id"))==null?null:He.value)==2),m(2),d("ngIf",((fe=t.itemForm.get("estate_cured"))==null?null:fe.invalid)&&(((fe=t.itemForm.get("estate_cured"))==null?null:fe.dirty)||((fe=t.itemForm.get("estate_cured"))==null?null:fe.touched))),m(5),c("ngModel",t.item.batch.total_processed_coffee),d("ngClass",u(70,re,((he=t.itemForm.get("total_processed_coffee"))==null?null:he.invalid)&&(((he=t.itemForm.get("total_processed_coffee"))==null?null:he.dirty)||((he=t.itemForm.get("total_processed_coffee"))==null?null:he.touched)))),m(2),d("ngIf",((ve=t.itemForm.get("total_processed_coffee"))==null?null:ve.invalid)&&(((ve=t.itemForm.get("total_processed_coffee"))==null?null:ve.dirty)||((ve=t.itemForm.get("total_processed_coffee"))==null?null:ve.touched))),m(16),c("ngModel",t.item.batch.moisture_content),d("ngClass",u(72,re,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),d("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(5),d("ngIf",((Re=t.itemForm.get("processing_type_id"))==null?null:Re.value)!=2),m(14),c("ngModel",t.item.batch.drying_start_at),d("ngClass",u(74,re,((ye=t.itemForm.get("drying_start_at"))==null?null:ye.invalid)&&(((ye=t.itemForm.get("drying_start_at"))==null?null:ye.dirty)||((ye=t.itemForm.get("drying_start_at"))==null?null:ye.touched)))),m(2),d("ngIf",((be=t.itemForm.get("drying_start_at"))==null?null:be.invalid)&&(((be=t.itemForm.get("drying_start_at"))==null?null:be.dirty)||((be=t.itemForm.get("drying_start_at"))==null?null:be.touched))),m(5),c("ngModel",t.item.batch.drying_end_at),d("ngClass",u(76,re,t.itemForm.get("drying_end_at").invalid&&(t.itemForm.get("drying_end_at").dirty||t.itemForm.get("drying_end_at").touched))),m(2),d("ngIf",t.itemForm.get("drying_end_at").invalid&&(t.itemForm.get("drying_end_at").dirty||t.itemForm.get("drying_end_at").touched)),m(11),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,ae,ke,te,U,z,Y,J],encapsulation:2})}};var x=r=>({"is-invalid":r}),Jl=(r,o)=>i=>{let t=$(o).$implicit;return ee(i.id===t.id)};function Yl(r,o){r&1&&F(0,"app-progress")}function Ql(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Xl(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Zl(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),s(2,Xl,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("milling_type_id"))==null||i.errors==null?null:i.errors.required)}}function $l(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function er(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function tr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),s(2,er,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("miller_id"))==null||i.errors==null?null:i.errors.required)}}function ir(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function nr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),s(2,ir,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("outturn_number").errors)==null?null:i.required)}}function lr(r,o){if(r&1&&(n(0,"span",86),e(1),l()),r&2){let i=p().$implicit;m(),oe("(",i.user==null?null:i.user.name,")")}}function rr(r,o){if(r&1){let i=Fe();n(0,"div",82),e(1,`
                        `),n(2,"input",83),b("change",function(_){let a=$(i).$implicit,v=p(2);return ee(v.onBatchChange(a,_))}),l(),e(3,`
                        `),n(4,"label",84),e(5),s(6,lr,2,1,"span",85),l(),e(7,`
                      `),l()}if(r&2){let i=o.$implicit,t=p(2);m(2),d("id","batch_"+i.id)("checked",t.mSelectedBatches.some(oi(5,Jl,o))),m(2),d("for","batch_"+i.id),m(),oe("",i.batch_number," "),m(),d("ngIf",i.user)}}function or(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ar(r,o){if(r&1&&(n(0,"div",73),e(1,`
                      `),s(2,or,2,0,"div",0),e(3,`
                    `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("bulk_outturn_number").errors)==null?null:i.required)}}function mr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function dr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                      `),s(2,mr,2,0,"div",0),e(3,`
                    `),l()),r&2){let i,t=p(2);m(2),d("ngIf",(i=t.itemForm.get("bulk_milling_consent").errors)==null?null:i.required)}}function sr(r,o){if(r&1){let i=Fe();n(0,"div",74),e(1,`
                `),n(2,"div",14),e(3,`
                  `),n(4,"div",6),e(5,`
                    `),n(6,"label",75),e(7,"Bulking Coffee Batches:"),l(),e(8,`
                    `),n(9,"div",76),e(10,`
                      `),s(11,rr,8,6,"div",77),e(12,`
                    `),l(),e(13,`
                  `),l(),e(14,`
                `),l(),e(15,`
                `),n(16,"div",5),e(17,`
                  `),n(18,"div",6),e(19,`
                    `),n(20,"label",78),e(21,"Bulk Outurn Number:"),l(),e(22,`
                    `),n(23,"input",79),h("ngModelChange",function(_){$(i);let a=p();return f(a.item.batch.bulk_outturn_number,_)||(a.item.batch.bulk_outturn_number=_),ee(_)}),l(),e(24,`
                    `),s(25,ar,4,1,"div",11),e(26,`
                  `),l(),e(27,`
                `),l(),e(28,`
                `),n(29,"div",5),e(30,`
                  `),n(31,"div",6),e(32,`
                    `),n(33,"label",80),e(34,"Bulk Milling Consent (Evidence):"),l(),e(35,`
                    `),n(36,"input",81),h("ngModelChange",function(_){$(i);let a=p();return f(a.item.batch.bulk_milling_consent,_)||(a.item.batch.bulk_milling_consent=_),ee(_)}),b("change",function(_){$(i);let a=p();return ee(a.onMillingConsentChange(_))}),l(),e(37,`
                    `),s(38,dr,4,1,"div",11),e(39,`
                  `),l(),e(40,`
                `),l(),e(41,`
              `),l()}if(r&2){let i=p();m(11),d("ngForOf",i.mBatches),m(12),c("ngModel",i.item.batch.bulk_outturn_number),d("ngClass",u(7,x,i.itemForm.get("bulk_outturn_number").invalid&&(i.itemForm.get("bulk_outturn_number").dirty||i.itemForm.get("bulk_outturn_number").touched))),m(2),d("ngIf",i.itemForm.get("bulk_outturn_number").invalid&&(i.itemForm.get("bulk_outturn_number").dirty||i.itemForm.get("bulk_outturn_number").touched)),m(11),c("ngModel",i.item.batch.bulk_milling_consent),d("ngClass",u(9,x,i.itemForm.get("bulk_milling_consent").invalid&&(i.itemForm.get("bulk_milling_consent").dirty||i.itemForm.get("bulk_milling_consent").touched))),m(2),d("ngIf",i.itemForm.get("bulk_milling_consent").invalid&&(i.itemForm.get("bulk_milling_consent").dirty||i.itemForm.get("bulk_milling_consent").touched))}}function _r(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function pr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,_r,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_total_weight"))==null||i.errors==null?null:i.errors.required)}}function ur(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function gr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,ur,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_total_weight"))==null||i.errors==null?null:i.errors.required)}}function cr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function fr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,cr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_total_weight"))==null||i.errors==null?null:i.errors.required)}}function hr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function vr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,hr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function yr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function br(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,yr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_total_weight"))==null||i.errors==null?null:i.errors.required)}}function xr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Cr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,xr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function Sr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Fr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Sr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_total_weight"))==null||i.errors==null?null:i.errors.required)}}function Mr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Er(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Mr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_total_weight"))==null||i.errors==null?null:i.errors.required)}}function Tr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function wr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Tr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_weight_milled"))==null||i.errors==null?null:i.errors.required)}}function Ir(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Pr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Ir,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Nr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Br(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Nr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Ar(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function kr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Ar,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Wr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function qr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Wr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Lr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Hr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Lr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Rr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Dr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Rr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Or(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Gr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Or,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function jr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Vr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,jr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_percentage_of_total"))==null||i.errors==null?null:i.errors.required)}}function Ur(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function zr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Ur,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_percentage_of_total_milled"))==null||i.errors==null?null:i.errors.required)}}function Kr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Jr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Kr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_bags"))==null||i.errors==null?null:i.errors.required)}}function Yr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Qr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Yr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_bags"))==null||i.errors==null?null:i.errors.required)}}function Xr(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Zr(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Xr,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_bags"))==null||i.errors==null?null:i.errors.required)}}function $r(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function eo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,$r,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_bags"))==null||i.errors==null?null:i.errors.required)}}function to(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function io(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,to,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_bags"))==null||i.errors==null?null:i.errors.required)}}function no(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function lo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,no,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_bags"))==null||i.errors==null?null:i.errors.required)}}function ro(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function oo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,ro,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_bags"))==null||i.errors==null?null:i.errors.required)}}function ao(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function mo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,ao,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_bags"))==null||i.errors==null?null:i.errors.required)}}function so(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function _o(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,so,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_bags_milled"))==null||i.errors==null?null:i.errors.required)}}function po(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function uo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,po,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_pockets"))==null||i.errors==null?null:i.errors.required)}}function go(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function co(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,go,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_pockets"))==null||i.errors==null?null:i.errors.required)}}function fo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ho(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,fo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_pockets"))==null||i.errors==null?null:i.errors.required)}}function vo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function yo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,vo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_pockets"))==null||i.errors==null?null:i.errors.required)}}function bo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function xo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,bo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_pockets"))==null||i.errors==null?null:i.errors.required)}}function Co(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function So(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Co,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_pockets"))==null||i.errors==null?null:i.errors.required)}}function Fo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Mo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Fo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_pockets"))==null||i.errors==null?null:i.errors.required)}}function Eo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function To(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Eo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_pockets"))==null||i.errors==null?null:i.errors.required)}}function wo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Io(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,wo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("total_pockets_milled"))==null||i.errors==null?null:i.errors.required)}}function Po(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function No(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Bo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,No,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AA_class_id"))==null||i.errors==null?null:i.errors.required)}}function Ao(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function ko(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Wo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,ko,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("AB_class_id"))==null||i.errors==null?null:i.errors.required)}}function qo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Lo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ho(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Lo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("PB_class_id"))==null||i.errors==null?null:i.errors.required)}}function Ro(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Do(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Oo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Do,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("MH_class_id"))==null||i.errors==null?null:i.errors.required)}}function Go(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function jo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Vo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,jo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("ML_class_id"))==null||i.errors==null?null:i.errors.required)}}function Uo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function zo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ko(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,zo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NH_class_id"))==null||i.errors==null?null:i.errors.required)}}function Jo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Yo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Qo(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Yo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("NL_class_id"))==null||i.errors==null?null:i.errors.required)}}function Xo(r,o){if(r&1&&(n(0,"option",72),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Zo(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function $o(r,o){if(r&1&&(n(0,"div",73),e(1,`
                              `),s(2,Zo,2,0,"div",0),e(3,`
                            `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("RH_class_id"))==null||i.errors==null?null:i.errors.required)}}function ea(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ta(r,o){if(r&1&&(n(0,"div",73),e(1,`
                    `),s(2,ea,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("milled_at").errors)==null?null:i.required)}}var gi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.mSelectedBatches=[];this.itemForm=this.fb.group({miller_id:["",g.required],milling_type_id:["",g.required],outturn_number:["",g.required],batches:[[]],bulk_outturn_number:["",g.nullValidator],bulk_milling_consent:["",g.nullValidator],AA_total_weight:["",g.required],AB_total_weight:["",g.required],PB_total_weight:["",g.required],MH_total_weight:["",g.required],ML_total_weight:["",g.required],NH_total_weight:["",g.required],NL_total_weight:["",g.required],RH_total_weight:["",g.required],total_weight_milled:["",g.required],AA_bags:["",g.required],AB_bags:["",g.required],PB_bags:["",g.required],MH_bags:["",g.required],ML_bags:["",g.required],NH_bags:["",g.required],NL_bags:["",g.required],RH_bags:["",g.required],total_bags_milled:["",g.required],AA_pockets:["",g.required],AB_pockets:["",g.required],PB_pockets:["",g.required],MH_pockets:["",g.required],ML_pockets:["",g.required],NH_pockets:["",g.required],NL_pockets:["",g.required],RH_pockets:["",g.required],total_pockets_milled:["",g.required],AA_percentage_of_total:["",g.required],AB_percentage_of_total:["",g.required],PB_percentage_of_total:["",g.required],MH_percentage_of_total:["",g.required],ML_percentage_of_total:["",g.required],NH_percentage_of_total:["",g.required],NL_percentage_of_total:["",g.required],RH_percentage_of_total:["",g.required],total_percentage_of_total_milled:["",g.required],AA_class_id:["",g.required],AB_class_id:["",g.required],PB_class_id:["",g.required],MH_class_id:["",g.required],ML_class_id:["",g.required],NH_class_id:["",g.required],NL_class_id:["",g.required],RH_class_id:["",g.required],milled_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let i=new FormData;i.append("milling_type_id",o.milling_type_id),i.append("miller_id",o.miller_id),i.append("outturn_number",o.outturn_number),i.append("milled_at",o.milled_at),i.append("batches",JSON.stringify(this.mSelectedBatches)),i.append("bulk_outturn_number",o.bulk_outturn_number),this.bulk_milling_consent_file?i.append("bulk_milling_consent",this.bulk_milling_consent_file):i.append("bulk_milling_consent",""),i.append("AA_total_weight",o.AA_total_weight),i.append("AB_total_weight",o.AB_total_weight),i.append("PB_total_weight",o.PB_total_weight),i.append("MH_total_weight",o.MH_total_weight),i.append("ML_total_weight",o.ML_total_weight),i.append("NH_total_weight",o.NH_total_weight),i.append("NL_total_weight",o.NL_total_weight),i.append("RH_total_weight",o.RH_total_weight),i.append("total_weight_milled",o.total_weight_milled),i.append("AA_bags",o.AA_bags),i.append("AB_bags",o.AB_bags),i.append("PB_bags",o.PB_bags),i.append("MH_bags",o.MH_bags),i.append("ML_bags",o.ML_bags),i.append("NH_bags",o.NH_bags),i.append("NL_bags",o.NL_bags),i.append("RH_bags",o.RH_bags),i.append("total_bags_milled",o.total_bags_milled),i.append("AA_pockets",o.AA_pockets),i.append("AB_pockets",o.AB_pockets),i.append("PB_pockets",o.PB_pockets),i.append("MH_pockets",o.MH_pockets),i.append("ML_pockets",o.ML_pockets),i.append("NH_pockets",o.NH_pockets),i.append("NL_pockets",o.NL_pockets),i.append("RH_pockets",o.RH_pockets),i.append("total_pockets_milled",o.total_pockets_milled),i.append("AA_percentage_of_total",o.AA_percentage_of_total),i.append("AB_percentage_of_total",o.AB_percentage_of_total),i.append("PB_percentage_of_total",o.PB_percentage_of_total),i.append("MH_percentage_of_total",o.MH_percentage_of_total),i.append("ML_percentage_of_total",o.ML_percentage_of_total),i.append("NH_percentage_of_total",o.NH_percentage_of_total),i.append("NL_percentage_of_total",o.NL_percentage_of_total),i.append("RH_percentage_of_total",o.RH_percentage_of_total),i.append("total_percentage_of_total_milled",o.total_percentage_of_total_milled),i.append("AA_class_id",o.AA_class_id),i.append("AB_class_id",o.AB_class_id),i.append("PB_class_id",o.PB_class_id),i.append("MH_class_id",o.MH_class_id),i.append("ML_class_id",o.ML_class_id),i.append("NH_class_id",o.NH_class_id),i.append("NL_class_id",o.NL_class_id),i.append("RH_class_id",o.RH_class_id),i.append("_method","POST"),this.mProgress.set(!0),this.mTraceabilityService.millingItem(i,this.id).subscribe({next:t=>{t&&(this.mToastrService.success(t.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mCoffeeMillers=o.data.coffee_millers,this.mCoffeeMillingTypes=o.data.coffee_milling_types,this.mCoffeeMillingClasses=o.data.coffee_milling_classes,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onMillerAndMillingTypeChange(o,i){if(o==1)return;let t={id:this.item.id,miller_id:i};console.log(t),this.mProgress.set(!0),this.mTraceabilityService.filterBulkingMillingBatches(t).subscribe({next:_=>{_.status=="failed"?(this.mToastrService.warning(_.message),this.mBatches=[]):this.mBatches=_,this.mProgress.set(!1)},error:_=>{_.error.message&&this.mToastrService.warning(_.error.message),this.mProgress.set(!1)}})}onBatchChange(o,i){i.target.checked?this.mSelectedBatches.some(a=>a.id===o.id)||this.mSelectedBatches.push(o):this.mSelectedBatches=this.mSelectedBatches.filter(a=>a.id!==o.id);let _=this.mSelectedBatches.reduce((a,v)=>a+Number(v.input_weight||0),0);this.itemForm.patchValue({input_weight:_,coffee_form_id:this.mSelectedBatches[0].coffee_form?.id??null})}onMillingConsentChange(o){if(o.target.value){let i=o.target.files[0];this.bulk_milling_consent_file=i}}onGradeTotalWeightsChange(o){let i=["AA_total_weight","AB_total_weight","PB_total_weight","MH_total_weight","ML_total_weight","NH_total_weight","NL_total_weight","RH_total_weight"],t=this.itemForm.getRawValue(),_=i.reduce((le,Se)=>le+(Number(t[Se])||0),0);this.itemForm.patchValue({total_weight_milled:_});let a=this.itemForm.get("AA_total_weight").value,v=this.itemForm.get("AB_total_weight").value,C=this.itemForm.get("PB_total_weight").value,E=this.itemForm.get("MH_total_weight").value,T=this.itemForm.get("ML_total_weight").value,w=this.itemForm.get("NH_total_weight").value,D=this.itemForm.get("NL_total_weight").value,Q=this.itemForm.get("RH_total_weight").value,I=this.itemForm.get("total_weight_milled").value;this.itemForm.patchValue({AA_percentage_of_total:a/I*100,AB_percentage_of_total:v/I*100,PB_percentage_of_total:C/I*100,MH_percentage_of_total:E/I*100,ML_percentage_of_total:T/I*100,NH_percentage_of_total:w/I*100,NL_percentage_of_total:D/I*100,RH_percentage_of_total:Q/I*100,total_percentage_of_total_milled:I/I*100,AA_bags:Math.floor(a/60),AB_bags:Math.floor(v/60),PB_bags:Math.floor(C/60),MH_bags:Math.floor(E/60),ML_bags:Math.floor(T/60),NH_bags:Math.floor(w/60),NL_bags:Math.floor(D/60),RH_bags:Math.floor(Q/60),total_bags_milled:Math.floor(a/60)+Math.floor(v/60)+Math.floor(C/60)+Math.floor(E/60)+Math.floor(T/60)+Math.floor(w/60)+Math.floor(D/60)+Math.floor(Q/60),AA_pockets:a%60,AB_pockets:v%60,PB_pockets:C%60,MH_pockets:E%60,ML_pockets:T%60,NH_pockets:w%60,NL_pockets:D%60,RH_pockets:Q%60,total_pockets_milled:a%60+v%60+C%60+E%60+T%60+w%60+D%60+Q%60})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-milling"]],standalone:!1,decls:535,vars:254,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","milling_type_id",1,"col-form-label","required"],["formControlName","milling_type_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-12"],["for","outturn_number",1,"col-form-label","required"],["formControlName","outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","col-md-12 row",4,"ngIf"],["for","total_milled_weight",1,"col-form-label","required"],[1,"table-responsive"],[1,"table","table-striped"],["scope","col"],["scope","row"],["formControlName","AA_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","PB_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","MH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","ML_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","NL_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","RH_total_weight","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","total_weight_milled","type","number",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],["formControlName","AA_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_percentage_of_total","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_percentage_of_total_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_bags","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_bags_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_pockets","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","total_pockets_milled","type","number","readonly","",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AA_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","AB_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","PB_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","MH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","ML_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","NL_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["formControlName","RH_class_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","milled_at",1,"col-form-label","required"],["formControlName","milled_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-12","row"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],["for","bulk_outturn_number",1,"col-form-label","required"],["formControlName","bulk_outturn_number","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","bulk_milling_consent",1,"col-form-label","required"],["formControlName","bulk_milling_consent","type","file",1,"form-control",3,"ngModelChange","change","ngModel","ngClass"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],["class","text-muted",4,"ngIf"],[1,"text-muted"]],template:function(i,t){if(i&1&&(s(0,Yl,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),n(11,"div",4),e(12,`
              `),n(13,"div",5),e(14,`
                `),n(15,"div",6),e(16,`
                  `),n(17,"label",7),e(18,"Milling Type:"),l(),e(19,`
                  `),n(20,"select",8),h("ngModelChange",function(a){return f(t.item.batch.milling_type_id,a)||(t.item.batch.milling_type_id=a),a}),b("change",function(){let a;return t.onMillerAndMillingTypeChange((a=t.itemForm.get("milling_type_id"))==null?null:a.value,(a=t.itemForm.get("miller_id"))==null?null:a.value)}),e(21,`
                    `),n(22,"option",9),e(23,"--- Select type ---"),l(),e(24,`
                    `),s(25,Ql,2,3,"option",10),e(26,`
                  `),l(),e(27,`
                  `),s(28,Zl,4,1,"div",11),e(29,`
                `),l(),e(30,`
              `),l(),e(31,`
              `),n(32,"div",5),e(33,`
                `),n(34,"div",6),e(35,`
                  `),n(36,"label",12),e(37,"Registered Miller:"),l(),e(38,`
                  `),n(39,"select",13),h("ngModelChange",function(a){return f(t.item.batch.miller_id,a)||(t.item.batch.miller_id=a),a}),b("change",function(){let a;return t.onMillerAndMillingTypeChange((a=t.itemForm.get("milling_type_id"))==null?null:a.value,(a=t.itemForm.get("miller_id"))==null?null:a.value)}),e(40,`
                    `),n(41,"option",9),e(42,"--- Select miller ---"),l(),e(43,`
                    `),s(44,$l,2,3,"option",10),e(45,`
                  `),l(),e(46,`
                  `),s(47,tr,4,1,"div",11),e(48,`
                `),l(),e(49,`
              `),l(),e(50,`
              `),n(51,"div",14),e(52,`
                `),n(53,"div",6),e(54,`
                  `),n(55,"label",15),e(56,"Outurn Number:"),l(),e(57,`
                  `),n(58,"input",16),h("ngModelChange",function(a){return f(t.item.batch.outturn_number,a)||(t.item.batch.outturn_number=a),a}),l(),e(59,`
                  `),s(60,nr,4,1,"div",11),e(61,`
                `),l(),e(62,`
              `),l(),e(63,`
              `),s(64,sr,42,11,"div",17),e(65,`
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
                            `),n(122,"input",23),h("ngModelChange",function(a){return f(t.item.batch.AA_total_weight,a)||(t.item.batch.AA_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(123,`
                            `),s(124,pr,4,1,"div",11),e(125,`
                          `),l(),e(126,`
                          `),n(127,"td"),e(128,`
                            `),n(129,"input",24),h("ngModelChange",function(a){return f(t.item.batch.AB_total_weight,a)||(t.item.batch.AB_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(130,`
                            `),s(131,gr,4,1,"div",11),e(132,`
                          `),l(),e(133,`
                          `),n(134,"td"),e(135,`
                            `),n(136,"input",25),h("ngModelChange",function(a){return f(t.item.batch.PB_total_weight,a)||(t.item.batch.PB_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(137,`
                            `),s(138,fr,4,1,"div",11),e(139,`
                          `),l(),e(140,`
                          `),n(141,"td"),e(142,`
                            `),n(143,"input",26),h("ngModelChange",function(a){return f(t.item.batch.MH_total_weight,a)||(t.item.batch.MH_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(144,`
                            `),s(145,vr,4,1,"div",11),e(146,`
                          `),l(),e(147,`
                          `),n(148,"td"),e(149,`
                            `),n(150,"input",27),h("ngModelChange",function(a){return f(t.item.batch.ML_total_weight,a)||(t.item.batch.ML_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(151,`
                            `),s(152,br,4,1,"div",11),e(153,`
                          `),l(),e(154,`
                          `),n(155,"td"),e(156,`
                            `),n(157,"input",28),h("ngModelChange",function(a){return f(t.item.batch.NH_total_weight,a)||(t.item.batch.NH_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(158,`
                            `),s(159,Cr,4,1,"div",11),e(160,`
                          `),l(),e(161,`
                          `),n(162,"td"),e(163,`
                            `),n(164,"input",29),h("ngModelChange",function(a){return f(t.item.batch.NL_total_weight,a)||(t.item.batch.NL_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(165,`
                            `),s(166,Fr,4,1,"div",11),e(167,`
                          `),l(),e(168,`
                          `),n(169,"td"),e(170,`
                            `),n(171,"input",30),h("ngModelChange",function(a){return f(t.item.batch.RH_total_weight,a)||(t.item.batch.RH_total_weight=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(172,`
                            `),s(173,Er,4,1,"div",11),e(174,`
                          `),l(),e(175,`
                          `),n(176,"td"),e(177,`
                            `),n(178,"input",31),h("ngModelChange",function(a){return f(t.item.batch.total_weight_milled,a)||(t.item.batch.total_weight_milled=a),a}),b("change",function(a){return t.onGradeTotalWeightsChange(a.target)}),l(),e(179,`
                            `),s(180,wr,4,1,"div",11),e(181,`
                          `),l(),e(182,`
                        `),l(),e(183,`
                        `),n(184,"tr"),e(185,`
                          `),n(186,"th",22),e(187,"% of Total"),l(),e(188,`
                          `),n(189,"td"),e(190,`
                            `),n(191,"input",32),h("ngModelChange",function(a){return f(t.item.batch.AA_percentage_of_total,a)||(t.item.batch.AA_percentage_of_total=a),a}),l(),e(192,`
                            `),s(193,Pr,4,1,"div",11),e(194,`
                          `),l(),e(195,`
                          `),n(196,"td"),e(197,`
                            `),n(198,"input",33),h("ngModelChange",function(a){return f(t.item.batch.AB_percentage_of_total,a)||(t.item.batch.AB_percentage_of_total=a),a}),l(),e(199,`
                            `),s(200,Br,4,1,"div",11),e(201,`
                          `),l(),e(202,`
                          `),n(203,"td"),e(204,`
                            `),n(205,"input",34),h("ngModelChange",function(a){return f(t.item.batch.PB_percentage_of_total,a)||(t.item.batch.PB_percentage_of_total=a),a}),l(),e(206,`
                            `),s(207,kr,4,1,"div",11),e(208,`
                          `),l(),e(209,`
                          `),n(210,"td"),e(211,`
                            `),n(212,"input",35),h("ngModelChange",function(a){return f(t.item.batch.MH_percentage_of_total,a)||(t.item.batch.MH_percentage_of_total=a),a}),l(),e(213,`
                            `),s(214,qr,4,1,"div",11),e(215,`
                          `),l(),e(216,`
                          `),n(217,"td"),e(218,`
                            `),n(219,"input",36),h("ngModelChange",function(a){return f(t.item.batch.ML_percentage_of_total,a)||(t.item.batch.ML_percentage_of_total=a),a}),l(),e(220,`
                            `),s(221,Hr,4,1,"div",11),e(222,`
                          `),l(),e(223,`
                          `),n(224,"td"),e(225,`
                            `),n(226,"input",37),h("ngModelChange",function(a){return f(t.item.batch.NH_percentage_of_total,a)||(t.item.batch.NH_percentage_of_total=a),a}),l(),e(227,`
                            `),s(228,Dr,4,1,"div",11),e(229,`
                          `),l(),e(230,`
                          `),n(231,"td"),e(232,`
                            `),n(233,"input",38),h("ngModelChange",function(a){return f(t.item.batch.NL_percentage_of_total,a)||(t.item.batch.NL_percentage_of_total=a),a}),l(),e(234,`
                            `),s(235,Gr,4,1,"div",11),e(236,`
                          `),l(),e(237,`
                          `),n(238,"td"),e(239,`
                            `),n(240,"input",39),h("ngModelChange",function(a){return f(t.item.batch.RH_percentage_of_total,a)||(t.item.batch.RH_percentage_of_total=a),a}),l(),e(241,`
                            `),s(242,Vr,4,1,"div",11),e(243,`
                          `),l(),e(244,`
                          `),n(245,"td"),e(246,`
                            `),n(247,"input",40),h("ngModelChange",function(a){return f(t.item.batch.total_percentage_of_total_milled,a)||(t.item.batch.total_percentage_of_total_milled=a),a}),l(),e(248,`
                            `),s(249,zr,4,1,"div",11),e(250,`
                          `),l(),e(251,`
                        `),l(),e(252,`
                        `),n(253,"tr"),e(254,`
                          `),n(255,"th",22),e(256,"Bags"),l(),e(257,`
                          `),n(258,"td"),e(259,`
                            `),n(260,"input",41),h("ngModelChange",function(a){return f(t.item.batch.AA_bags,a)||(t.item.batch.AA_bags=a),a}),l(),e(261,`
                            `),s(262,Jr,4,1,"div",11),e(263,`
                          `),l(),e(264,`
                          `),n(265,"td"),e(266,`
                            `),n(267,"input",42),h("ngModelChange",function(a){return f(t.item.batch.AB_bags,a)||(t.item.batch.AB_bags=a),a}),l(),e(268,`
                            `),s(269,Qr,4,1,"div",11),e(270,`
                          `),l(),e(271,`
                          `),n(272,"td"),e(273,`
                            `),n(274,"input",43),h("ngModelChange",function(a){return f(t.item.batch.PB_bags,a)||(t.item.batch.PB_bags=a),a}),l(),e(275,`
                            `),s(276,Zr,4,1,"div",11),e(277,`
                          `),l(),e(278,`
                          `),n(279,"td"),e(280,`
                            `),n(281,"input",44),h("ngModelChange",function(a){return f(t.item.batch.MH_bags,a)||(t.item.batch.MH_bags=a),a}),l(),e(282,`
                            `),s(283,eo,4,1,"div",11),e(284,`
                          `),l(),e(285,`
                          `),n(286,"td"),e(287,`
                            `),n(288,"input",45),h("ngModelChange",function(a){return f(t.item.batch.ML_bags,a)||(t.item.batch.ML_bags=a),a}),l(),e(289,`
                            `),s(290,io,4,1,"div",11),e(291,`
                          `),l(),e(292,`
                          `),n(293,"td"),e(294,`
                            `),n(295,"input",46),h("ngModelChange",function(a){return f(t.item.batch.NH_bags,a)||(t.item.batch.NH_bags=a),a}),l(),e(296,`
                            `),s(297,lo,4,1,"div",11),e(298,`
                          `),l(),e(299,`
                          `),n(300,"td"),e(301,`
                            `),n(302,"input",47),h("ngModelChange",function(a){return f(t.item.batch.NL_bags,a)||(t.item.batch.NL_bags=a),a}),l(),e(303,`
                            `),s(304,oo,4,1,"div",11),e(305,`
                          `),l(),e(306,`
                          `),n(307,"td"),e(308,`
                            `),n(309,"input",48),h("ngModelChange",function(a){return f(t.item.batch.RH_bags,a)||(t.item.batch.RH_bags=a),a}),l(),e(310,`
                            `),s(311,mo,4,1,"div",11),e(312,`
                          `),l(),e(313,`
                          `),n(314,"td"),e(315,`
                            `),n(316,"input",49),h("ngModelChange",function(a){return f(t.item.batch.total_bags_milled,a)||(t.item.batch.total_bags_milled=a),a}),l(),e(317,`
                            `),s(318,_o,4,1,"div",11),e(319,`
                          `),l(),e(320,`
                        `),l(),e(321,`
                        `),n(322,"tr"),e(323,`
                          `),n(324,"th",22),e(325,"Pockets"),l(),e(326,`
                          `),n(327,"td"),e(328,`
                            `),n(329,"input",50),h("ngModelChange",function(a){return f(t.item.batch.AA_pockets,a)||(t.item.batch.AA_pockets=a),a}),l(),e(330,`
                            `),s(331,uo,4,1,"div",11),e(332,`
                          `),l(),e(333,`
                          `),n(334,"td"),e(335,`
                            `),n(336,"input",51),h("ngModelChange",function(a){return f(t.item.batch.AB_pockets,a)||(t.item.batch.AB_pockets=a),a}),l(),e(337,`
                            `),s(338,co,4,1,"div",11),e(339,`
                          `),l(),e(340,`
                          `),n(341,"td"),e(342,`
                            `),n(343,"input",52),h("ngModelChange",function(a){return f(t.item.batch.PB_pockets,a)||(t.item.batch.PB_pockets=a),a}),l(),e(344,`
                            `),s(345,ho,4,1,"div",11),e(346,`
                          `),l(),e(347,`
                          `),n(348,"td"),e(349,`
                            `),n(350,"input",53),h("ngModelChange",function(a){return f(t.item.batch.MH_pockets,a)||(t.item.batch.MH_pockets=a),a}),l(),e(351,`
                            `),s(352,yo,4,1,"div",11),e(353,`
                          `),l(),e(354,`
                          `),n(355,"td"),e(356,`
                            `),n(357,"input",54),h("ngModelChange",function(a){return f(t.item.batch.ML_pockets,a)||(t.item.batch.ML_pockets=a),a}),l(),e(358,`
                            `),s(359,xo,4,1,"div",11),e(360,`
                          `),l(),e(361,`
                          `),n(362,"td"),e(363,`
                            `),n(364,"input",55),h("ngModelChange",function(a){return f(t.item.batch.NH_pockets,a)||(t.item.batch.NH_pockets=a),a}),l(),e(365,`
                            `),s(366,So,4,1,"div",11),e(367,`
                          `),l(),e(368,`
                          `),n(369,"td"),e(370,`
                            `),n(371,"input",56),h("ngModelChange",function(a){return f(t.item.batch.NL_pockets,a)||(t.item.batch.NL_pockets=a),a}),l(),e(372,`
                            `),s(373,Mo,4,1,"div",11),e(374,`
                          `),l(),e(375,`
                          `),n(376,"td"),e(377,`
                            `),n(378,"input",57),h("ngModelChange",function(a){return f(t.item.batch.RH_pockets,a)||(t.item.batch.RH_pockets=a),a}),l(),e(379,`
                            `),s(380,To,4,1,"div",11),e(381,`
                          `),l(),e(382,`
                          `),n(383,"td"),e(384,`
                            `),n(385,"input",58),h("ngModelChange",function(a){return f(t.item.batch.total_pockets_milled,a)||(t.item.batch.total_pockets_milled=a),a}),l(),e(386,`
                            `),s(387,Io,4,1,"div",11),e(388,`
                          `),l(),e(389,`
                        `),l(),e(390,`
                        `),n(391,"tr"),e(392,`
                          `),n(393,"th",22),e(394,"Class"),l(),e(395,`
                          `),n(396,"td"),e(397,`
                            `),n(398,"select",59),h("ngModelChange",function(a){return f(t.item.batch.AA_class_id,a)||(t.item.batch.AA_class_id=a),a}),e(399,`
                              `),n(400,"option",9),e(401,"--- Select class ---"),l(),e(402,`
                              `),s(403,Po,2,3,"option",10),e(404,`
                            `),l(),e(405,`
                            `),s(406,Bo,4,1,"div",11),e(407,`
                          `),l(),e(408,`
                          `),n(409,"td"),e(410,`
                            `),n(411,"select",60),h("ngModelChange",function(a){return f(t.item.batch.AB_class_id,a)||(t.item.batch.AB_class_id=a),a}),e(412,`
                              `),n(413,"option",9),e(414,"--- Select class ---"),l(),e(415,`
                              `),s(416,Ao,2,3,"option",10),e(417,`
                            `),l(),e(418,`
                            `),s(419,Wo,4,1,"div",11),e(420,`
                          `),l(),e(421,`
                          `),n(422,"td"),e(423,`
                            `),n(424,"select",61),h("ngModelChange",function(a){return f(t.item.batch.PB_class_id,a)||(t.item.batch.PB_class_id=a),a}),e(425,`
                              `),n(426,"option",9),e(427,"--- Select class ---"),l(),e(428,`
                              `),s(429,qo,2,3,"option",10),e(430,`
                            `),l(),e(431,`
                            `),s(432,Ho,4,1,"div",11),e(433,`
                          `),l(),e(434,`
                          `),n(435,"td"),e(436,`
                            `),n(437,"select",62),h("ngModelChange",function(a){return f(t.item.batch.MH_class_id,a)||(t.item.batch.MH_class_id=a),a}),e(438,`
                              `),n(439,"option",9),e(440,"--- Select class ---"),l(),e(441,`
                              `),s(442,Ro,2,3,"option",10),e(443,`
                            `),l(),e(444,`
                            `),s(445,Oo,4,1,"div",11),e(446,`
                          `),l(),e(447,`
                          `),n(448,"td"),e(449,`
                            `),n(450,"select",63),h("ngModelChange",function(a){return f(t.item.batch.ML_class_id,a)||(t.item.batch.ML_class_id=a),a}),e(451,`
                              `),n(452,"option",9),e(453,"--- Select class ---"),l(),e(454,`
                              `),s(455,Go,2,3,"option",10),e(456,`
                            `),l(),e(457,`
                            `),s(458,Vo,4,1,"div",11),e(459,`
                          `),l(),e(460,`
                          `),n(461,"td"),e(462,`
                            `),n(463,"select",64),h("ngModelChange",function(a){return f(t.item.batch.NH_class_id,a)||(t.item.batch.NH_class_id=a),a}),e(464,`
                              `),n(465,"option",9),e(466,"--- Select class ---"),l(),e(467,`
                              `),s(468,Uo,2,3,"option",10),e(469,`
                            `),l(),e(470,`
                            `),s(471,Ko,4,1,"div",11),e(472,`
                          `),l(),e(473,`
                          `),n(474,"td"),e(475,`
                            `),n(476,"select",65),h("ngModelChange",function(a){return f(t.item.batch.NL_class_id,a)||(t.item.batch.NL_class_id=a),a}),e(477,`
                              `),n(478,"option",9),e(479,"--- Select class ---"),l(),e(480,`
                              `),s(481,Jo,2,3,"option",10),e(482,`
                            `),l(),e(483,`
                            `),s(484,Qo,4,1,"div",11),e(485,`
                          `),l(),e(486,`
                          `),n(487,"td"),e(488,`
                            `),n(489,"select",66),h("ngModelChange",function(a){return f(t.item.batch.RH_class_id,a)||(t.item.batch.RH_class_id=a),a}),e(490,`
                              `),n(491,"option",9),e(492,"--- Select class ---"),l(),e(493,`
                              `),s(494,Xo,2,3,"option",10),e(495,`
                            `),l(),e(496,`
                            `),s(497,$o,4,1,"div",11),e(498,`
                          `),l(),e(499,`
                          `),F(500,"td"),e(501,`
                        `),l(),e(502,`
                      `),l(),e(503,`
                    `),l(),e(504,`
                  `),l(),e(505,`
                `),l(),e(506,`
              `),l(),e(507,`
              `),n(508,"div",14),e(509,`
                `),n(510,"div",6),e(511,`
                  `),n(512,"label",67),e(513,"Milled At:"),l(),e(514,`
                  `),n(515,"input",68),h("ngModelChange",function(a){return f(t.item.batch.milled_at,a)||(t.item.batch.milled_at=a),a}),l(),e(516,`
                  `),s(517,ta,4,1,"div",11),e(518,`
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
`),l()),i&2){let _,a,v,C,E,T,w,D,Q,I,le,Se,me,de,We,se,_e,qe,pe,ue,Le,ge,ce,He,fe,he,ve,Re,ye,be,je,Ve,Ue,ze,Ke,Je,Ye,Qe,Xe,Ze,$e,et,tt,it,nt,lt,rt,ot,at,mt,dt,st,_t,pt,ut,gt,ct,ft,ht,vt,yt,bt,xt,Ct,St,Ft,Mt,Et,Tt,wt,It,Pt,Nt,Bt,At,kt,Wt,qt,Lt,Ht,Rt,Dt,Ot,Gt,jt,Vt,Ut,zt,Kt,Jt,Yt,Qt,Xt;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.milling_type_id),d("ngClass",u(158,x,((_=t.itemForm.get("milling_type_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("milling_type_id"))==null?null:_.dirty)||((_=t.itemForm.get("milling_type_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mCoffeeMillingTypes),m(3),d("ngIf",((a=t.itemForm.get("milling_type_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("milling_type_id"))==null?null:a.dirty)||((a=t.itemForm.get("milling_type_id"))==null?null:a.touched))),m(11),c("ngModel",t.item.batch.miller_id),d("ngClass",u(160,x,((v=t.itemForm.get("miller_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("miller_id"))==null?null:v.dirty)||((v=t.itemForm.get("miller_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mCoffeeMillers),m(3),d("ngIf",((C=t.itemForm.get("miller_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("miller_id"))==null?null:C.dirty)||((C=t.itemForm.get("miller_id"))==null?null:C.touched))),m(11),c("ngModel",t.item.batch.outturn_number),d("ngClass",u(162,x,t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched))),m(2),d("ngIf",t.itemForm.get("outturn_number").invalid&&(t.itemForm.get("outturn_number").dirty||t.itemForm.get("outturn_number").touched)),m(4),d("ngIf",((E=t.itemForm.get("milling_type_id"))==null?null:E.value)==2),m(58),c("ngModel",t.item.batch.AA_total_weight),d("ngClass",u(164,x,((T=t.itemForm.get("AA_total_weight"))==null?null:T.invalid)&&(((T=t.itemForm.get("AA_total_weight"))==null?null:T.dirty)||((T=t.itemForm.get("AA_total_weight"))==null?null:T.touched)))),m(2),d("ngIf",((w=t.itemForm.get("AA_total_weight"))==null?null:w.invalid)&&(((w=t.itemForm.get("AA_total_weight"))==null?null:w.dirty)||((w=t.itemForm.get("AA_total_weight"))==null?null:w.touched))),m(5),c("ngModel",t.item.batch.AB_total_weight),d("ngClass",u(166,x,((D=t.itemForm.get("AB_total_weight"))==null?null:D.invalid)&&(((D=t.itemForm.get("AB_total_weight"))==null?null:D.dirty)||((D=t.itemForm.get("AB_total_weight"))==null?null:D.touched)))),m(2),d("ngIf",((Q=t.itemForm.get("AB_total_weight"))==null?null:Q.invalid)&&(((Q=t.itemForm.get("AB_total_weight"))==null?null:Q.dirty)||((Q=t.itemForm.get("AB_total_weight"))==null?null:Q.touched))),m(5),c("ngModel",t.item.batch.PB_total_weight),d("ngClass",u(168,x,((I=t.itemForm.get("PB_total_weight"))==null?null:I.invalid)&&(((I=t.itemForm.get("PB_total_weight"))==null?null:I.dirty)||((I=t.itemForm.get("PB_total_weight"))==null?null:I.touched)))),m(2),d("ngIf",((le=t.itemForm.get("PB_total_weight"))==null?null:le.invalid)&&(((le=t.itemForm.get("PB_total_weight"))==null?null:le.dirty)||((le=t.itemForm.get("PB_total_weight"))==null?null:le.touched))),m(5),c("ngModel",t.item.batch.MH_total_weight),d("ngClass",u(170,x,((Se=t.itemForm.get("MH_total_weight"))==null?null:Se.invalid)&&(((Se=t.itemForm.get("MH_total_weight"))==null?null:Se.dirty)||((Se=t.itemForm.get("MH_total_weight"))==null?null:Se.touched)))),m(2),d("ngIf",((me=t.itemForm.get("MH_total_weight"))==null?null:me.invalid)&&(((me=t.itemForm.get("MH_total_weight"))==null?null:me.dirty)||((me=t.itemForm.get("MH_total_weight"))==null?null:me.touched))),m(5),c("ngModel",t.item.batch.ML_total_weight),d("ngClass",u(172,x,((de=t.itemForm.get("ML_total_weight"))==null?null:de.invalid)&&(((de=t.itemForm.get("ML_total_weight"))==null?null:de.dirty)||((de=t.itemForm.get("ML_total_weight"))==null?null:de.touched)))),m(2),d("ngIf",((We=t.itemForm.get("ML_total_weight"))==null?null:We.invalid)&&(((We=t.itemForm.get("ML_total_weight"))==null?null:We.dirty)||((We=t.itemForm.get("ML_total_weight"))==null?null:We.touched))),m(5),c("ngModel",t.item.batch.NH_total_weight),d("ngClass",u(174,x,((se=t.itemForm.get("NH_total_weight"))==null?null:se.invalid)&&(((se=t.itemForm.get("NH_total_weight"))==null?null:se.dirty)||((se=t.itemForm.get("NH_total_weight"))==null?null:se.touched)))),m(2),d("ngIf",((_e=t.itemForm.get("NH_total_weight"))==null?null:_e.invalid)&&(((_e=t.itemForm.get("NH_total_weight"))==null?null:_e.dirty)||((_e=t.itemForm.get("NH_total_weight"))==null?null:_e.touched))),m(5),c("ngModel",t.item.batch.NL_total_weight),d("ngClass",u(176,x,((qe=t.itemForm.get("NL_total_weight"))==null?null:qe.invalid)&&(((qe=t.itemForm.get("NL_total_weight"))==null?null:qe.dirty)||((qe=t.itemForm.get("NL_total_weight"))==null?null:qe.touched)))),m(2),d("ngIf",((pe=t.itemForm.get("NL_total_weight"))==null?null:pe.invalid)&&(((pe=t.itemForm.get("NL_total_weight"))==null?null:pe.dirty)||((pe=t.itemForm.get("NL_total_weight"))==null?null:pe.touched))),m(5),c("ngModel",t.item.batch.RH_total_weight),d("ngClass",u(178,x,((ue=t.itemForm.get("RH_total_weight"))==null?null:ue.invalid)&&(((ue=t.itemForm.get("RH_total_weight"))==null?null:ue.dirty)||((ue=t.itemForm.get("RH_total_weight"))==null?null:ue.touched)))),m(2),d("ngIf",((Le=t.itemForm.get("RH_total_weight"))==null?null:Le.invalid)&&(((Le=t.itemForm.get("RH_total_weight"))==null?null:Le.dirty)||((Le=t.itemForm.get("RH_total_weight"))==null?null:Le.touched))),m(5),c("ngModel",t.item.batch.total_weight_milled),d("ngClass",u(180,x,((ge=t.itemForm.get("total_weight_milled"))==null?null:ge.invalid)&&(((ge=t.itemForm.get("total_weight_milled"))==null?null:ge.dirty)||((ge=t.itemForm.get("total_weight_milled"))==null?null:ge.touched)))),m(2),d("ngIf",((ce=t.itemForm.get("total_weight_milled"))==null?null:ce.invalid)&&(((ce=t.itemForm.get("total_milled_total_weight"))==null?null:ce.dirty)||((ce=t.itemForm.get("total_weight_milled"))==null?null:ce.touched))),m(11),c("ngModel",t.item.batch.AA_percentage_of_total),d("ngClass",u(182,x,((He=t.itemForm.get("AA_percentage_of_total"))==null?null:He.invalid)&&(((He=t.itemForm.get("AA_percentage_of_total"))==null?null:He.dirty)||((He=t.itemForm.get("AA_percentage_of_total"))==null?null:He.touched)))),m(2),d("ngIf",((fe=t.itemForm.get("AA_percentage_of_total"))==null?null:fe.invalid)&&(((fe=t.itemForm.get("AA_percentage_of_total"))==null?null:fe.dirty)||((fe=t.itemForm.get("AA_percentage_of_total"))==null?null:fe.touched))),m(5),c("ngModel",t.item.batch.AB_percentage_of_total),d("ngClass",u(184,x,((he=t.itemForm.get("AB_percentage_of_total"))==null?null:he.invalid)&&(((he=t.itemForm.get("AB_percentage_of_total"))==null?null:he.dirty)||((he=t.itemForm.get("AB_percentage_of_total"))==null?null:he.touched)))),m(2),d("ngIf",((ve=t.itemForm.get("AB_percentage_of_total"))==null?null:ve.invalid)&&(((ve=t.itemForm.get("AB_percentage_of_total"))==null?null:ve.dirty)||((ve=t.itemForm.get("AB_percentage_of_total"))==null?null:ve.touched))),m(5),c("ngModel",t.item.batch.PB_percentage_of_total),d("ngClass",u(186,x,((Re=t.itemForm.get("PB_percentage_of_total"))==null?null:Re.invalid)&&(((Re=t.itemForm.get("PB_percentage_of_total"))==null?null:Re.dirty)||((Re=t.itemForm.get("PB_percentage_of_total"))==null?null:Re.touched)))),m(2),d("ngIf",((ye=t.itemForm.get("PB_percentage_of_total"))==null?null:ye.invalid)&&(((ye=t.itemForm.get("PB_percentage_of_total"))==null?null:ye.dirty)||((ye=t.itemForm.get("PB_percentage_of_total"))==null?null:ye.touched))),m(5),c("ngModel",t.item.batch.MH_percentage_of_total),d("ngClass",u(188,x,((be=t.itemForm.get("MH_percentage_of_total"))==null?null:be.invalid)&&(((be=t.itemForm.get("MH_percentage_of_total"))==null?null:be.dirty)||((be=t.itemForm.get("MH_percentage_of_total"))==null?null:be.touched)))),m(2),d("ngIf",((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.invalid)&&(((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.dirty)||((je=t.itemForm.get("MH_percentage_of_total"))==null?null:je.touched))),m(5),c("ngModel",t.item.batch.ML_percentage_of_total),d("ngClass",u(190,x,((Ve=t.itemForm.get("ML_percentage_of_total"))==null?null:Ve.invalid)&&(((Ve=t.itemForm.get("ML_percentage_of_total"))==null?null:Ve.dirty)||((Ve=t.itemForm.get("ML_percentage_of_total"))==null?null:Ve.touched)))),m(2),d("ngIf",((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.invalid)&&(((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.dirty)||((Ue=t.itemForm.get("ML_percentage_of_total"))==null?null:Ue.touched))),m(5),c("ngModel",t.item.batch.NH_percentage_of_total),d("ngClass",u(192,x,((ze=t.itemForm.get("NH_percentage_of_total"))==null?null:ze.invalid)&&(((ze=t.itemForm.get("NH_percentage_of_total"))==null?null:ze.dirty)||((ze=t.itemForm.get("NH_percentage_of_total"))==null?null:ze.touched)))),m(2),d("ngIf",((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.invalid)&&(((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.dirty)||((Ke=t.itemForm.get("NH_percentage_of_total"))==null?null:Ke.touched))),m(5),c("ngModel",t.item.batch.NL_percentage_of_total),d("ngClass",u(194,x,((Je=t.itemForm.get("NL_percentage_of_total"))==null?null:Je.invalid)&&(((Je=t.itemForm.get("NL_percentage_of_total"))==null?null:Je.dirty)||((Je=t.itemForm.get("NL_percentage_of_total"))==null?null:Je.touched)))),m(2),d("ngIf",((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.invalid)&&(((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.dirty)||((Ye=t.itemForm.get("NL_percentage_of_total"))==null?null:Ye.touched))),m(5),c("ngModel",t.item.batch.RH_percentage_of_total),d("ngClass",u(196,x,((Qe=t.itemForm.get("RH_percentage_of_total"))==null?null:Qe.invalid)&&(((Qe=t.itemForm.get("RH_percentage_of_total"))==null?null:Qe.dirty)||((Qe=t.itemForm.get("RH_percentage_of_total"))==null?null:Qe.touched)))),m(2),d("ngIf",((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.invalid)&&(((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.dirty)||((Xe=t.itemForm.get("RH_percentage_of_total"))==null?null:Xe.touched))),m(5),c("ngModel",t.item.batch.total_percentage_of_total_milled),d("ngClass",u(198,x,((Ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ze.invalid)&&(((Ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ze.dirty)||((Ze=t.itemForm.get("total_percentage_of_total_milled"))==null?null:Ze.touched)))),m(2),d("ngIf",(($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.invalid)&&((($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.dirty)||(($e=t.itemForm.get("total_percentage_of_total_milled"))==null?null:$e.touched))),m(11),c("ngModel",t.item.batch.AA_bags),d("ngClass",u(200,x,((et=t.itemForm.get("AA_bags"))==null?null:et.invalid)&&(((et=t.itemForm.get("AA_bags"))==null?null:et.dirty)||((et=t.itemForm.get("AA_bags"))==null?null:et.touched)))),m(2),d("ngIf",((tt=t.itemForm.get("AA_bags"))==null?null:tt.invalid)&&(((tt=t.itemForm.get("AA_bags"))==null?null:tt.dirty)||((tt=t.itemForm.get("AA_bags"))==null?null:tt.touched))),m(5),c("ngModel",t.item.batch.AB_bags),d("ngClass",u(202,x,((it=t.itemForm.get("AB_bags"))==null?null:it.invalid)&&(((it=t.itemForm.get("AB_bags"))==null?null:it.dirty)||((it=t.itemForm.get("AB_bags"))==null?null:it.touched)))),m(2),d("ngIf",((nt=t.itemForm.get("AB_bags"))==null?null:nt.invalid)&&(((nt=t.itemForm.get("AB_bags"))==null?null:nt.dirty)||((nt=t.itemForm.get("AB_bags"))==null?null:nt.touched))),m(5),c("ngModel",t.item.batch.PB_bags),d("ngClass",u(204,x,((lt=t.itemForm.get("PB_bags"))==null?null:lt.invalid)&&(((lt=t.itemForm.get("PB_bags"))==null?null:lt.dirty)||((lt=t.itemForm.get("PB_bags"))==null?null:lt.touched)))),m(2),d("ngIf",((rt=t.itemForm.get("PB_bags"))==null?null:rt.invalid)&&(((rt=t.itemForm.get("PB_bags"))==null?null:rt.dirty)||((rt=t.itemForm.get("PB_bags"))==null?null:rt.touched))),m(5),c("ngModel",t.item.batch.MH_bags),d("ngClass",u(206,x,((ot=t.itemForm.get("MH_bags"))==null?null:ot.invalid)&&(((ot=t.itemForm.get("MH_bags"))==null?null:ot.dirty)||((ot=t.itemForm.get("MH_bags"))==null?null:ot.touched)))),m(2),d("ngIf",((at=t.itemForm.get("MH_bags"))==null?null:at.invalid)&&(((at=t.itemForm.get("MH_bags"))==null?null:at.dirty)||((at=t.itemForm.get("MH_bags"))==null?null:at.touched))),m(5),c("ngModel",t.item.batch.ML_bags),d("ngClass",u(208,x,((mt=t.itemForm.get("ML_bags"))==null?null:mt.invalid)&&(((mt=t.itemForm.get("ML_bags"))==null?null:mt.dirty)||((mt=t.itemForm.get("ML_bags"))==null?null:mt.touched)))),m(2),d("ngIf",((dt=t.itemForm.get("ML_bags"))==null?null:dt.invalid)&&(((dt=t.itemForm.get("ML_bags"))==null?null:dt.dirty)||((dt=t.itemForm.get("ML_bags"))==null?null:dt.touched))),m(5),c("ngModel",t.item.batch.NH_bags),d("ngClass",u(210,x,((st=t.itemForm.get("NH_bags"))==null?null:st.invalid)&&(((st=t.itemForm.get("NH_bags"))==null?null:st.dirty)||((st=t.itemForm.get("NH_bags"))==null?null:st.touched)))),m(2),d("ngIf",((_t=t.itemForm.get("NH_bags"))==null?null:_t.invalid)&&(((_t=t.itemForm.get("NH_bags"))==null?null:_t.dirty)||((_t=t.itemForm.get("NH_bags"))==null?null:_t.touched))),m(5),c("ngModel",t.item.batch.NL_bags),d("ngClass",u(212,x,((pt=t.itemForm.get("NL_bags"))==null?null:pt.invalid)&&(((pt=t.itemForm.get("NL_bags"))==null?null:pt.dirty)||((pt=t.itemForm.get("NL_bags"))==null?null:pt.touched)))),m(2),d("ngIf",((ut=t.itemForm.get("NL_bags"))==null?null:ut.invalid)&&(((ut=t.itemForm.get("NL_bags"))==null?null:ut.dirty)||((ut=t.itemForm.get("NL_bags"))==null?null:ut.touched))),m(5),c("ngModel",t.item.batch.RH_bags),d("ngClass",u(214,x,((gt=t.itemForm.get("RH_bags"))==null?null:gt.invalid)&&(((gt=t.itemForm.get("RH_bags"))==null?null:gt.dirty)||((gt=t.itemForm.get("RH_bags"))==null?null:gt.touched)))),m(2),d("ngIf",((ct=t.itemForm.get("RH_bags"))==null?null:ct.invalid)&&(((ct=t.itemForm.get("RH_bags"))==null?null:ct.dirty)||((ct=t.itemForm.get("RH_bags"))==null?null:ct.touched))),m(5),c("ngModel",t.item.batch.total_bags_milled),d("ngClass",u(216,x,((ft=t.itemForm.get("total_bags_milled"))==null?null:ft.invalid)&&(((ft=t.itemForm.get("total_bags_milled"))==null?null:ft.dirty)||((ft=t.itemForm.get("total_bags_milled"))==null?null:ft.touched)))),m(2),d("ngIf",((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.invalid)&&(((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.dirty)||((ht=t.itemForm.get("total_bags_milled"))==null?null:ht.touched))),m(11),c("ngModel",t.item.batch.AA_pockets),d("ngClass",u(218,x,((vt=t.itemForm.get("AA_pockets"))==null?null:vt.invalid)&&(((vt=t.itemForm.get("AA_pockets"))==null?null:vt.dirty)||((vt=t.itemForm.get("AA_pockets"))==null?null:vt.touched)))),m(2),d("ngIf",((yt=t.itemForm.get("AA_pockets"))==null?null:yt.invalid)&&(((yt=t.itemForm.get("AA_pockets"))==null?null:yt.dirty)||((yt=t.itemForm.get("AA_pockets"))==null?null:yt.touched))),m(5),c("ngModel",t.item.batch.AB_pockets),d("ngClass",u(220,x,((bt=t.itemForm.get("AB_pockets"))==null?null:bt.invalid)&&(((bt=t.itemForm.get("AB_pockets"))==null?null:bt.dirty)||((bt=t.itemForm.get("AB_pockets"))==null?null:bt.touched)))),m(2),d("ngIf",((xt=t.itemForm.get("AB_pockets"))==null?null:xt.invalid)&&(((xt=t.itemForm.get("AB_pockets"))==null?null:xt.dirty)||((xt=t.itemForm.get("AB_pockets"))==null?null:xt.touched))),m(5),c("ngModel",t.item.batch.PB_pockets),d("ngClass",u(222,x,((Ct=t.itemForm.get("PB_pockets"))==null?null:Ct.invalid)&&(((Ct=t.itemForm.get("PB_pockets"))==null?null:Ct.dirty)||((Ct=t.itemForm.get("PB_pockets"))==null?null:Ct.touched)))),m(2),d("ngIf",((St=t.itemForm.get("PB_pockets"))==null?null:St.invalid)&&(((St=t.itemForm.get("PB_pockets"))==null?null:St.dirty)||((St=t.itemForm.get("PB_pockets"))==null?null:St.touched))),m(5),c("ngModel",t.item.batch.MH_pockets),d("ngClass",u(224,x,((Ft=t.itemForm.get("MH_pockets"))==null?null:Ft.invalid)&&(((Ft=t.itemForm.get("MH_pockets"))==null?null:Ft.dirty)||((Ft=t.itemForm.get("MH_pockets"))==null?null:Ft.touched)))),m(2),d("ngIf",((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.invalid)&&(((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.dirty)||((Mt=t.itemForm.get("MH_pockets"))==null?null:Mt.touched))),m(5),c("ngModel",t.item.batch.ML_pockets),d("ngClass",u(226,x,((Et=t.itemForm.get("ML_pockets"))==null?null:Et.invalid)&&(((Et=t.itemForm.get("ML_pockets"))==null?null:Et.dirty)||((Et=t.itemForm.get("ML_pockets"))==null?null:Et.touched)))),m(2),d("ngIf",((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.invalid)&&(((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.dirty)||((Tt=t.itemForm.get("ML_pockets"))==null?null:Tt.touched))),m(5),c("ngModel",t.item.batch.NH_pockets),d("ngClass",u(228,x,((wt=t.itemForm.get("NH_pockets"))==null?null:wt.invalid)&&(((wt=t.itemForm.get("NH_pockets"))==null?null:wt.dirty)||((wt=t.itemForm.get("NH_pockets"))==null?null:wt.touched)))),m(2),d("ngIf",((It=t.itemForm.get("NH_pockets"))==null?null:It.invalid)&&(((It=t.itemForm.get("NH_pockets"))==null?null:It.dirty)||((It=t.itemForm.get("NH_pockets"))==null?null:It.touched))),m(5),c("ngModel",t.item.batch.NL_pockets),d("ngClass",u(230,x,((Pt=t.itemForm.get("NL_pockets"))==null?null:Pt.invalid)&&(((Pt=t.itemForm.get("NL_pockets"))==null?null:Pt.dirty)||((Pt=t.itemForm.get("NL_pockets"))==null?null:Pt.touched)))),m(2),d("ngIf",((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.invalid)&&(((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.dirty)||((Nt=t.itemForm.get("NL_pockets"))==null?null:Nt.touched))),m(5),c("ngModel",t.item.batch.RH_pockets),d("ngClass",u(232,x,((Bt=t.itemForm.get("RH_pockets"))==null?null:Bt.invalid)&&(((Bt=t.itemForm.get("RH_pockets"))==null?null:Bt.dirty)||((Bt=t.itemForm.get("RH_pockets"))==null?null:Bt.touched)))),m(2),d("ngIf",((At=t.itemForm.get("RH_pockets"))==null?null:At.invalid)&&(((At=t.itemForm.get("RH_pockets"))==null?null:At.dirty)||((At=t.itemForm.get("RH_pockets"))==null?null:At.touched))),m(5),c("ngModel",t.item.batch.total_pockets_milled),d("ngClass",u(234,x,((kt=t.itemForm.get("total_pockets_milled"))==null?null:kt.invalid)&&(((kt=t.itemForm.get("total_pockets_milled"))==null?null:kt.dirty)||((kt=t.itemForm.get("total_pockets_milled"))==null?null:kt.touched)))),m(2),d("ngIf",((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.invalid)&&(((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.dirty)||((Wt=t.itemForm.get("total_pockets_milled"))==null?null:Wt.touched))),m(11),c("ngModel",t.item.batch.AA_class_id),d("ngClass",u(236,x,((qt=t.itemForm.get("AA_class_id"))==null?null:qt.invalid)&&(((qt=t.itemForm.get("AA_class_id"))==null?null:qt.dirty)||((qt=t.itemForm.get("AA_class_id"))==null?null:qt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.invalid)&&(((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.dirty)||((Lt=t.itemForm.get("AA_class_id"))==null?null:Lt.touched))),m(5),c("ngModel",t.item.batch.AB_class_id),d("ngClass",u(238,x,((Ht=t.itemForm.get("AB_class_id"))==null?null:Ht.invalid)&&(((Ht=t.itemForm.get("AB_class_id"))==null?null:Ht.dirty)||((Ht=t.itemForm.get("AB_class_id"))==null?null:Ht.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.invalid)&&(((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.dirty)||((Rt=t.itemForm.get("AB_class_id"))==null?null:Rt.touched))),m(5),c("ngModel",t.item.batch.PB_class_id),d("ngClass",u(240,x,((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.invalid)&&(((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.dirty)||((Dt=t.itemForm.get("PB_class_id"))==null?null:Dt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Ot=t.itemForm.get("PB_class_id"))==null?null:Ot.invalid)&&(((Ot=t.itemForm.get("PB_class_id"))==null?null:Ot.dirty)||((Ot=t.itemForm.get("PB_class_id"))==null?null:Ot.touched))),m(5),c("ngModel",t.item.batch.MH_class_id),d("ngClass",u(242,x,((Gt=t.itemForm.get("MH_class_id"))==null?null:Gt.invalid)&&(((Gt=t.itemForm.get("MH_class_id"))==null?null:Gt.dirty)||((Gt=t.itemForm.get("MH_class_id"))==null?null:Gt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((jt=t.itemForm.get("MH_class_id"))==null?null:jt.invalid)&&(((jt=t.itemForm.get("MH_class_id"))==null?null:jt.dirty)||((jt=t.itemForm.get("MH_class_id"))==null?null:jt.touched))),m(5),c("ngModel",t.item.batch.ML_class_id),d("ngClass",u(244,x,((Vt=t.itemForm.get("ML_class_id"))==null?null:Vt.invalid)&&(((Vt=t.itemForm.get("ML_class_id"))==null?null:Vt.dirty)||((Vt=t.itemForm.get("ML_class_id"))==null?null:Vt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.invalid)&&(((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.dirty)||((Ut=t.itemForm.get("ML_class_id"))==null?null:Ut.touched))),m(5),c("ngModel",t.item.batch.NH_class_id),d("ngClass",u(246,x,((zt=t.itemForm.get("NH_class_id"))==null?null:zt.invalid)&&(((zt=t.itemForm.get("NH_class_id"))==null?null:zt.dirty)||((zt=t.itemForm.get("NH_class_id"))==null?null:zt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.invalid)&&(((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.dirty)||((Kt=t.itemForm.get("NH_class_id"))==null?null:Kt.touched))),m(5),c("ngModel",t.item.batch.NL_class_id),d("ngClass",u(248,x,((Jt=t.itemForm.get("NL_class_id"))==null?null:Jt.invalid)&&(((Jt=t.itemForm.get("NL_class_id"))==null?null:Jt.dirty)||((Jt=t.itemForm.get("NL_class_id"))==null?null:Jt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.invalid)&&(((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.dirty)||((Yt=t.itemForm.get("NL_class_id"))==null?null:Yt.touched))),m(5),c("ngModel",t.item.batch.RH_class_id),d("ngClass",u(250,x,((Qt=t.itemForm.get("RH_class_id"))==null?null:Qt.invalid)&&(((Qt=t.itemForm.get("RH_class_id"))==null?null:Qt.dirty)||((Qt=t.itemForm.get("RH_class_id"))==null?null:Qt.touched)))),m(5),d("ngForOf",t.mCoffeeMillingClasses),m(3),d("ngIf",((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.invalid)&&(((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.dirty)||((Xt=t.itemForm.get("RH_class_id"))==null?null:Xt.touched))),m(18),c("ngModel",t.item.batch.milled_at),d("ngClass",u(252,x,t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched))),m(2),d("ngIf",t.itemForm.get("milled_at").invalid&&(t.itemForm.get("milled_at").dirty||t.itemForm.get("milled_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,ae,ke,te,U,z,Y,J],encapsulation:2})}};var Qi=r=>({"is-invalid":r});function na(r,o){r&1&&F(0,"app-progress")}function la(r,o){if(r&1&&(n(0,"option",17),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function ra(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function oa(r,o){if(r&1&&(n(0,"div",18),e(1,`
                  `),s(2,ra,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("miller_id"))==null||i.errors==null?null:i.errors.required)}}function aa(r,o){if(r&1&&(n(0,"option",17),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),Ce("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function ma(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function da(r,o){if(r&1&&(n(0,"div",18),e(1,`
                  `),s(2,ma,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("mill_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}var ci=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({miller_id:["",g.required],mill_movement_permit_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.millingSchedulingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mMillers=o.data.coffee_millers,this.mMovementPermits=o.data.mill_movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-milling-scheduling"]],standalone:!1,decls:65,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","miller_id",1,"col-form-label","required"],["formControlName","miller_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","mill_movement_permit_id",1,"col-form-label","required"],["formControlName","mill_movement_permit_id","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(s(0,na,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`

            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Miller:"),l(),e(19,`
                `),n(20,"select",8),e(21,`
                  `),n(22,"option",9),e(23,"--- Select miller ---"),l(),e(24,`
                  `),s(25,la,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,oa,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Mill Movement Permit:"),l(),e(38,`
                `),n(39,"select",13),e(40,`
                  `),n(41,"option",9),e(42,"--- Select permit ---"),l(),e(43,`
                  `),s(44,aa,2,4,"option",10),e(45,`
                `),l(),e(46,`
                `),s(47,da,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`

          `),l(),e(51,`
          `),n(52,"div",14),e(53,`
            `),n(54,"button",15),e(55,"Cancel"),l(),e(56,`
            `),n(57,"button",16),e(58,"Submit"),l(),e(59,`
          `),l(),e(60,`
        `),l(),e(61,`

      `),l(),e(62,`
    `),l(),e(63,`
  `),l(),e(64,`
`),l()),i&2){let _,a,v,C;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(9,Qi,((_=t.itemForm.get("miller_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("miller_id"))==null?null:_.dirty)||((_=t.itemForm.get("miller_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mMillers),m(3),d("ngIf",((a=t.itemForm.get("miller_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("miller_id"))==null?null:a.dirty)||((a=t.itemForm.get("miller_id"))==null?null:a.touched))),m(11),d("ngClass",u(11,Qi,((v=t.itemForm.get("mill_movement_permit_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("mill_movement_permit_id"))==null?null:v.dirty)||((v=t.itemForm.get("mill_movement_permit_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mMovementPermits),m(3),d("ngIf",((C=t.itemForm.get("mill_movement_permit_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("mill_movement_permit_id"))==null?null:C.dirty)||((C=t.itemForm.get("mill_movement_permit_id"))==null?null:C.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,te,U,z,Y,J],encapsulation:2})}};var Xi=r=>({"is-invalid":r});function _a(r,o){r&1&&F(0,"app-progress")}function pa(r,o){if(r&1&&(n(0,"option",17),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function ua(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ga(r,o){if(r&1&&(n(0,"div",18),e(1,`
                  `),s(2,ua,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehouse_id"))==null||i.errors==null?null:i.errors.required)}}function ca(r,o){if(r&1&&(n(0,"option",17),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),Ce("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function fa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function ha(r,o){if(r&1&&(n(0,"div",18),e(1,`
                  `),s(2,fa,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehouse_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}var fi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({warehouse_id:["",g.required],warehouse_movement_permit_id:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.warehousingSchedulingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mWarehouses=o.data.warehouses,this.mMovementPermits=o.data.warehouse_movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-warehousing-scheduling"]],standalone:!1,decls:65,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","warehouse_id",1,"col-form-label","required"],["formControlName","warehouse_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","warehouse_movement_permit_id",1,"col-form-label","required"],["formControlName","warehouse_movement_permit_id","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(s(0,_a,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`

            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Warehouse:"),l(),e(19,`
                `),n(20,"select",8),e(21,`
                  `),n(22,"option",9),e(23,"--- Select warehouse ---"),l(),e(24,`
                  `),s(25,pa,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,ga,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Warehouse Movement Permit:"),l(),e(38,`
                `),n(39,"select",13),e(40,`
                  `),n(41,"option",9),e(42,"--- Select permit ---"),l(),e(43,`
                  `),s(44,ca,2,4,"option",10),e(45,`
                `),l(),e(46,`
                `),s(47,ha,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`

          `),l(),e(51,`
          `),n(52,"div",14),e(53,`
            `),n(54,"button",15),e(55,"Cancel"),l(),e(56,`
            `),n(57,"button",16),e(58,"Submit"),l(),e(59,`
          `),l(),e(60,`
        `),l(),e(61,`

      `),l(),e(62,`
    `),l(),e(63,`
  `),l(),e(64,`
`),l()),i&2){let _,a,v,C;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(9,Xi,((_=t.itemForm.get("warehouse_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("warehouse_id"))==null?null:_.dirty)||((_=t.itemForm.get("warehouse_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mWarehouses),m(3),d("ngIf",((a=t.itemForm.get("warehouse_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("warehouse_id"))==null?null:a.dirty)||((a=t.itemForm.get("warehouse_id"))==null?null:a.touched))),m(11),d("ngClass",u(11,Xi,((v=t.itemForm.get("warehouse_movement_permit_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("warehouse_movement_permit_id"))==null?null:v.dirty)||((v=t.itemForm.get("warehouse_movement_permit_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mMovementPermits),m(3),d("ngIf",((C=t.itemForm.get("warehouse_movement_permit_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("warehouse_movement_permit_id"))==null?null:C.dirty)||((C=t.itemForm.get("warehouse_movement_permit_id"))==null?null:C.touched))),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,te,U,z,Y,J],encapsulation:2})}};var hi=r=>({"is-invalid":r});function ya(r,o){r&1&&F(0,"app-progress")}function ba(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function xa(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),s(2,ba,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("moisture_content").errors)==null?null:i.required)}}function Ca(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Sa(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),s(2,Ca,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehouse_charges").errors)==null?null:i.required)}}function Fa(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ma(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),s(2,Fa,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("warehoused_at").errors)==null?null:i.required)}}function Ea(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ta(r,o){if(r&1&&(n(0,"div",20),e(1,`
                    `),s(2,Ea,2,0,"div",0),e(3,`
                  `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("remarks").errors)==null?null:i.required)}}var vi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({moisture_content:["",g.required],warehouse_charges:["",g.required],warehoused_at:["",g.required],remarks:["",g.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.warehousingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-warehousing"]],standalone:!1,decls:79,vars:23,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","moisture_content",1,"col-form-label","required"],["formControlName","moisture_content","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","warehouse_charges",1,"col-form-label","required"],["formControlName","warehouse_charges","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"col-md-12"],["for","warehoused_at",1,"col-form-label","required"],["formControlName","warehoused_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],["role","alert",1,"invalid-feedback"]],template:function(i,t){i&1&&(s(0,ya,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
            `),n(11,"div",4),e(12,`
              `),n(13,"div",5),e(14,`
                `),n(15,"div",6),e(16,`
                  `),n(17,"label",7),e(18,"Moisture Content (%):"),l(),e(19,`
                  `),n(20,"input",8),h("ngModelChange",function(a){return f(t.item.batch.moisture_content,a)||(t.item.batch.moisture_content=a),a}),l(),e(21,`
                  `),s(22,xa,4,1,"div",9),e(23,`
                `),l(),e(24,`
              `),l(),e(25,`
              `),n(26,"div",5),e(27,`
                `),n(28,"div",6),e(29,`
                  `),n(30,"label",10),e(31,"Warehouse Charges (USD):"),l(),e(32,`
                  `),n(33,"input",11),h("ngModelChange",function(a){return f(t.item.batch.warehouse_charges,a)||(t.item.batch.warehouse_charges=a),a}),l(),e(34,`
                  `),s(35,Sa,4,1,"div",9),e(36,`
                `),l(),e(37,`
              `),l(),e(38,`
              `),n(39,"div",12),e(40,`
                `),n(41,"div",6),e(42,`
                  `),n(43,"label",13),e(44,"Warehoused At:"),l(),e(45,`
                  `),n(46,"input",14),h("ngModelChange",function(a){return f(t.item.batch.warehoused_at,a)||(t.item.batch.warehoused_at=a),a}),l(),e(47,`
                  `),s(48,Ma,4,1,"div",9),e(49,`
                `),l(),e(50,`
              `),l(),e(51,`
              `),n(52,"div",12),e(53,`
                `),n(54,"div",6),e(55,`
                  `),n(56,"label",15),e(57,"Remarks e.g., Designated, assigned warehouse, etc:"),l(),e(58,`
                  `),n(59,"textarea",16),h("ngModelChange",function(a){return f(t.item.batch.remarks,a)||(t.item.batch.remarks=a),a}),l(),e(60,`
                  `),s(61,Ta,4,1,"div",9),e(62,`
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
`),l()),i&2&&(d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),c("ngModel",t.item.batch.moisture_content),d("ngClass",u(15,hi,t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched))),m(2),d("ngIf",t.itemForm.get("moisture_content").invalid&&(t.itemForm.get("moisture_content").dirty||t.itemForm.get("moisture_content").touched)),m(11),c("ngModel",t.item.batch.warehouse_charges),d("ngClass",u(17,hi,t.itemForm.get("warehouse_charges").invalid&&(t.itemForm.get("warehouse_charges").dirty||t.itemForm.get("warehouse_charges").touched))),m(2),d("ngIf",t.itemForm.get("warehouse_charges").invalid&&(t.itemForm.get("warehouse_charges").dirty||t.itemForm.get("warehouse_charges").touched)),m(11),c("ngModel",t.item.batch.warehoused_at),d("ngClass",u(19,hi,t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched))),m(2),d("ngIf",t.itemForm.get("warehoused_at").invalid&&(t.itemForm.get("warehoused_at").dirty||t.itemForm.get("warehoused_at").touched)),m(11),c("ngModel",t.item.batch.remarks),d("ngClass",u(21,hi,t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched))),m(2),d("ngIf",t.itemForm.get("remarks").invalid&&(t.itemForm.get("remarks").dirty||t.itemForm.get("remarks").touched)),m(10),d("disabled",t.itemForm.invalid))},dependencies:[G,B,O,H,A,k,W,q,K,ae,ke,U,z,Y,J],encapsulation:2})}};var yi=r=>({"is-invalid":r});function Ia(r,o){r&1&&F(0,"app-progress")}function Pa(r,o){if(r&1&&(n(0,"option",22),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function Na(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ba(r,o){if(r&1&&(n(0,"div",23),e(1,`
                  `),s(2,Na,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("trading_method_id"))==null||i.errors==null?null:i.errors.required)}}function Aa(r,o){if(r&1&&(n(0,"option",22),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),Ce("",i.application_number," (",i.issuing_body==null?null:i.issuing_body.name,")")}}function ka(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Wa(r,o){if(r&1&&(n(0,"div",23),e(1,`
                  `),s(2,ka,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("trading_movement_permit_id"))==null||i.errors==null?null:i.errors.required)}}function qa(r,o){if(r&1&&(n(0,"option",22),e(1),l()),r&2){let i=o.$implicit;d("value",M(i.id)),m(),S(i.name)}}function La(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Ha(r,o){if(r&1&&(n(0,"div",23),e(1,`
                  `),s(2,La,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("buyer_id"))==null||i.errors==null?null:i.errors.required)}}function Ra(r,o){r&1&&(n(0,"div"),e(1,"This field is required."),l())}function Da(r,o){if(r&1&&(n(0,"div",23),e(1,`
                  `),s(2,Ra,2,0,"div",0),e(3,`
                `),l()),r&2){let i,t=p();m(2),d("ngIf",(i=t.itemForm.get("dispatched_at").errors)==null?null:i.required)}}var bi=class r{constructor(o,i,t,_,a){this.mTraceabilityService=o;this.mToastrService=i;this.router=t;this.fb=_;this.route=a;this.mProgress=P(!1);this.item={};this.itemForm=this.fb.group({trading_method_id:["",g.nullValidator],buyer_id:["",g.nullValidator],trading_movement_permit_id:["",g.nullValidator],dispatched_at:["",g.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){this.mProgress.set(!0),this.mTraceabilityService.dispatchingItem(o,this.id).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/traceabilities"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mTraceabilityService.unpaginatedItems().subscribe({next:o=>{o&&(this.mTradingMethods=o.data.coffee_trading_methods,this.mBuyers=o.data.buyers,this.mTradingMovementPermits=o.data.trading_movement_permits,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(X),y(Z),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-dispatching"]],standalone:!1,decls:97,vars:23,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","trading_method_id",1,"col-form-label","required"],["formControlName","trading_method_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","trading_movement_permit_id",1,"col-form-label","required"],["formControlName","trading_movement_permit_id","type","text",1,"form-control",3,"ngClass"],[1,"col-md-12"],["for","buyer_id",1,"col-form-label","required"],["formControlName","buyer_id","type","text",1,"form-control",3,"ngClass"],["for","dispatched_at",1,"col-form-label","required"],["formControlName","dispatched_at","type","datetime-local",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/traceabilities","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(i,t){if(i&1&&(s(0,Ia,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),b("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Trading Method:"),l(),e(19,`
                `),n(20,"select",8),e(21,`
                  `),n(22,"option",9),e(23,"--- Select method ---"),l(),e(24,`
                  `),s(25,Pa,2,3,"option",10),e(26,`
                `),l(),e(27,`
                `),s(28,Ba,4,1,"div",11),e(29,`
              `),l(),e(30,`
            `),l(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Trading Movement Permit:"),l(),e(38,`
                `),n(39,"select",13),e(40,`
                  `),n(41,"option",9),e(42,"--- Select permit ---"),l(),e(43,`
                  `),s(44,Aa,2,4,"option",10),e(45,`
                `),l(),e(46,`
                `),s(47,Wa,4,1,"div",11),e(48,`
              `),l(),e(49,`
            `),l(),e(50,`
            `),n(51,"div",14),e(52,`
              `),n(53,"div",6),e(54,`
                `),n(55,"label",15),e(56,"Buyer:"),l(),e(57,`
                `),n(58,"select",16),e(59,`
                  `),n(60,"option",9),e(61,"--- Select buyer ---"),l(),e(62,`
                  `),s(63,qa,2,3,"option",10),e(64,`
                `),l(),e(65,`
                `),s(66,Ha,4,1,"div",11),e(67,`
              `),l(),e(68,`
            `),l(),e(69,`
            `),n(70,"div",14),e(71,`
              `),n(72,"div",6),e(73,`
                `),n(74,"label",17),e(75,"Dispatched At:"),l(),e(76,`
                `),n(77,"input",18),h("ngModelChange",function(a){return f(t.item.batch.dispatched_at,a)||(t.item.batch.dispatched_at=a),a}),l(),e(78,`
                `),s(79,Da,4,1,"div",11),e(80,`
              `),l(),e(81,`
            `),l(),e(82,`

          `),l(),e(83,`
          `),n(84,"div",19),e(85,`
            `),n(86,"button",20),e(87,"Cancel"),l(),e(88,`
            `),n(89,"button",21),e(90,"Submit"),l(),e(91,`
          `),l(),e(92,`
        `),l(),e(93,`

      `),l(),e(94,`
    `),l(),e(95,`
  `),l(),e(96,`
`),l()),i&2){let _,a,v,C,E,T;d("ngIf",t.mProgress()),m(9),d("formGroup",t.itemForm),m(11),d("ngClass",u(15,yi,((_=t.itemForm.get("trading_method_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("trading_method_id"))==null?null:_.dirty)||((_=t.itemForm.get("trading_method_id"))==null?null:_.touched)))),m(5),d("ngForOf",t.mTradingMethods),m(3),d("ngIf",((a=t.itemForm.get("trading_method_id"))==null?null:a.invalid)&&(((a=t.itemForm.get("trading_method_id"))==null?null:a.dirty)||((a=t.itemForm.get("trading_method_id"))==null?null:a.touched))),m(11),d("ngClass",u(17,yi,((v=t.itemForm.get("trading_movement_permit_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("trading_movement_permit_id"))==null?null:v.dirty)||((v=t.itemForm.get("trading_movement_permit_id"))==null?null:v.touched)))),m(5),d("ngForOf",t.mTradingMovementPermits),m(3),d("ngIf",((C=t.itemForm.get("trading_movement_permit_id"))==null?null:C.invalid)&&(((C=t.itemForm.get("trading_movement_permit_id"))==null?null:C.dirty)||((C=t.itemForm.get("trading_movement_permit_id"))==null?null:C.touched))),m(11),d("ngClass",u(19,yi,((E=t.itemForm.get("buyer_id"))==null?null:E.invalid)&&(((E=t.itemForm.get("buyer_id"))==null?null:E.dirty)||((E=t.itemForm.get("buyer_id"))==null?null:E.touched)))),m(5),d("ngForOf",t.mBuyers),m(3),d("ngIf",((T=t.itemForm.get("buyer_id"))==null?null:T.invalid)&&(((T=t.itemForm.get("buyer_id"))==null?null:T.dirty)||((T=t.itemForm.get("buyer_id"))==null?null:T.touched))),m(11),c("ngModel",t.item.batch.dispatched_at),d("ngClass",u(21,yi,t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched))),m(2),d("ngIf",t.itemForm.get("dispatched_at").invalid&&(t.itemForm.get("dispatched_at").dirty||t.itemForm.get("dispatched_at").touched)),m(10),d("disabled",t.itemForm.invalid)}},dependencies:[G,j,B,O,H,A,k,W,q,K,ie,ne,ae,te,U,z,Y,J],encapsulation:2})}};function Ga(r,o){r&1&&F(0,"app-progress")}function ja(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),S(i.item.traceability_mark)}}function Va(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),S(i.item.grower==null?null:i.item.grower.name)}}function Ua(r,o){if(r&1&&(n(0,"div",12),e(1),Me(2,"date"),l()),r&2){let i=p();m(),S(Ee(2,1,i.item==null?null:i.item.created_at))}}function za(r,o){if(r&1&&(n(0,"div",12),e(1),l()),r&2){let i=p();m(),S(i.item.stage==null?null:i.item.stage.name)}}function Ka(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-aggregation"),e(3,`
                  `),l())}function Ja(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-processing"),e(3,`
                  `),l())}function Ya(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-milling-scheduling"),e(3,`
                  `),l())}function Qa(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-milling"),e(3,`
                  `),l())}function Xa(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-warehousing-scheduling"),e(3,`
                  `),l())}function Za(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-warehousing"),e(3,`
                  `),l())}function $a(r,o){r&1&&(n(0,"div"),e(1,`
                    `),F(2,"app-dispatching"),e(3,`
                  `),l())}var xi=class r{constructor(o,i,t){this.mTraceabilityService=o;this.mToastrService=i;this.route=t;this.mProgress=P(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mTraceabilityService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(i){return new(i||r)(y(R),y(L),y(V))}}static{this.\u0275cmp=N({type:r,selectors:[["app-process"]],standalone:!1,decls:86,vars:13,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-4","mb-3"],[1,"float-none","w-auto","border","px-2"],[1,"text-bold1"],[1,"text-muted"]],template:function(i,t){i&1&&(s(0,Ga,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div"),e(10,`
          `),n(11,"div",3),e(12,`
            `),n(13,"div",4),e(14,`
              `),n(15,"div",5),e(16,`
                `),n(17,"label",6),e(18,"Traceability Mark:"),l(),e(19,`
                `),s(20,ja,2,1,"div",7),e(21,`
              `),l(),e(22,`
            `),l(),e(23,`
            `),n(24,"div",4),e(25,`
              `),n(26,"div",5),e(27,`
                `),n(28,"label",6),e(29,"Grower:"),l(),e(30,`
                `),s(31,Va,2,1,"div",7),e(32,`
              `),l(),e(33,`
            `),l(),e(34,`
            `),n(35,"div",4),e(36,`
              `),n(37,"div",5),e(38,`
                `),n(39,"label",6),e(40,"Created At:"),l(),e(41,`
                `),s(42,Ua,3,3,"div",7),e(43,`
              `),l(),e(44,`
            `),l(),e(45,`
            `),n(46,"div",4),e(47,`
              `),n(48,"div",5),e(49,`
                `),n(50,"label",6),e(51,"Stage:"),l(),e(52,`
                `),s(53,za,2,1,"div",7),e(54,`
              `),l(),e(55,`
            `),l(),e(56,`
            `),n(57,"div",8),e(58,`
              `),n(59,"fieldset",9),e(60,`
                `),n(61,"legend",10)(62,"h6",11),e(63),l()(),e(64,`
                  `),s(65,Ka,4,0,"div",0),e(66,`
                  `),s(67,Ja,4,0,"div",0),e(68,`
                  `),s(69,Ya,4,0,"div",0),e(70,`
                  `),s(71,Qa,4,0,"div",0),e(72,`
                  `),s(73,Xa,4,0,"div",0),e(74,`
                  `),s(75,Za,4,0,"div",0),e(76,`
                  `),s(77,$a,4,0,"div",0),e(78,`
              `),l(),e(79,`
            `),l(),e(80,`
          `),l(),e(81,`
        `),l(),e(82,`

      `),l(),e(83,`
    `),l(),e(84,`
  `),l(),e(85,`
`),l()),i&2&&(d("ngIf",t.mProgress()),m(20),d("ngIf",t.item.traceability_mark),m(11),d("ngIf",t.item.grower),m(11),d("ngIf",t.item.created_at),m(11),d("ngIf",t.item.stage),m(10),S(t.item.status==null?null:t.item.status.alias),m(2),d("ngIf",t.item.status_id==1),m(2),d("ngIf",t.item.status_id==2),m(2),d("ngIf",t.item.status_id==3),m(2),d("ngIf",t.item.status_id==4),m(2),d("ngIf",t.item.status_id==5),m(2),d("ngIf",t.item.status_id==6),m(2),d("ngIf",t.item.status_id==7))},dependencies:[B,H,A,k,W,q,pi,ui,gi,ci,fi,vi,bi,Oe],encapsulation:2})}};var em=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:si,data:{title:"Traceabilities"}},{path:"create",component:mi,data:{title:"Traceabilities / Create"}},{path:"edit/:id",component:di,data:{title:"Traceabilities / Edit"}},{path:"show/:id",component:_i,data:{title:"Traceabilities / Show"}},{path:"process/:id",component:xi,data:{title:"Traceabilities / Process"}}],Ci=class r{static{this.\u0275fac=function(i){return new(i||r)}}static{this.\u0275mod=ri({type:r})}static{this.\u0275inj=li({imports:[ai,Si.forChild(em),Si]})}};var Zi=class r{static{this.\u0275fac=function(i){return new(i||r)}}static{this.\u0275mod=ri({type:r})}static{this.\u0275inj=li({imports:[ai,Ci,ji,ki,qi,Li,Hi,Ri,Gi,Ki,Ai]})}};export{Zi as TraceabilityModule};
