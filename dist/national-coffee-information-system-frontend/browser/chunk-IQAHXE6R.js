import{a as De}from"./chunk-YLIRXORT.js";import{a as si}from"./chunk-D5MIKHAE.js";import{b as pe,c as P,d as ue,e as ce,f as Ut,g as Ht,h as fe,i as Ae,j as _e,k as he,l as ze,m as Ne,n as Be,o as qe,p as Vt}from"./chunk-BM53EE3Q.js";import{a as ee}from"./chunk-JOK5E7DV.js";import{a as J,c as D,e as Y}from"./chunk-YB65XEJN.js";import{$ as Ot,Ca as Zt,Da as jt,Ea as Gt,G as mt,Ja as Rt,M as Ft,Q as Tt,R as Mt,X as $,Y as Q,_ as kt,c as me,ca as At,d as de,da as zt,e as V,ea as Oe,fa as Nt,g as Fe,h as wt,ia as Bt,j as Te,ka as K,la as X,na as qt,o as It,ta as Dt,v as Me,x as ke,y as W}from"./chunk-CXDIAI54.js";import{Cb as c,Cc as oe,Db as s,Dc as re,Eb as a,Fb as w,Gc as Pt,Na as vt,Ob as at,S as gt,Sa as p,Sb as A,T as we,Ub as y,W as ot,Yb as yt,Zb as Ct,_b as xt,aa as rt,ab as L,ba as st,cc as St,fb as H,gb as Ie,hc as i,ic as b,jc as le,lb as f,lc as z,ma as U,mc as N,nc as B,rc as q,sc as lt,vc as bt,wc as E,xc as Lt,yc as Et}from"./chunk-OA5LGREU.js";import{a as ht,e as ve}from"./chunk-2WH2EVR6.js";var Z=class o{constructor(n,e){this.mAppContextService=n;this.http=e}allItems(){let n=`${J.base_url}/coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}createItem(n){let e=`${J.base_url}/coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}getOneItem(n){let e=`${J.base_url}/coffee-plots/${n}`;return this.http.get(e,this.mAppContextService.getHttpOptions())}updateItem(n){let e=`${J.base_url}/coffee-plots/${n.id}`;return this.http.put(e,n,this.mAppContextService.getHttpOptions())}deleteItem(n){let e=`${J.base_url}/coffee-plots/${n.id}`;return this.http.delete(e,this.mAppContextService.getHttpOptions())}paginateItems(n){return this.http.get(n,this.mAppContextService.getHttpOptions())}searchItems(n){let e=`${J.base_url}/search-coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let n=`${J.base_url}/unpaginated-items-coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}locationsItem(){let n=`${J.base_url}/locations-coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}syncPlotItems(n){let e=`${J.base_url}/sync-gis-coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}static{this.\u0275fac=function(e){return new(e||o)(ot(D),ot(It))}}static{this.\u0275prov=gt({token:o,factory:o.\u0275fac,providedIn:"root"})}};var j=o=>({"is-invalid":o});function ai(o,n){o&1&&w(0,"app-progress")}function li(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function mi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function di(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,mi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("owner_id"))==null||e.errors==null?null:e.errors.required)}}function pi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function ui(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,pi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("size").errors)==null?null:e.required)}}function ci(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function fi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,ci,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("soil_profile").errors)==null?null:e.required)}}function _i(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function hi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function gi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,hi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("coffee_species_id"))==null||e.errors==null?null:e.errors.required)}}function vi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function yi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,vi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("number_of_coffee_trees").errors)==null?null:e.required)}}function Ci(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function xi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Si(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,xi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("cooperative_society_id"))==null||e.errors==null?null:e.errors.required)}}function bi(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function Li(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Ei(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Li,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("country_id"))==null||e.errors==null?null:e.errors.required)}}function Pi(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function wi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Ii(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,wi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("county_id"))==null||e.errors==null?null:e.errors.required)}}function Fi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Ti(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Fi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("latitude").errors)==null?null:e.required)}}function Mi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function ki(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Mi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("longitude").errors)==null?null:e.required)}}function Oi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Ai(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Oi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("geo_json_geometry").errors)==null?null:e.required)}}var Ze=class o{constructor(n,e,t,r,l){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.router=r;this.fb=l;this.mProgress=U(!1);this.itemForm=this.fb.group({owner_id:["",P.required],size:["",P.required],soil_profile:["",P.nullValidator],coffee_species_id:["",P.required],number_of_coffee_trees:["",P.nullValidator],cooperative_society_id:["",P.nullValidator],country_id:["",P.required],county_id:["",P.required],latitude:["",P.required],longitude:["",P.required],geo_json_geometry:["",P.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(n){this.mProgress.set(!0),this.mCoffeePlotService.createItem(n).subscribe({next:e=>{e&&(e.status==="success"?(this.mToastrService.success(e.message),this.router.navigateByUrl("/coffee-plots")):this.mToastrService.warning(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeePlotService.unpaginatedItems().subscribe({next:n=>{n&&(this.mUsers=n.data.users,this.mCoffeeSpecies=n.data.coffee_species,this.mCounties=n.data.counties,this.mCooperativeSocieties=n.data.cooperative_societies,this.mCountries=n.data.countries,this.mProgress.set(!1))},error:n=>{this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(L(Z),L(Y),L(D),L(ke),L(qe))}}static{this.\u0275cmp=H({type:o,selectors:[["app-create"]],standalone:!1,decls:200,vars:52,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","owner_id",1,"col-form-label","required"],["formControlName","owner_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","size",1,"col-form-label","required"],["formControlName","size","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","soil_profile",1,"col-form-label","required1"],["formControlName","soil_profile","type","text",1,"form-control",3,"ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngClass"],["for","number_of_coffee_trees",1,"col-form-label","required1"],["formControlName","number_of_coffee_trees","type","number",1,"form-control",3,"ngClass"],["for","cooperative_society_id",1,"col-form-label","required1"],["formControlName","cooperative_society_id","type","text",1,"form-control",3,"ngClass"],["for","country_id",1,"col-form-label","required"],["formControlName","country_id","type","text",1,"form-control",3,"ngClass"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngClass"],["for","latitude",1,"col-form-label","required"],["formControlName","latitude","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","longitude",1,"col-form-label","required"],["formControlName","longitude","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","geo_json_geometry",1,"col-form-label","required"],["formControlName","geo_json_geometry",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(e,t){if(e&1&&(f(0,ai,1,0,"app-progress",0),s(1,"c-row"),i(2,`
  `),s(3,"c-col",1),i(4,`
    `),s(5,"c-card",2),i(6,`
      `),s(7,"c-card-body"),i(8,`

        `),s(9,"form",3),A("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),i(10,`

          `),s(11,"div",4),i(12,`
            `),s(13,"div",5),i(14,`
              `),s(15,"div",6),i(16,`
                `),s(17,"label",7),i(18,"Owner:"),a(),i(19,`
                `),s(20,"select",8),i(21,`
                  `),s(22,"option",9),i(23,"--- Select owner ---"),a(),i(24,`
                  `),f(25,li,2,3,"option",10),i(26,`
                `),a(),i(27,`
                `),f(28,di,4,1,"div",11),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),s(32,"div",12),i(33,`
              `),s(34,"div",6),i(35,`
                `),s(36,"label",13),i(37,"Size (Hectares):"),a(),i(38,`
                `),w(39,"input",14),i(40,`
                `),f(41,ui,4,1,"div",11),i(42,`
              `),a(),i(43,`
            `),a(),i(44,`
            `),s(45,"div",12),i(46,`
              `),s(47,"div",6),i(48,`
                `),s(49,"label",15),i(50,"Soil Profile:"),a(),i(51,`
                `),w(52,"input",16),i(53,`
                `),f(54,fi,4,1,"div",11),i(55,`
              `),a(),i(56,`
            `),a(),i(57,`
            `),s(58,"div",12),i(59,`
              `),s(60,"div",6),i(61,`
                `),s(62,"label",17),i(63,"Coffee Species:"),a(),i(64,`
                `),s(65,"select",18),i(66,`
                  `),s(67,"option",9),i(68,"--- Select species ---"),a(),i(69,`
                  `),f(70,_i,2,3,"option",10),i(71,`
                `),a(),i(72,`
                `),f(73,gi,4,1,"div",11),i(74,`
              `),a(),i(75,`
            `),a(),i(76,`
            `),s(77,"div",12),i(78,`
              `),s(79,"div",6),i(80,`
                `),s(81,"label",19),i(82,"Number of Coffee Trees:"),a(),i(83,`
                `),w(84,"input",20),i(85,`
                `),f(86,yi,4,1,"div",11),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),s(90,"div",5),i(91,`
              `),s(92,"div",6),i(93,`
                `),s(94,"label",21),i(95,"Cooperative Society:"),a(),i(96,`
                `),s(97,"select",22),i(98,`
                  `),s(99,"option",9),i(100,"--- Select society ---"),a(),i(101,`
                  `),f(102,Ci,2,3,"option",10),i(103,`
                `),a(),i(104,`
                `),f(105,Si,4,1,"div",11),i(106,`
              `),a(),i(107,`
            `),a(),i(108,`
            `),s(109,"div",12),i(110,`
              `),s(111,"div",6),i(112,`
                `),s(113,"label",23),i(114,"Country:"),a(),i(115,`
                `),s(116,"select",24),i(117,`
                  `),s(118,"option",9),i(119,"--- Select country ---"),a(),i(120,`
                  `),f(121,bi,2,3,"option",10),i(122,`
                `),a(),i(123,`
                `),f(124,Ei,4,1,"div",11),i(125,`
              `),a(),i(126,`
            `),a(),i(127,`
            `),s(128,"div",12),i(129,`
              `),s(130,"div",6),i(131,`
                `),s(132,"label",25),i(133,"County:"),a(),i(134,`
                `),s(135,"select",26),i(136,`
                  `),s(137,"option",9),i(138,"--- Select county ---"),a(),i(139,`
                  `),f(140,Pi,2,3,"option",10),i(141,`
                `),a(),i(142,`
                `),f(143,Ii,4,1,"div",11),i(144,`
              `),a(),i(145,`
            `),a(),i(146,`
            `),s(147,"div",12),i(148,`
              `),s(149,"div",6),i(150,`
                `),s(151,"label",27),i(152,"Latitude:"),a(),i(153,`
                `),w(154,"input",28),i(155,`
                `),f(156,Ti,4,1,"div",11),i(157,`
              `),a(),i(158,`
            `),a(),i(159,`
            `),s(160,"div",12),i(161,`
              `),s(162,"div",6),i(163,`
                `),s(164,"label",29),i(165,"Longitude:"),a(),i(166,`
                `),w(167,"input",30),i(168,`
                `),f(169,ki,4,1,"div",11),i(170,`
              `),a(),i(171,`
            `),a(),i(172,`
            `),s(173,"div",5),i(174,`
              `),s(175,"div",6),i(176,`
                `),s(177,"label",31),i(178,"Geo Geometry/Polygons:"),a(),i(179,`
                `),w(180,"textarea",32),i(181,`
                `),f(182,Ai,4,1,"div",11),i(183,`
              `),a(),i(184,`
            `),a(),i(185,`
          `),a(),i(186,`

          `),s(187,"div",33),i(188,`
            `),s(189,"button",34),i(190,"Cancel"),a(),i(191,`
            `),s(192,"button",35),i(193,"Submit"),a(),i(194,`
          `),a(),i(195,`

        `),a(),i(196,`

      `),a(),i(197,`
    `),a(),i(198,`
  `),a(),i(199,`
`),a()),e&2){let r,l,m,d,u,h,v,_,g,x;c("ngIf",t.mProgress()),p(9),c("formGroup",t.itemForm),p(11),c("ngClass",E(30,j,((r=t.itemForm.get("owner_id"))==null?null:r.invalid)&&(((r=t.itemForm.get("owner_id"))==null?null:r.dirty)||((r=t.itemForm.get("owner_id"))==null?null:r.touched)))),p(5),c("ngForOf",t.mUsers),p(3),c("ngIf",((l=t.itemForm.get("owner_id"))==null?null:l.invalid)&&(((l=t.itemForm.get("owner_id"))==null?null:l.dirty)||((l=t.itemForm.get("owner_id"))==null?null:l.touched))),p(11),c("ngClass",E(32,j,t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched))),p(2),c("ngIf",t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched)),p(11),c("ngClass",E(34,j,t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched))),p(2),c("ngIf",t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched)),p(11),c("ngClass",E(36,j,((m=t.itemForm.get("coffee_species_id"))==null?null:m.invalid)&&(((m=t.itemForm.get("coffee_species_id"))==null?null:m.dirty)||((m=t.itemForm.get("coffee_species_id"))==null?null:m.touched)))),p(5),c("ngForOf",t.mCoffeeSpecies),p(3),c("ngIf",((d=t.itemForm.get("coffee_species_id"))==null?null:d.invalid)&&(((d=t.itemForm.get("coffee_species_id"))==null?null:d.dirty)||((d=t.itemForm.get("coffee_species_id"))==null?null:d.touched))),p(11),c("ngClass",E(38,j,t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched))),p(2),c("ngIf",t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched)),p(11),c("ngClass",E(40,j,((u=t.itemForm.get("cooperative_society_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("cooperative_society_id"))==null?null:u.dirty)||((u=t.itemForm.get("cooperative_society_id"))==null?null:u.touched)))),p(5),c("ngForOf",t.mCooperativeSocieties),p(3),c("ngIf",((h=t.itemForm.get("cooperative_society_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("cooperative_society_id"))==null?null:h.dirty)||((h=t.itemForm.get("cooperative_society_id"))==null?null:h.touched))),p(11),c("ngClass",E(42,j,((v=t.itemForm.get("country_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("country_id"))==null?null:v.dirty)||((v=t.itemForm.get("country_id"))==null?null:v.touched)))),p(5),c("ngForOf",t.mCountries),p(3),c("ngIf",((_=t.itemForm.get("country_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("country_id"))==null?null:_.dirty)||((_=t.itemForm.get("country_id"))==null?null:_.touched))),p(11),c("ngClass",E(44,j,((g=t.itemForm.get("county_id"))==null?null:g.invalid)&&(((g=t.itemForm.get("county_id"))==null?null:g.dirty)||((g=t.itemForm.get("county_id"))==null?null:g.touched)))),p(5),c("ngForOf",t.mCounties),p(3),c("ngIf",((x=t.itemForm.get("county_id"))==null?null:x.invalid)&&(((x=t.itemForm.get("county_id"))==null?null:x.dirty)||((x=t.itemForm.get("county_id"))==null?null:x.touched))),p(11),c("ngClass",E(46,j,t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched))),p(2),c("ngIf",t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched)),p(11),c("ngClass",E(48,j,t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched))),p(2),c("ngIf",t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched)),p(11),c("ngClass",E(50,j,t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched))),p(2),c("ngIf",t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched)),p(10),c("disabled",t.itemForm.invalid)}},dependencies:[me,de,V,W,ee,$,Q,K,X,fe,Ne,Be,pe,Ae,ze,ue,ce,he,_e],encapsulation:2})}};var G=o=>({"is-invalid":o});function zi(o,n){o&1&&w(0,"app-progress")}function Ni(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function Bi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function qi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Bi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("owner_id"))==null||e.errors==null?null:e.errors.required)}}function Di(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Zi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Di,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("size").errors)==null?null:e.required)}}function ji(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Gi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,ji,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("soil_profile").errors)==null?null:e.required)}}function Ri(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function Ui(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Hi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Ui,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("coffee_species_id"))==null||e.errors==null?null:e.errors.required)}}function Vi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Wi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Vi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("number_of_coffee_trees").errors)==null?null:e.required)}}function $i(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function Qi(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Ki(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Qi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("cooperative_society_id"))==null||e.errors==null?null:e.errors.required)}}function Xi(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function Ji(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function Yi(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,Ji,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("country_id"))==null||e.errors==null?null:e.errors.required)}}function en(o,n){if(o&1&&(s(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",q(e.id)),p(),b(e.name)}}function tn(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function nn(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,tn,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("county_id"))==null||e.errors==null?null:e.errors.required)}}function on(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function rn(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,on,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("latitude").errors)==null?null:e.required)}}function sn(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function an(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,sn,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("longitude").errors)==null?null:e.required)}}function ln(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function mn(o,n){if(o&1&&(s(0,"div",37),i(1,`
                  `),f(2,ln,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("geo_json_geometry").errors)==null?null:e.required)}}var We=class o{constructor(n,e,t,r,l,m){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.router=r;this.fb=l;this.route=m;this.mProgress=U(!1);this.item={};this.itemForm=this.fb.group({owner_id:["",P.required],size:["",P.required],soil_profile:["",P.nullValidator],coffee_species_id:["",P.required],number_of_coffee_trees:["",P.nullValidator],cooperative_society_id:["",P.nullValidator],country_id:["",P.required],county_id:["",P.required],latitude:["",P.required],longitude:["",P.required],geo_json_geometry:["",P.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeePlotService.getOneItem(this.id).subscribe({next:n=>{n&&(this.item=n,this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onSubmit(n){n.id=this.item.id,this.mProgress.set(!0),this.mCoffeePlotService.updateItem(n).subscribe({next:e=>{e&&(this.mToastrService.success(e.message),this.router.navigateByUrl("/coffee-plots"),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeePlotService.unpaginatedItems().subscribe({next:n=>{n&&(this.mUsers=n.data.users,this.mCoffeeSpecies=n.data.coffee_species,this.mCounties=n.data.counties,this.mCooperativeSocieties=n.data.cooperative_societies,this.mCountries=n.data.countries,this.mProgress.set(!1))},error:n=>{this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(L(Z),L(Y),L(D),L(ke),L(qe),L(Me))}}static{this.\u0275cmp=H({type:o,selectors:[["app-edit"]],standalone:!1,decls:200,vars:63,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","owner_id",1,"col-form-label","required"],["formControlName","owner_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","size",1,"col-form-label","required"],["formControlName","size","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","soil_profile",1,"col-form-label","required1"],["formControlName","soil_profile","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","number_of_coffee_trees",1,"col-form-label","required1"],["formControlName","number_of_coffee_trees","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","cooperative_society_id",1,"col-form-label","required1"],["formControlName","cooperative_society_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","country_id",1,"col-form-label","required"],["formControlName","country_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","latitude",1,"col-form-label","required"],["formControlName","latitude","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","longitude",1,"col-form-label","required"],["formControlName","longitude","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","geo_json_geometry",1,"col-form-label","required"],["formControlName","geo_json_geometry",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(e,t){if(e&1&&(f(0,zi,1,0,"app-progress",0),s(1,"c-row"),i(2,`
  `),s(3,"c-col",1),i(4,`
    `),s(5,"c-card",2),i(6,`
      `),s(7,"c-card-body"),i(8,`

        `),s(9,"form",3),A("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),i(10,`

          `),s(11,"div",4),i(12,`
            `),s(13,"div",5),i(14,`
              `),s(15,"div",6),i(16,`
                `),s(17,"label",7),i(18,"Owner:"),a(),i(19,`
                `),s(20,"select",8),B("ngModelChange",function(l){return N(t.item.owner_id,l)||(t.item.owner_id=l),l}),i(21,`
                  `),s(22,"option",9),i(23,"--- Select owner ---"),a(),i(24,`
                  `),f(25,Ni,2,3,"option",10),i(26,`
                `),a(),i(27,`
                `),f(28,qi,4,1,"div",11),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),s(32,"div",12),i(33,`
              `),s(34,"div",6),i(35,`
                `),s(36,"label",13),i(37,"Size (Hectares):"),a(),i(38,`
                `),s(39,"input",14),B("ngModelChange",function(l){return N(t.item.size,l)||(t.item.size=l),l}),a(),i(40,`
                `),f(41,Zi,4,1,"div",11),i(42,`
              `),a(),i(43,`
            `),a(),i(44,`
            `),s(45,"div",12),i(46,`
              `),s(47,"div",6),i(48,`
                `),s(49,"label",15),i(50,"Soil Profile:"),a(),i(51,`
                `),s(52,"input",16),B("ngModelChange",function(l){return N(t.item.soil_profile,l)||(t.item.soil_profile=l),l}),a(),i(53,`
                `),f(54,Gi,4,1,"div",11),i(55,`
              `),a(),i(56,`
            `),a(),i(57,`
            `),s(58,"div",12),i(59,`
              `),s(60,"div",6),i(61,`
                `),s(62,"label",17),i(63,"Coffee Species:"),a(),i(64,`
                `),s(65,"select",18),B("ngModelChange",function(l){return N(t.item.coffee_species_id,l)||(t.item.coffee_species_id=l),l}),i(66,`
                  `),s(67,"option",9),i(68,"--- Select species ---"),a(),i(69,`
                  `),f(70,Ri,2,3,"option",10),i(71,`
                `),a(),i(72,`
                `),f(73,Hi,4,1,"div",11),i(74,`
              `),a(),i(75,`
            `),a(),i(76,`
            `),s(77,"div",12),i(78,`
              `),s(79,"div",6),i(80,`
                `),s(81,"label",19),i(82,"Number of Coffee Trees:"),a(),i(83,`
                `),s(84,"input",20),B("ngModelChange",function(l){return N(t.item.number_of_coffee_trees,l)||(t.item.number_of_coffee_trees=l),l}),a(),i(85,`
                `),f(86,Wi,4,1,"div",11),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),s(90,"div",5),i(91,`
              `),s(92,"div",6),i(93,`
                `),s(94,"label",21),i(95,"Cooperative Society:"),a(),i(96,`
                `),s(97,"select",22),B("ngModelChange",function(l){return N(t.item.cooperative_society_id,l)||(t.item.cooperative_society_id=l),l}),i(98,`
                  `),s(99,"option",9),i(100,"--- Select society ---"),a(),i(101,`
                  `),f(102,$i,2,3,"option",10),i(103,`
                `),a(),i(104,`
                `),f(105,Ki,4,1,"div",11),i(106,`
              `),a(),i(107,`
            `),a(),i(108,`
            `),s(109,"div",12),i(110,`
              `),s(111,"div",6),i(112,`
                `),s(113,"label",23),i(114,"Country:"),a(),i(115,`
                `),s(116,"select",24),B("ngModelChange",function(l){return N(t.item.country_id,l)||(t.item.country_id=l),l}),i(117,`
                  `),s(118,"option",9),i(119,"--- Select country ---"),a(),i(120,`
                  `),f(121,Xi,2,3,"option",10),i(122,`
                `),a(),i(123,`
                `),f(124,Yi,4,1,"div",11),i(125,`
              `),a(),i(126,`
            `),a(),i(127,`
            `),s(128,"div",12),i(129,`
              `),s(130,"div",6),i(131,`
                `),s(132,"label",25),i(133,"County:"),a(),i(134,`
                `),s(135,"select",26),B("ngModelChange",function(l){return N(t.item.county_id,l)||(t.item.county_id=l),l}),i(136,`
                  `),s(137,"option",9),i(138,"--- Select county ---"),a(),i(139,`
                  `),f(140,en,2,3,"option",10),i(141,`
                `),a(),i(142,`
                `),f(143,nn,4,1,"div",11),i(144,`
              `),a(),i(145,`
            `),a(),i(146,`
            `),s(147,"div",12),i(148,`
              `),s(149,"div",6),i(150,`
                `),s(151,"label",27),i(152,"Latitude:"),a(),i(153,`
                `),s(154,"input",28),B("ngModelChange",function(l){return N(t.item.latitude,l)||(t.item.latitude=l),l}),a(),i(155,`
                `),f(156,rn,4,1,"div",11),i(157,`
              `),a(),i(158,`
            `),a(),i(159,`
            `),s(160,"div",12),i(161,`
              `),s(162,"div",6),i(163,`
                `),s(164,"label",29),i(165,"Longitude:"),a(),i(166,`
                `),s(167,"input",30),B("ngModelChange",function(l){return N(t.item.longitude,l)||(t.item.longitude=l),l}),a(),i(168,`
                `),f(169,an,4,1,"div",11),i(170,`
              `),a(),i(171,`
            `),a(),i(172,`
            `),s(173,"div",5),i(174,`
              `),s(175,"div",6),i(176,`
                `),s(177,"label",31),i(178,"Geo Geometry/Polygons:"),a(),i(179,`
                `),s(180,"textarea",32),B("ngModelChange",function(l){return N(t.item.geo_json_geometry,l)||(t.item.geo_json_geometry=l),l}),a(),i(181,`
                `),f(182,mn,4,1,"div",11),i(183,`
              `),a(),i(184,`
            `),a(),i(185,`
          `),a(),i(186,`

          `),s(187,"div",33),i(188,`
            `),s(189,"button",34),i(190,"Cancel"),a(),i(191,`
            `),s(192,"button",35),i(193,"Submit"),a(),i(194,`
          `),a(),i(195,`

        `),a(),i(196,`

      `),a(),i(197,`
    `),a(),i(198,`
  `),a(),i(199,`
`),a()),e&2){let r,l,m,d,u,h,v,_,g,x;c("ngIf",t.mProgress()),p(9),c("formGroup",t.itemForm),p(11),z("ngModel",t.item.owner_id),c("ngClass",E(41,G,((r=t.itemForm.get("owner_id"))==null?null:r.invalid)&&(((r=t.itemForm.get("owner_id"))==null?null:r.dirty)||((r=t.itemForm.get("owner_id"))==null?null:r.touched)))),p(5),c("ngForOf",t.mUsers),p(3),c("ngIf",((l=t.itemForm.get("owner_id"))==null?null:l.invalid)&&(((l=t.itemForm.get("owner_id"))==null?null:l.dirty)||((l=t.itemForm.get("owner_id"))==null?null:l.touched))),p(11),z("ngModel",t.item.size),c("ngClass",E(43,G,t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched))),p(2),c("ngIf",t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched)),p(11),z("ngModel",t.item.soil_profile),c("ngClass",E(45,G,t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched))),p(2),c("ngIf",t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched)),p(11),z("ngModel",t.item.coffee_species_id),c("ngClass",E(47,G,((m=t.itemForm.get("coffee_species_id"))==null?null:m.invalid)&&(((m=t.itemForm.get("coffee_species_id"))==null?null:m.dirty)||((m=t.itemForm.get("coffee_species_id"))==null?null:m.touched)))),p(5),c("ngForOf",t.mCoffeeSpecies),p(3),c("ngIf",((d=t.itemForm.get("coffee_species_id"))==null?null:d.invalid)&&(((d=t.itemForm.get("coffee_species_id"))==null?null:d.dirty)||((d=t.itemForm.get("coffee_species_id"))==null?null:d.touched))),p(11),z("ngModel",t.item.number_of_coffee_trees),c("ngClass",E(49,G,t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched))),p(2),c("ngIf",t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched)),p(11),z("ngModel",t.item.cooperative_society_id),c("ngClass",E(51,G,((u=t.itemForm.get("cooperative_society_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("cooperative_society_id"))==null?null:u.dirty)||((u=t.itemForm.get("cooperative_society_id"))==null?null:u.touched)))),p(5),c("ngForOf",t.mCooperativeSocieties),p(3),c("ngIf",((h=t.itemForm.get("cooperative_society_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("cooperative_society_id"))==null?null:h.dirty)||((h=t.itemForm.get("cooperative_society_id"))==null?null:h.touched))),p(11),z("ngModel",t.item.country_id),c("ngClass",E(53,G,((v=t.itemForm.get("country_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("country_id"))==null?null:v.dirty)||((v=t.itemForm.get("country_id"))==null?null:v.touched)))),p(5),c("ngForOf",t.mCountries),p(3),c("ngIf",((_=t.itemForm.get("country_id"))==null?null:_.invalid)&&(((_=t.itemForm.get("country_id"))==null?null:_.dirty)||((_=t.itemForm.get("country_id"))==null?null:_.touched))),p(11),z("ngModel",t.item.county_id),c("ngClass",E(55,G,((g=t.itemForm.get("county_id"))==null?null:g.invalid)&&(((g=t.itemForm.get("county_id"))==null?null:g.dirty)||((g=t.itemForm.get("county_id"))==null?null:g.touched)))),p(5),c("ngForOf",t.mCounties),p(3),c("ngIf",((x=t.itemForm.get("county_id"))==null?null:x.invalid)&&(((x=t.itemForm.get("county_id"))==null?null:x.dirty)||((x=t.itemForm.get("county_id"))==null?null:x.touched))),p(11),z("ngModel",t.item.latitude),c("ngClass",E(57,G,t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched))),p(2),c("ngIf",t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched)),p(11),z("ngModel",t.item.longitude),c("ngClass",E(59,G,t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched))),p(2),c("ngIf",t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched)),p(11),z("ngModel",t.item.geo_json_geometry),c("ngClass",E(61,G,t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched))),p(2),c("ngIf",t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched)),p(10),c("disabled",t.itemForm.invalid)}},dependencies:[me,de,V,W,ee,$,Q,K,X,fe,Ne,Be,pe,Ae,ze,ue,ce,he,_e],encapsulation:2})}};var $t=ve(si());var dn=o=>({"is-invalid":o}),pn=(o,n,e)=>({"bg-danger":o,"bg-warning":n,"bg-success":e}),un=()=>[1],cn=(o,n)=>({active:o,disabled:n});function fn(o,n){o&1&&w(0,"app-progress")}function _n(o,n){o&1&&(s(0,"div"),i(1,"This field is required."),a())}function hn(o,n){if(o&1&&(s(0,"div",24),i(1,`
                  `),f(2,_n,2,0,"div",1),i(3,`
                `),a()),o&2){let e=y();p(2),c("ngIf",e.search_term.errors==null?null:e.search_term.errors.required)}}function gn(o,n){if(o&1){let e=at();s(0,"button",37),A("click",function(){rt(e);let r=y().$implicit,l=y(2);return st(l.onDelete(r))}),w(1,"i",38),a()}}function vn(o,n){if(o&1&&(s(0,"tr"),i(1,`
                `),s(2,"td"),i(3),oe(4,"number"),a(),i(5,`
                `),s(6,"td"),i(7),a(),i(8,`
                `),s(9,"td"),i(10),a(),i(11,`
                `),i(12,`
                `),i(13,`
                `),s(14,"td"),i(15),oe(16,"number"),a(),i(17,`
                `),s(18,"td"),i(19,`
                  `),i(20,`
                  `),s(21,"span",30),i(22),a(),i(23,`
                `),a(),i(24,`
                `),s(25,"td"),i(26),oe(27,"date"),a(),s(28,"td"),i(29,`
                  `),s(30,"div",31),i(31,`
                    `),s(32,"button",32),w(33,"i",33),a(),i(34,`
                    `),s(35,"button",34),i(36," "),w(37,"i",35),a(),i(38,`
                    `),f(39,gn,2,0,"button",36),i(40,`
                  `),a(),i(41,`
                `),a(),i(42,`
              `),a()),o&2){let e=n.$implicit,t=n.index,r=y(2);p(3),le("",re(4,12,r.mPageFrom+t),"."),p(4),b(e.farmer==null?null:e.farmer.name),p(3),le("",e.size," ha"),p(5),b(re(16,14,e.tree_count)),p(6),c("ngClass",Et(18,pn,e.risk_level_id==1||e.risk_level_id==2,e.risk_level_id==3,e.risk_level_id==4||e.risk_level_id==5)),p(),b(e==null||e.risk_level==null?null:e.risk_level.name),p(4),le("",re(27,16,e.created_at),`
                `),p(6),c("routerLink",lt("/coffee-plots/show/",e.id)),p(3),c("routerLink",lt("/coffee-plots/edit/",e.id)),p(4),c("ngIf",r.mAppContextService.hasRoles(bt(22,un)))}}function yn(o,n){if(o&1&&(s(0,"div",25),i(1,`
          `),s(2,"table",26),i(3,`
            `),s(4,"thead",27),i(5,`
              `),s(6,"tr"),i(7,`
                `),s(8,"th",28),i(9,"#"),a(),i(10,`
                `),s(11,"th",28),i(12,"Farmer"),a(),i(13,`
                `),s(14,"th",28),i(15,"Size"),a(),i(16,`
                `),i(17,`
                `),s(18,"th",28),i(19,"Tree Count"),a(),i(20,`
                `),s(21,"th",28),i(22,"Risk Level"),a(),i(23,`
                `),s(24,"th",28),i(25,"Created"),a(),i(26,`
                `),s(27,"th",28),i(28,"Action"),a(),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),s(32,"tbody"),i(33,`
              `),f(34,vn,43,23,"tr",29),i(35,`
            `),a(),i(36,`
          `),a(),i(37,`
        `),a()),o&2){let e=y();p(34),c("ngForOf",e.mPlots)}}function Cn(o,n){if(o&1){let e=at();s(0,"li",41),i(1,`
              `),s(2,"a",42),A("click",function(){let r=rt(e).$implicit,l=y(2);return st(l.onChangePage(r.url))}),a(),i(3,`
            `),a()}if(o&2){let e=n.$implicit;c("ngClass",Lt(2,cn,e.active,!e.url)),p(2),c("innerHTML",e.label,vt)}}function xn(o,n){if(o&1&&(s(0,"div"),i(1,`
          `),s(2,"ul",39),i(3,`
            `),f(4,Cn,4,5,"li",40),i(5,`
          `),a(),i(6,`
        `),a()),o&2){let e=y();p(4),c("ngForOf",e.links)}}function Sn(o,n){o&1&&(i(0,`
          `),s(1,"p",43),i(2,"No items"),a(),i(3,`
        `))}var $e=class o{constructor(n,e,t){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.mPlots={};this.links=[];this.mProgress=U(!1)}ngOnInit(){this.index(),this.search_term=new Ht("",P.required),this.itemForm=new Ut({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeePlotService.allItems().subscribe({next:n=>{n&&(this.mPageFrom=n.from,this.mPlots=n.data,this.links=n.links),this.mProgress.set(!1)},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onChangePage(n){this.mProgress.set(!0),this.mCoffeePlotService.paginateItems(n).subscribe({next:e=>{e&&(this.mPageFrom=e.from,this.mPlots=e.data,this.links=e.links,this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onDelete(n){$t.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+n.size+' ha"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeePlotService.deleteItem(n).subscribe({next:r=>{r&&(this.mPlots=this.mPlots.filter(l=>l.id!==n.id),this.mToastrService.warning(r.message),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.warning(r.error.message),this.mProgress.set(!1)}}))})}onSubmit(n){this.mProgress.set(!0),this.mCoffeePlotService.searchItems(n).subscribe({next:e=>{e&&(this.mPlots=e.salutations,this.mToastrService.success(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onSearch(n){this.mProgress.set(!0),this.mCoffeePlotService.searchItems(n).subscribe({next:e=>{e&&(this.mPlots=e.data,this.mToastrService.success(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onSyncPlotItems(n,e){let t={category_id:n,data_source_id:e};this.mProgress.set(!0),this.mCoffeePlotService.syncPlotItems(t).subscribe({next:r=>{r&&(console.log(r),this.mToastrService.success(r.message),this.index(),this.mProgress.set(!1))},error:r=>{r.error.message&&this.mToastrService.error(r.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(L(Z),L(Y),L(D))}}static{this.\u0275cmp=H({type:o,selectors:[["app-index"]],standalone:!1,decls:86,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-plots/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],["role","group","aria-label","Basic example",1,"btn-group"],[2,"display","inline"],["cButton","","cDropdownToggle","",1,"btn","btn-light","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-sync"],["cDropdownMenu","",1,"border-0"],["cDropdownItem","",1,"btn-icon",3,"click"],["routerLink","/coffee-plots/locations",1,"btn","btn-dark","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-map-pin"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(e,t){if(e&1&&(f(0,fn,1,0,"app-progress",1),s(1,"c-row"),i(2,`
  `),s(3,"c-col",2),i(4,`
    `),s(5,"c-card",3),i(6,`
      `),s(7,"c-card-header"),i(8,`
        `),s(9,"div",4),i(10,`
          `),s(11,"div",5),i(12,`
            `),s(13,"a",6),i(14,`
              `),w(15,"i",7),i(16,` Add
            `),a(),i(17,`
            `),s(18,"div",8),i(19,`
              `),s(20,"c-dropdown",9),i(21,`
                `),s(22,"button",10),i(23,`
                  `),w(24,"i",11),i(25,` Plots/Forests
                `),a(),i(26,`
                `),s(27,"ul",12),i(28,`
                    `),s(29,"li",13),A("click",function(){return t.onSyncPlotItems("1","1")}),i(30,"GPS Surveys > 4ha"),a(),i(31,`
                    `),s(32,"li",13),A("click",function(){return t.onSyncPlotItems("0","1")}),i(33,"GPS Surveys < 4ha"),a(),i(34,`
                    `),s(35,"li",13),A("click",function(){return t.onSyncPlotItems("1","2")}),i(36,"Remote Sensing > 4ha"),a(),i(37,`
                    `),s(38,"li",13),A("click",function(){return t.onSyncPlotItems("0","2")}),i(39,"Remote Sensing < 4ha"),a(),i(40,`
                `),a(),i(41,`
                `),i(42,`
              `),a(),i(43,`
              `),s(44,"a",14),i(45,`
                `),w(46,"i",15),i(47,` Map
              `),a(),i(48,`
            `),a(),i(49,`
          `),a(),i(50,`
          `),s(51,"div"),i(52,`
            `),s(53,"form",16),A("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),i(54,`
              `),s(55,"div",17),i(56,`
                `),w(57,"input",18),i(58,`
                `),s(59,"div",19),i(60,`
                  `),s(61,"button",20),i(62,`
                    `),w(63,"i",21),i(64,`
                  `),a(),i(65,`
                `),a(),i(66,`
                `),f(67,hn,4,1,"div",22),i(68,`
              `),a(),i(69,`
            `),a(),i(70,`
          `),a(),i(71,`
        `),a(),i(72,`
      `),a(),i(73,`
      `),s(74,"c-card-body"),i(75,`

        `),f(76,yn,38,1,"div",23),i(77,`

        `),f(78,xn,7,1,"div",1),i(79,`

        `),f(80,Sn,4,0,"ng-template",null,0,Pt),i(82,`

      `),a(),i(83,`
    `),a(),i(84,`
  `),a(),i(85,`
`),a()),e&2){let r=St(81);c("ngIf",t.mProgress()),p(53),c("formGroup",t.itemForm),p(4),c("ngClass",E(7,dn,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),p(10),c("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),p(9),c("ngIf",t.mPlots.length>0)("ngIfElse",r),p(2),c("ngIf",t.links)}},dependencies:[me,de,V,W,ee,Tt,$,Q,kt,K,X,jt,Zt,fe,pe,ue,ce,he,_e,Oe,Nt,At,zt,wt,Fe],styles:[".dropdown-submenu[_ngcontent-%COMP%]{position:relative}.dropdown-submenu[_ngcontent-%COMP%] > .dropdown-menu[_ngcontent-%COMP%]{top:0;left:100%;margin-top:-1px;display:none}.dropdown-submenu[_ngcontent-%COMP%]:hover > .dropdown-menu[_ngcontent-%COMP%]{display:block}.dropdown-submenu[_ngcontent-%COMP%] > .dropdown-item[_ngcontent-%COMP%]{cursor:pointer}"]})}};function bn(o,n){o&1&&w(0,"app-progress")}function Ln(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.farmer==null?null:e.item.farmer.name)}}function En(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),le("",e.item.size," ha")}}function Pn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.soil_profile)}}function wn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.coffee_species==null?null:e.item.coffee_species.name)}}function In(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.cooperative_society==null?null:e.item.cooperative_society.name)}}function Fn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.country==null?null:e.item.country.name)}}function Tn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.county==null?null:e.item.county.name)}}function Mn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.latitude)}}function kn(o,n){if(o&1&&(s(0,"div",11),i(1),a()),o&2){let e=y();p(),b(e.item.longitude)}}function On(o,n){if(o&1&&(s(0,"div",11),i(1),oe(2,"date"),a()),o&2){let e=y();p(),b(re(2,1,e.item.created_at))}}function An(o,n){if(o&1&&(s(0,"div",11),i(1),oe(2,"date"),a()),o&2){let e=y();p(),b(re(2,1,e.item.updated_at))}}var Qe=class o{constructor(n,e,t,r){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.route=r;this.mProgress=U(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeePlotService.getOneItem(this.id).subscribe({next:n=>{n&&(this.item=n,this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(L(Z),L(Y),L(D),L(Me))}}static{this.\u0275cmp=H({type:o,selectors:[["app-show"]],standalone:!1,decls:145,vars:12,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],[1,"text-muted"]],template:function(e,t){e&1&&(f(0,bn,1,0,"app-progress",0),s(1,"c-row"),i(2,`
  `),s(3,"c-col",1),i(4,`
    `),s(5,"c-card",2),i(6,`
      `),s(7,"c-card-body"),i(8,`

        `),s(9,"div"),i(10,`
          `),s(11,"div",3),i(12,`
            `),s(13,"div",4),i(14,`
              `),s(15,"div",5),i(16,`
                `),s(17,"label",6),i(18,"Owner:"),a(),i(19,`
                `),f(20,Ln,2,1,"div",7),i(21,`
              `),a(),i(22,`
            `),a(),i(23,`
            `),s(24,"div",4),i(25,`
              `),s(26,"div",5),i(27,`
                `),s(28,"label",6),i(29,"Size:"),a(),i(30,`
                `),f(31,En,2,1,"div",7),i(32,`
              `),a(),i(33,`
            `),a(),i(34,`
            `),s(35,"div",4),i(36,`
              `),s(37,"div",5),i(38,`
                `),s(39,"label",6),i(40,"Soil Profile:"),a(),i(41,`
                `),f(42,Pn,2,1,"div",7),i(43,`
              `),a(),i(44,`
            `),a(),i(45,`
            `),s(46,"div",4),i(47,`
              `),s(48,"div",5),i(49,`
                `),s(50,"label",6),i(51,"Coffee Species:"),a(),i(52,`
                `),f(53,wn,2,1,"div",7),i(54,`
              `),a(),i(55,`
            `),a(),i(56,`
            `),s(57,"div",8),i(58,`
              `),s(59,"div",5),i(60,`
                `),s(61,"label",6),i(62,"Cooperative Society:"),a(),i(63,`
                `),f(64,In,2,1,"div",7),i(65,`
              `),a(),i(66,`
            `),a(),i(67,`
            `),s(68,"div",4),i(69,`
              `),s(70,"div",5),i(71,`
                `),s(72,"label",6),i(73,"Country:"),a(),i(74,`
                `),f(75,Fn,2,1,"div",7),i(76,`
              `),a(),i(77,`
            `),a(),i(78,`
            `),s(79,"div",4),i(80,`
              `),s(81,"div",5),i(82,`
                `),s(83,"label",6),i(84,"County:"),a(),i(85,`
                `),f(86,Tn,2,1,"div",7),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),s(90,"div",4),i(91,`
              `),s(92,"div",5),i(93,`
                `),s(94,"label",6),i(95,"Latitude:"),a(),i(96,`
                `),f(97,Mn,2,1,"div",7),i(98,`
              `),a(),i(99,`
            `),a(),i(100,`
            `),s(101,"div",4),i(102,`
              `),s(103,"div",5),i(104,`
                `),s(105,"label",6),i(106,"Longitude:"),a(),i(107,`
                `),f(108,kn,2,1,"div",7),i(109,`
              `),a(),i(110,`
            `),a(),i(111,`
            `),s(112,"div",4),i(113,`
              `),s(114,"div",5),i(115,`
                `),s(116,"label",6),i(117,"Created At:"),a(),i(118,`
                `),f(119,On,3,3,"div",7),i(120,`
              `),a(),i(121,`
            `),a(),i(122,`
            `),s(123,"div",4),i(124,`
              `),s(125,"div",5),i(126,`
                `),s(127,"label",6),i(128,"Updated At:"),a(),i(129,`
                `),f(130,An,3,3,"div",7),i(131,`
              `),a(),i(132,`
            `),a(),i(133,`
          `),a(),i(134,`
          `),s(135,"div",9),i(136,`
            `),s(137,"button",10),i(138,"Cancel"),a(),i(139,`
          `),a(),i(140,`
        `),a(),i(141,`

      `),a(),i(142,`
    `),a(),i(143,`
  `),a(),i(144,`
`),a()),e&2&&(c("ngIf",t.mProgress()),p(20),c("ngIf",t.item.owner),p(11),c("ngIf",t.item.size),p(11),c("ngIf",t.item.soil_profile),p(11),c("ngIf",t.item.coffee_species_id),p(11),c("ngIf",t.item.cooperative_society_id),p(11),c("ngIf",t.item.country),p(11),c("ngIf",t.item.county),p(11),c("ngIf",t.item.latitude),p(11),c("ngIf",t.item.longitude),p(11),c("ngIf",t.item.created_at),p(11),c("ngIf",t.item.updated_at))},dependencies:[V,W,ee,$,Q,K,X,Fe],encapsulation:2})}};var k=ve(De());var C=ve(De(),1);var xe=class{constructor(n){this._radius=n,this._sqRadius=n*n,this._cellSize=2*n,this._rows=new Map}addObject(n,e){let t=this._getCoord(e.x),r=this._getCoord(e.y),l=this._rows.get(r);l||(l=new Map,this._rows.set(r,l));let m=l.get(t);m||(m=[],l.set(t,m)),m.push(n,e.x,e.y)}removeObject(n,e){let t=this._getCoord(e.x),r=this._getCoord(e.y),l=this._rows.get(r),m=l?.get(t);if(!l||!m)return!1;for(let d=0;d<m.length;d+=3)if(m[d]===n){if(m.length===3)l.delete(t),l.size===0&&this._rows.delete(r);else{for(let u=d+3;u<m.length;u++)m[u-3]=m[u];m.length-=3}return!0}return!1}getNearObject(n){let e=n.x,t=n.y,r=this._getCoord(e-this._radius),l=this._getCoord(t-this._radius),m=this._sqRadius,d=null;for(let u=0;u<2;u++){let h=this._rows.get(l+u);if(h)for(let v=0;v<2;v++){let _=h.get(r+v);if(_)for(let g=0;g<_.length;g+=3){let x=_[g+1]-e,F=_[g+2]-t,M=x*x+F*F;(M<m||M<=m&&d===null)&&(m=M,d=_[g])}}}return d}_getCoord(n){let e=Math.floor(n/this._cellSize);return isFinite(e)?e:n}};var S=ve(De(),1);var Qt={getDistant(o,n){let e=n[1].lat-n[0].lat;return(n[0].lng-n[1].lng)*(o.lat-n[0].lat)+e*(o.lng-n[0].lng)},findMostDistantPointFromBaseLine(o,n){let e=[],t=0,r=null,l,m,d;for(l=n.length-1;l>=0;l--){if(m=n[l],d=this.getDistant(m,o),d>0)e.push(m);else continue;d>t&&(t=d,r=m)}return{maxPoint:r,newPoints:e}},buildConvexHull(o,n){let e=this.findMostDistantPointFromBaseLine(o,n);return e.maxPoint?[...this.buildConvexHull([o[0],e.maxPoint],e.newPoints),...this.buildConvexHull([e.maxPoint,o[1]],e.newPoints)]:[o[0]]},getConvexHull(o){if(o.length===0)return[];let n=-1/0,e=1/0,t=-1/0,r=1/0,l=o[0],m=o[0],d=o[0],u=o[0],h,v,_;for(_=o.length-1;_>=0;_--){let g=o[_];g.lat>n&&(l=g,n=g.lat),g.lat<e&&(m=g,e=g.lat),g.lng>t&&(d=g,t=g.lng),g.lng<r&&(u=g,r=g.lng)}return e!==n?(v=m,h=l):(v=u,h=d),[...this.buildConvexHull([v,h],o),...this.buildConvexHull([h,v],o)]}};var zn=S.version.startsWith("1."),I=new WeakMap,Nn=.5;function Bn(o){let n=o?.getElement();return n instanceof SVGGeometryElement?n:null}var ae="leaflet.markercluster",pt=250,Yt="cubic-bezier(0,0,0.25,1)",Kt;function ei(){return Kt??=window.matchMedia("(prefers-reduced-motion: reduce)"),Kt.matches}function ti(o){let n=o._shadow;return[o.getElement(),n].filter(e=>e!=null)}function ne(o){return(o instanceof S.Marker||o instanceof S.Path)&&!!o.getElement()}function Se(o){return o instanceof S.Marker?o.options.opacity??1:1}function Xt(o){return o?Array.isArray(o)?new S.Point(o[0],o[1]):new S.Point(o.x,o.y):new S.Point(0,0)}function Jt(o){return`${o.x}px ${o.y}px`}function O(o,n,e,t,r,l=!1){let m=new S.Point(0,0);for(let d of ti(o))(n||e)&&!ei()&&d.animate({translate:[Jt(n??m),Jt(e??m)]},l?{duration:pt,easing:Yt,id:ae}:{duration:r,easing:"ease-out",id:ae}),t!==void 0&&d.animate([{opacity:t,offset:0}],{duration:r,easing:"ease-in",id:ae})}function ut(o,n=!1){for(let e of o)for(let t of e.getAnimations({subtree:n}))t.id===ae&&t.cancel()}function be(o){ne(o)&&ut(ti(o))}function dt(o,n,e,t=!1){let r=o.options.opacity;n||o.setStyle({opacity:0});let l=Bn(o);if(l){if(!ei()){let m=`${l.getTotalLength()+.1}`,d={strokeDasharray:m,strokeDashoffset:m},u={strokeDasharray:m,strokeDashoffset:"0"};l.animate(n?[d,u]:[u,d],t?{duration:pt,easing:Yt,id:ae}:{duration:e,easing:"ease-out",id:ae})}l.animate([{strokeOpacity:n?0:r,offset:0}],{duration:e,easing:"ease-in",id:ae})}}function Ke(o,n,e){return n.subtract(o.latLngToLayerPoint(e.getLatLng()).round())}var T=class o extends S.Marker{constructor(n,e,t,r){super(t?t.getLatLng():new S.LatLng(0,0),{pane:n.options.clusterPane}),this._gridPoint=void 0,this.options.icon=this,this._group=n,this._zoom=e,this._markers=[],this._childClusters=[],this._childCount=0,this._iconNeedsUpdate=!0,this._boundsNeedUpdate=!0,this._fading=!1,this._bounds=new S.LatLngBounds,this._parent=void 0,this._iconObj=void 0,t&&this._addChild(t),r&&this._addChild(r)}getAllChildMarkers(n,e){return this._getChildren(n||[],e)}_getChildren(n=[],e=!1){for(let r=this._childClusters.length-1;r>=0;r--)this._childClusters[r]._getChildren(n,e);let t=this._group._dragging;for(let r=this._markers.length-1;r>=0;r--)e&&t.has(this._markers[r])||n.push(this._markers[r]);return n}getChildCount(){return this._childCount}zoomToBounds(n){let e=this._childClusters.slice(),t=this._zoom+1,r=this._group._map,l=n??{},m=Xt(l.paddingTopLeft||l.padding).add(Xt(l.paddingBottomRight||l.padding)),d=r.getBoundsZoom(this._bounds,!1,m),u=r.getZoom();for(;e.length>0&&d>t;)t++,e=e.flatMap(h=>h._childClusters);d>t?r.setView(this.getLatLng(),t):d<=u?r.setView(this.getLatLng(),u+1):r.fitBounds(this._bounds,n)}getBounds(){let n=new S.LatLngBounds;return n.extend(this._bounds),n}getConvexHull(){return Qt.getConvexHull(this._getChildren().map(n=>n.getLatLng()))}_updateIcon(){this._iconNeedsUpdate=!0,this.getElement()&&this.setIcon(this.options.icon)}createIcon(){return(this._iconNeedsUpdate||!this._iconObj)&&(this._iconObj=this._group.options.iconCreateFunction(this),this._iconNeedsUpdate=!1),this._iconObj.createIcon()}createShadow(){return this._iconObj.createShadow()}_getPopupAnchor(){return this._withIconObj(()=>super._getPopupAnchor())}_getTooltipAnchor(n){return this._withIconObj(()=>super._getTooltipAnchor(n))}_withIconObj(n){let e=this.options,t=e.icon;this._iconObj??=this._group.options.iconCreateFunction(this),e.icon=this._iconObj;try{return n()}finally{e.icon=t}}_initIcon(){super._initIcon();let n=this._group,e=this._icon;e.setAttribute("aria-label",n.options.clusterLabel(this)),n._spiderfiesOnClick(this)?e.setAttribute("aria-expanded",`${n._spiderfied===this}`):e.removeAttribute("aria-expanded"),n.options.showCoverageOnHover&&S.DomEvent.on(e,{focus:this._showCoverage,blur:this._hideCoverage},this)}_removeIcon(){this._icon?.contains(document.activeElement)&&this._map?.getContainer().focus({preventScroll:!0}),super._removeIcon()}_showCoverage(){this._group._showCoverage({layer:this})}_hideCoverage(){this._group._hideCoverage()}_setExpanded(n){let e=this._icon;if(!e)return;e.setAttribute("aria-expanded",`${n}`);let t=document.activeElement;!n&&t&&this._getChildren().some(r=>r.getElement?.()?.contains(t))&&e.focus({preventScroll:!0})}_addChild(n){let e=1;n instanceof o?(this._childClusters.push(n),n._parent=this,e=n._childCount):this._markers.push(n);let t=this;for(;t;)t._childCount+=e,t._iconNeedsUpdate=!0,t._boundsNeedUpdate=!0,t=t._parent}_recalculateBounds(){let n=this._markers,e=this._childClusters,t=this._childCount,r=0,l=0;if(this._bounds=new S.LatLngBounds,t!==0){for(let m=0;m<n.length;m++){let d=n[m].getLatLng();this._bounds.extend(d),r+=d.lat,l+=d.lng}for(let m=0;m<e.length;m++){let d=e[m];d._boundsNeedUpdate&&d._recalculateBounds(),this._bounds.extend(d._bounds);let u=d._wLatLng,h=d._childCount;r+=u.lat*h,l+=u.lng*h}this._wLatLng=new S.LatLng(r/t,l/t),this._latlng=this._wLatLng,this._boundsNeedUpdate=!1}}_addToMap(){this._group._featureGroup.addLayer(this)}_recursivelyAnimateChildrenIn(n,e,t){let r=this._group._map,l=m=>{if(ne(m)){let d=Se(m);m.clusterHide(),O(m,null,Ke(r,e,m),d,this._group.options.animationDuration)}};this._recursively(n,this._group._minZoom,t-1,m=>{for(let d=m._markers.length-1;d>=0;d--)l(m._markers[d])},m=>{for(let d=m._childClusters.length-1;d>=0;d--)l(m._childClusters[d])})}_recursivelyAnimateChildrenInAndAddSelfToMap(n,e,t,r,l){this._recursively(n,l,t,m=>{m._recursivelyAnimateChildrenIn(n,m._group._map.latLngToLayerPoint(m.getLatLng()).round(),r),m._addToMap(),m._isSingleParent()&&r-1===l?m._recursivelyRemoveChildrenFromMap(e,t,r):O(m,null,null,0,m._group.options.animationDuration)})}_recursivelyAddChildrenToMap(n,e,t){let r=this._group,l=n&&r._map.latLngToLayerPoint(n).round();this._recursively(t,r._minZoom-1,e,m=>{if(e!==m._zoom)for(let d=m._markers.length-1;d>=0;d--){let u=m._markers[d];t.contains(u.getLatLng())&&(r._featureGroup.addLayer(u),l&&ne(u)&&O(u,Ke(r._map,l,u),null,0,r.options.animationDuration))}},m=>{m._addToMap(),l&&O(m,Ke(r._map,l,m),null,void 0,r.options.animationDuration)})}_recursivelyRemoveChildrenFromMap(n,e,t,r,l){this._recursively(n,e-1,t-1,m=>{for(let d=m._markers.length-1;d>=0;d--){let u=m._markers[d];(!r||!r.contains(u.getLatLng()))&&!(l&&m._group._keepForPopup(u))&&(m._group._featureGroup.removeLayer(u),u.clusterShow&&u.clusterShow())}},m=>{for(let d=m._childClusters.length-1;d>=0;d--){let u=m._childClusters[d];(!r||!r.contains(u.getLatLng()))&&!(l&&m._group._keepForPopup(u))&&(m._group._featureGroup.removeLayer(u),u.clusterShow&&u.clusterShow())}})}_recursively(n,e,t,r,l){let m=this._childClusters,d=this._zoom;if(e<=d&&(r&&r(this),l&&d===t&&l(this)),d<e||d<t)for(let u=m.length-1;u>=0;u--){let h=m[u];h._boundsNeedUpdate&&h._recalculateBounds(),n.intersects(h._bounds)&&h._recursively(n,e,t,r,l)}}_isSingleParent(){return this._childClusters.length>0&&this._childClusters[0]._childCount===this._childCount}spiderfy(){let n=this._group;if(n._spiderfied===this||n._inZoomAnimation)return;let e=this._getChildren([],!0),t=n._map.latLngToLayerPoint(this.getLatLng()),r=this,l;n._unspiderfy(),n._spiderfied=this,this._setExpanded(!0),n.options.spiderfyShapePositions?l=n.options.spiderfyShapePositions(e.length,t):e.length>=r._circleSpiralSwitchover?l=r._generatePointsSpiral(e.length,t):(t.y+=10,l=r._generatePointsCircle(e.length,t)),this._animationSpiderfy(e,l);let m=this._icon;if(m){let d=e.map(u=>u.getElement?.());m.after(...d.filter(u=>u?.parentNode===m.parentNode))}}unspiderfy(){this._unspiderfy()}_unspiderfy(n=!1){if(this._fading){this._noanimationUnspiderfy();return}this._group._inZoomAnimation||(this._setExpanded(!1),this._animationUnspiderfy(n),this._group._spiderfied=null)}_generatePointsCircle(n,e){let t=this._group.options.spiderfyDistanceMultiplier*this._circleFootSeparation*(2+n),r=this._2PI/n,l=[],m=t/this._2PI;m=Math.max(m,35),l.length=n;for(let d=0;d<n;d++){let u=this._circleStartAngle+d*r;l[d]=new S.Point(e.x+m*Math.cos(u),e.y+m*Math.sin(u)).round()}return l}_generatePointsSpiral(n,e){let t=this._group.options.spiderfyDistanceMultiplier,r=t*this._spiralFootSeparation,l=t*this._spiralLengthFactor*this._2PI,m=[],d=t*this._spiralLengthStart,u=0;m.length=n;for(let h=n;h>=0;h--)h<n&&(m[h]=new S.Point(e.x+d*Math.cos(u),e.y+d*Math.sin(u)).round()),u+=r/d+h*5e-4,d+=l/u;return m}_fadeUnspiderfy(){let n=this._group,e=n.options.animationDuration;this._fading=!0,this.setOpacity(1),O(this,null,null,n.options.spiderfiedClusterOpacity,e);for(let t of this._getChildren([],!0)){let r=n._spiders.get(t);if(r){if(t.closePopup(),ne(t)){let l=Se(t);t.clusterHide(),O(t,null,null,l,e)}dt(r.leg,!1,e)}}}_noanimationUnspiderfy(){let n=this._group,e=n._map,t=n._featureGroup,r=n._spiders,l=this._getChildren([],!0);this._setExpanded(!1),this._fading=!1,n._ignoreMove=!0,this.setOpacity(1);for(let m=l.length-1;m>=0;m--){let d=l[m],u=r.get(d);u&&(be(d),d.clusterShow?.()),t.removeLayer(d),u&&(r.delete(d),u.latlng&&d.setLatLng(u.latlng),d.setZIndexOffset&&d.setZIndexOffset(0),e.removeLayer(u.leg))}n.fire("unspiderfied",{cluster:this,markers:l}),n._ignoreMove=!1,n._spiderfied=null}_animationSpiderfy(n,e){let t=this._group,r=t._map,l=t._featureGroup,m=this.getLatLng(),d=r.latLngToLayerPoint(m).round(),u=t.options.animationDuration,h=ht({},t.options.spiderLegPolylineOptions);h.opacity??=Nn,t._ignoreMove=!0,t._animationStart();for(let v=0;v<n.length;v++){let _=n[v],g=r.layerPointToLatLng(e[v]),x=new S.Polyline([m,g],h);r.addLayer(x),t._spiders.set(_,{leg:x,latlng:_.getLatLng()}),dt(x,!0,u),_.setZIndexOffset&&_.setZIndexOffset(1e6),_.setLatLng(g),l.addLayer(_),ne(_)&&O(_,Ke(r,d,_),null,0,u)}this.setOpacity(t.options.spiderfiedClusterOpacity),O(this,null,null,1,u),t._ignoreMove=!1,setTimeout(()=>{t._animationEnd(),t.fire("spiderfied",{cluster:this,markers:n})},u)}_animationUnspiderfy(n){let e=this._group,t=e._map,r=e._featureGroup,l=e._spiders,m=n?pt-50:e.options.animationDuration,d=this._getChildren([],!0),u=v=>t.latLngToLayerPoint(v).round(),h=u(this.getLatLng());e._ignoreMove=!0,e._animationStart(),this.setOpacity(1),O(this,null,null,e.options.spiderfiedClusterOpacity,m);for(let v=d.length-1;v>=0;v--){let _=d[v],g=l.get(_),x=g?.latlng;if(!g||!x)continue;_.closePopup();let F=u(x),M=n?F:u(_.getLatLng());if(_.setLatLng(x),g.latlng=null,ne(_)){let R=Se(_);_.clusterHide(),O(_,M.subtract(F),h.subtract(F),R,m,n)}else r.removeLayer(_);dt(g.leg,!1,m,n)}e._ignoreMove=!1,setTimeout(()=>{let v=0;for(let _=d.length-1;_>=0;_--)l.has(d[_])&&v++;for(let _=d.length-1;_>=0;_--){let g=d[_],x=l.get(g);x&&(g.clusterShow&&g.clusterShow(),be(g),g.setZIndexOffset&&g.setZIndexOffset(0),v>1&&r.removeLayer(g),t.removeLayer(x.leg),l.delete(g))}e._animationEnd(),e.fire("unspiderfied",{cluster:this,markers:d})},m)}};zn&&(T.prototype.options=Object.create(S.Marker.prototype.options));T.mergeOptions(S.Icon.defaultOptions??S.Icon.prototype.options);Object.assign(T.prototype,{_2PI:Math.PI*2,_circleFootSeparation:25,_circleStartAngle:0,_spiralFootSeparation:28,_spiralLengthStart:11,_spiralLengthFactor:5,_circleSpiralSwitchover:9});var Xe=class extends T{_animationSpiderfy(n,e){let t=this._group,r=t._map,l=t._featureGroup,m=this._group.options.spiderLegPolylineOptions;t._ignoreMove=!0;for(let d=0;d<n.length;d++){let u=r.layerPointToLatLng(e[d]),h=n[d],v=new S.Polyline([this.getLatLng(),u],m);r.addLayer(v),t._spiders.set(h,{leg:v,latlng:h.getLatLng()}),h.setLatLng(u),h.setZIndexOffset&&h.setZIndexOffset(1e6),l.addLayer(h)}this.setOpacity(t.options.spiderfiedClusterOpacity),t._ignoreMove=!1,t.fire("spiderfied",{cluster:this,markers:n})}_animationUnspiderfy(){this._noanimationUnspiderfy()}_fadeUnspiderfy(){this._noanimationUnspiderfy()}};var ge=ve(De(),1);ge.Marker.include({clusterHide(){let o=this.options.opacity;return this.setOpacity(0),this.options.opacity=o,this},clusterShow(){return this.setOpacity(this.options.opacity)},refreshIconOptions(o,n){let e=this.options.icon;return ge.Util.setOptions(e,o),this.setIcon(e),n&&I.get(this)?._group.refreshClusters(this),this}});ge.Path.include({clusterHide(){return this._path&&(this._path.style.opacity="0"),this},clusterShow(){return this._path&&(this._path.style.opacity=""),this}});var Ee=C.version.startsWith("1."),ii=Ee?"clusterclick clusterkeypress":"clusterclick",qn=Ee?{}:{pointerover:"mouseover",pointerout:"mouseout"};function ni(o){return`cluster${qn[o]??o}`}function Le(o){return!!o.getLatLng}function Je(o){let n=[];for(let e of o)e instanceof C.LayerGroup?n.push(...Je(e.getLayers())):n.push(e);return n}var Dn=new C.LatLngBounds(new C.LatLng(-1/0,-1/0),new C.LatLng(1/0,1/0));function oi(o,n){let e=this._getExpandedVisibleBounds(),t=r=>{this._featureGroup.removeLayer(r),r.clusterShow?.()};this._topClusterLevel._recursively(this._currentShownBounds,this._minZoom-1,o-1,r=>{for(let l of r._markers)(r._zoom>=n||!e.contains(l.getLatLng()))&&t(l)},r=>r._childClusters.forEach(t)),this._topClusterLevel._recursivelyAddChildrenToMap(null,n,e),this.fire("animationend")}var Zn={_animationStart(){},_animationZoomIn:oi,_animationZoomOut:oi,_animationAddLayer(o,n){this._animationAddLayerNonAnimated(o,n)}},Pe=(()=>{class o extends C.FeatureGroup{static initHooks=!0;constructor(e){super(Ee?e:void 0),Ee||(this._initGroup(e),this.callInitHooks())}_initGroup(e){C.Util.setOptions(this,e),this.options.iconCreateFunction||(this.options.iconCreateFunction=this._defaultIconCreateFunction),this._featureGroup=new C.FeatureGroup,this._featureGroup.addEventParent(this),this._nonPointGroup=new C.FeatureGroup,this._nonPointGroup.addEventParent(this),this._inZoomAnimation=0,this._ignoreMove=!1,this._needsClustering=new Set,this._queue=[],this._queueTimeout=null,this._spiderfied=null,this._spiders=new Map,this._shownPolygon=null,this._dragging=new Set,this._moving=null,this._keptForPopup=new Set,this._generation=0;let t=this.options.animate;t||Object.assign(this,Zn),this._markerCluster=t?T:Xe}addLayer(e){if(e instanceof C.LayerGroup)return this.addLayers([e]);let t=e;if(!Le(t))return this._nonPointGroup.addLayer(t),this.fire("layeradd",{layer:t}),this;if(this.hasLayer(t))return this;if(I.get(t)?._group.removeLayer(t),!this._map)return this._needsClustering.add(t),this.fire("layeradd",{layer:t}),this;let r=this._addLayer(t);this._unspiderfyIfIn(r),this.fire("layeradd",{layer:t}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons();let l=this._zoom,m=t;for(;r&&r._zoom>=l;)m=r,r=r._parent;let d=this._currentShownBounds.contains(m.getLatLng());return t===this._moving&&!(d&&m===t)&&this._featureGroup.removeLayer(t),d&&(this.options.animateAddingMarkers?this._animationAddLayer(t,m):this._animationAddLayerNonAnimated(t,m)),this}removeLayer(e){if(typeof e=="number"){let l=this.getLayer(e);return l?this.removeLayer(l):this}if(e instanceof C.LayerGroup)return this.removeLayers([e]);let t=e;if(!Le(t))return this._nonPointGroup.removeLayer(t),this.fire("layerremove",{layer:t}),this;if(this._unbindChild(t),this._needsClustering.delete(t))return this.fire("layerremove",{layer:t}),this;let r=I.get(t);return r?._group!==this?this:(this._unspiderfyLayer(t),this._removeLayer(t,!0,void 0,r),this.fire("layerremove",{layer:t}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._featureGroup.hasLayer(t)&&(t===this._moving?be(t):this._featureGroup.removeLayer(t),t.clusterShow&&t.clusterShow()),this)}addLayers(e,t){if(!Array.isArray(e))return this.addLayer(e);let r=Je(e),l=r.length,m=this._nonPointGroup;if(!this._map){let R=!t&&this.listens("layeradd");for(let te of r){if(!Le(te))m.addLayer(te);else if(!this.hasLayer(te))I.get(te)?._group.removeLayer(te),this._needsClustering.add(te);else continue;R&&this.fire("layeradd",{layer:te})}return this}let d=this._featureGroup,u=this._needsClustering,h=this._generation,{chunkedLoading:v,chunkInterval:_,chunkProgress:g}=this.options,x=performance.now(),F=0,M=()=>{if(h!==this._generation)return;if(!this._map){this.addLayers(r.slice(F));return}let R=performance.now(),te=F,ct=!t&&this.listens("layeradd"),ft=new Set;for(;F<l&&!(v&&F>te&&F%200===0&&performance.now()-R>_);F++){let ie=r[F];if(!Le(ie)){m.addLayer(ie),ct&&this.fire("layeradd",{layer:ie});continue}let tt=I.get(ie);if(tt){if(tt._group===this)continue;tt._group.removeLayer(ie)}else if(u.has(ie))continue;let it=this._addLayer(ie,ft);if(this._unspiderfyIfIn(it),ct&&this.fire("layeradd",{layer:ie}),it.getChildCount()===2){let nt=it.getAllChildMarkers(),_t=nt[0]===ie?nt[1]:nt[0];_t._map&&d.removeLayer(_t)}}this._removeFromTop(ft),g&&g(F,l,performance.now()-x),F===l?(this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds)):setTimeout(M,this.options.chunkDelay)};return M(),this}removeLayers(e){if(!Array.isArray(e))return this.removeLayer(e);let t=Je(e),r=this._featureGroup,l=this._nonPointGroup;for(let u of t)this._unbindChild(u);for(let u of t)this._unspiderfyLayer(u);let m=this.listens("layerremove"),d=new Set;for(let u of t){let h=I.get(u);this._needsClustering.delete(u)?m&&this.fire("layerremove",{layer:u}):h?h._group===this&&(this._removeLayer(u,!0,d,h),m&&this.fire("layerremove",{layer:u}),r.hasLayer(u)&&(r.removeLayer(u),u.clusterShow&&u.clusterShow())):(l.removeLayer(u),m&&this.fire("layerremove",{layer:u}))}return this._topClusterLevel?(this._removeFromTop(d),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._map&&this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds),this):this}clearLayers(){if(this._generation++,this._noanimationUnspiderfy(),this._featureGroup.clearLayers(),this._nonPointGroup.clearLayers(),this.eachLayer(e=>{let t=e;this._unbindChild(t),I.delete(t)}),this._needsClustering.clear(),this._map)this._generateInitialClusters();else{let e=this;delete e._gridClusters,delete e._gridUnclustered,delete e._points,delete e._topClusterLevel}return this}getBounds(){let e=new C.LatLngBounds;this._topClusterLevel&&e.extend(this._topClusterLevel._bounds);for(let t of this._needsClustering)e.extend(t.getLatLng());return e.extend(this._nonPointGroup.getBounds()),e}eachLayer(e,t){let r=[...this._needsClustering];this._topClusterLevel&&this._topClusterLevel._getChildren(r);for(let l=r.length-1;l>=0;l--)e.call(t,r[l]);return this._nonPointGroup.eachLayer(e,t),this}getLayers(){let e=[];return this.eachLayer(t=>{e.push(t)}),e}getLayer(e){let t;return e=Number(e),this.eachLayer(r=>{C.Util.stamp(r)===e&&(t=r)}),t}hasLayer(e){if(typeof e=="number")return!!this.getLayer(e);if(e instanceof C.LayerGroup){let t=Je([e]);return t.length>0&&t.every(r=>this.hasLayer(r))}return e?Le(e)?this._needsClustering.has(e)||I.get(e)?._group===this:this._nonPointGroup.hasLayer(e):!1}zoomToShowLayer(e,t){let r=this._map;if(!r||!this.hasLayer(e))return;let l=e,m=typeof t=="function"?t:()=>{},d=I.get(l),u=!1,h=()=>{let v=this._map!==r||!this.hasLayer(e);if(v||(r.hasLayer(l)||d&&r.hasLayer(d))&&!this._inZoomAnimation){if(r.off("moveend",h,this),this.off("animationend",h,this),v)return;r.hasLayer(l)?m():d&&(this.once("spiderfied",m,this),d.spiderfy())}else d&&!u&&!this._inZoomAnimation&&(u=!0,r.setView(l.getLatLng(),d._zoom+1))};r.hasLayer(l)&&r.getBounds().contains(l.getLatLng())?m():!d||d._zoom<Math.round(this._map.getZoom())?(this._map.on("moveend",h,this),this._map.panTo(l.getLatLng())):(this._map.on("moveend",h,this),this.on("animationend",h,this),d.zoomToBounds())}onAdd(e){if(this._map=e,!isFinite(this._map.getMaxZoom()))throw new Error("Map has no maxZoom specified");if(this._featureGroup.addTo(e),this._nonPointGroup.addTo(e),!this._gridClusters)this._generateInitialClusters();else if(this._zoomRangeChanged()){let r=this._topClusterLevel._getChildren();for(let l of r)I.delete(l),this._needsClustering.add(l);this._generateInitialClusters()}this._maxLat=e.options.crs.projection.MAX_LATITUDE,this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds(),this._map.on("zoomstart",this._stopAnimations,this),this._map.on("zoomend",this._zoomEnd,this),this._map.on("moveend",this._moveEnd,this),this._map.on("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.on("popupclose",this._popupClose,this),this._spiderfierOnAdd(),this._bindEvents();let t=[...this._needsClustering];this._needsClustering.clear(),this.addLayers(t,!0)}onRemove(e){e.off("zoomstart",this._stopAnimations,this),e.off("zoomend",this._zoomEnd,this),e.off("moveend",this._moveEnd,this),e.off("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.off("popupclose",this._popupClose,this),this._keptForPopup.clear();for(let t of this._dragging)t.off("dragend",this._childMarkerDragEnd,this);this._dragging.clear(),this._unbindEvents(),e.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._spiderfierOnRemove(),delete this._maxLat,this._hideCoverage(),this._featureGroup.remove(),this._nonPointGroup.remove(),this._featureGroup.clearLayers(),this._map=null}getVisibleParent(e){if(this._featureGroup.hasLayer(e))return e;let t=I.get(e);for(;t&&!this._featureGroup.hasLayer(t);)t=t._parent;return t||null}getParent(e){let t=e instanceof T?e._parent:I.get(e);return t?._group===this&&t!==this._topClusterLevel?t:null}_removeFromTop(e){if(e.size){let t=this._topClusterLevel;t._markers=t._markers.filter(r=>!e.has(r)),t._childClusters=t._childClusters.filter(r=>!e.has(r))}}_arraySplice(e,t){for(let r=e.length-1;r>=0;r--)if(e[r]===t)return e.splice(r,1),!0;return!1}_removeFromGridUnclustered(e,t){let r=this._gridUnclustered,l=this._points.get(e);for(;t>=this._minZoom&&r[t].removeObject(e,l);t--);}_unbindChild(e){e.off("move",this._childMarkerMoved,this),this._dragging.delete(e)&&(e.off("dragend",this._childMarkerDragEnd,this),e!==this._moving&&this._featureGroup.removeLayer(e))}_childMarkerMoved(e){let t=e.target;if(!this._dragging.has(t)){if(e.originalEvent)this._startDrag(t);else if(!this._ignoreMove){let r=t.isPopupOpen();this._moveChild(t),r&&t.openPopup()}}}_moveChild(e){let t=this._spiders.get(e);t&&(t.latlng=null);let r=this._moving;this._moving=e,this.removeLayer(e),this.addLayer(e),this._moving=r}_startDrag(e){let t=this._spiders.get(e);this._dragging.add(e),e.on("dragend",this._childMarkerDragEnd,this),t&&(this._spiders.delete(e),this._map.removeLayer(t.leg),e.setZIndexOffset?.(0),this._unspiderfy()),this._removeLayer(e,!0),this._needsClustering.add(e),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons()}_childMarkerDragEnd(e){this._moveChild(e.target)}_removeLayer(e,t,r,l=I.get(e)){let m=this._gridClusters,d=this._gridUnclustered,u=this._points,h=this._featureGroup,v=this._minZoom;for(t&&(this._removeFromGridUnclustered(e,this._maxZoom),u.delete(e)),r&&l===this._topClusterLevel?r.add(e):this._arraySplice(l._markers,e);l&&(l._childCount--,l._boundsNeedUpdate=!0,!(l._zoom<v));){if(t&&l._childCount<=1){let _=l._markers[0]===e?l._markers[1]:l._markers[0],g=l._parent;m[l._zoom].removeObject(l,l._gridPoint),d[l._zoom].addObject(_,u.get(_)),r&&g===this._topClusterLevel?r.add(l):this._arraySplice(g._childClusters,l),g._markers.push(_),I.set(_,g),l.getElement()&&(h.removeLayer(l),r||h.addLayer(_))}else l._iconNeedsUpdate=!0;l=l._parent}I.delete(e)}fire(e,t,r){if(t&&t.layer instanceof T){let l=t.originalEvent?.relatedTarget;if(l instanceof Node&&t.layer.getElement()?.contains(l))return this;e=ni(e)}return super.fire(e,t,r)}listens(e,...t){return super.listens(e,...t)||super.listens(ni(e),...t)}_defaultIconCreateFunction(e){let t=e.getChildCount(),r=" marker-cluster-";return t<10?r+="small":t<100?r+="medium":r+="large",new C.DivIcon({html:`<div><span>${t}</span></div>`,className:`marker-cluster${r}`,iconSize:new C.Point(40,40)})}_bindEvents(){let e=this._map,t=this.options.spiderfyOnMaxZoom,r=this.options.showCoverageOnHover,l=this.options.zoomToBoundsOnClick,m=this.options.spiderfyOnEveryZoom;(t||l||m)&&this.on(ii,this._zoomOrSpiderfy,this),r&&(this.on("clustermouseover",this._showCoverage,this),this.on("clustermouseout",this._hideCoverage,this),e.on("zoomend",this._hideCoverage,this))}_zoomOrSpiderfy(e){let t=e.layer,r=e.originalEvent;if(!(e.type==="clusterkeypress"&&r&&r.key!=="Enter"||r?.defaultPrevented)){if(this._spiderfied===t){t.unspiderfy();return}this.options.zoomToBoundsOnClick&&!(this.options.spiderfyOnMaxZoom&&this._neverSplits(t))&&t.zoomToBounds(),this._spiderfiesOnClick(t)&&t.spiderfy()}}_neverSplits(e){let t=e;for(;t._childClusters.length===1;)t=t._childClusters[0];return t._zoom===this._maxZoom&&t._childCount===e._childCount}_spiderfiesOnClick(e){return this.options.spiderfyOnEveryZoom||this.options.spiderfyOnMaxZoom&&this._neverSplits(e)}_showCoverage(e){let t=this._map,r=e.layer;if(!this._inZoomAnimation&&(this._shownPolygon&&t.removeLayer(this._shownPolygon),r!==this._spiderfied)){let l=this.options.polygonOptions;this._shownPolygon=new C.Polygon(r.getConvexHull(),typeof l=="function"?l(r):l),t.addLayer(this._shownPolygon)}}_hideCoverage(){this._shownPolygon&&(this._map.removeLayer(this._shownPolygon),this._shownPolygon=null)}_unbindEvents(){this.off(ii,this._zoomOrSpiderfy,this),this.off("clustermouseover",this._showCoverage,this),this.off("clustermouseout",this._hideCoverage,this),this._map.off("zoomend",this._hideCoverage,this)}_stopAnimations(){ut([this._map.getContainer()],!0)}_zoomEnd(){this._map&&(this._unspiderfyZoomOff(),this._noanimationUnspiderfy(),this._mergeSplitClusters(),this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds())}_moveEnd(){this._updateShownLayers(this._zoom)}_updateShownLayers(e){if(this._inZoomAnimation)return;let t=this._getExpandedVisibleBounds();this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,t,!0),this._topClusterLevel._recursivelyAddChildrenToMap(null,e,t),this._currentShownBounds=t}_keepForPopup(e){let t=e.isPopupOpen()?e.getPopup():this.isPopupOpen()?this.getPopup():null;return t&&t._source===e?(this._keptForPopup.add(e),!0):!1}_popupClose(e){let t=e.sourceTarget;this._keptForPopup.has(t)&&this._removeKeptForPopup(t)}_removeKeptForPopup(e){this._keptForPopup.delete(e),this._featureGroup.hasLayer(e)&&!this._currentShownBounds.contains(e.getLatLng())&&this._featureGroup.removeLayer(e)}_zoomRange(){let e=this._map,{disableClusteringAtZoom:t}=this.options;return[Math.floor(e.getMinZoom()),t!==null?t-1:Math.ceil(e.getMaxZoom())]}_zoomRangeChanged(){let[e,t]=this._zoomRange();return e!==this._minZoom||t!==this._maxZoom}_zoomLevelsChange(){let[e,t]=this._zoomRange();if(isFinite(e)&&isFinite(t)&&this._zoomRangeChanged()){let r=this._map;this._processQueue(),this.onRemove(r),this.onAdd(r)}}_generateInitialClusters(){let e=this._map.options.crs,[t,r]=this._zoomRange(),l=this.options.maxClusterRadius,m=typeof l=="function"?l:()=>l;if(!isFinite(t))throw new Error("Map has no minZoom specified");this._minZoom=t,this._maxZoom=r,this._crs=e,this._gridClusters={},this._gridUnclustered={},this._points=new Map;for(let d=r;d>=t;d--){let u=m(d)*e.scale(r)/e.scale(d);this._gridClusters[d]=new xe(u),this._gridUnclustered[d]=new xe(u)}this._topClusterLevel=new this._markerCluster(this,t-1)}_addLayer(e,t){let r=this._gridClusters,l=this._gridUnclustered,m=this._points,d=this._minZoom,u=this._crs.latLngToPoint(e.getLatLng(),this._maxZoom);this.options.singleMarkerMode&&this._overrideMarkerIcon(e),e.on("move",this._childMarkerMoved,this),m.set(e,u);for(let h=this._maxZoom;h>=d;h--){let v=r[h].getNearObject(u);if(v)return v._addChild(e),I.set(e,v),v;let _=l[h].getNearObject(u);if(_){let g=I.get(_);this._removeLayer(_,!1,t,g);let x=new this._markerCluster(this,h,_,e),F=m.get(_);x._gridPoint=F,r[h].addObject(x,F),I.set(_,x),I.set(e,x);let M=x;for(let R=h-1;R>g._zoom;R--)M=new this._markerCluster(this,R,M),M._gridPoint=F,r[R].addObject(M,F);return g._addChild(M),this._removeFromGridUnclustered(_,h),x}l[h].addObject(e,u)}return this._topClusterLevel._addChild(e),I.set(e,this._topClusterLevel),this._topClusterLevel}_refreshClustersIcons(){this._featureGroup.eachLayer(e=>{e instanceof T&&e._iconNeedsUpdate&&e._updateIcon()})}_enqueue(e){this._queue.push(e),this._queueTimeout||(this._queueTimeout=setTimeout(()=>this._processQueue(),this.options.animationDuration))}_processQueue(){for(let e of this._queue)e();this._queue.length=0,this._queueTimeout!==null&&clearTimeout(this._queueTimeout),this._queueTimeout=null}_mergeSplitClusters(){let e=Math.round(this._map.getZoom());this._processQueue();for(let t of[...this._keptForPopup])(this._zoom>=e||t instanceof T)&&this._removeKeptForPopup(t);this._zoom<e&&this._currentShownBounds.intersects(this._getExpandedVisibleBounds())?(this._animationStart(),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,this._getExpandedVisibleBounds()),this._animationZoomIn(this._zoom,e)):this._zoom>e?(this._animationStart(),this._animationZoomOut(this._zoom,e)):this._updateShownLayers(e)}_getExpandedVisibleBounds(){if(this.options.removeOutsideVisibleBounds){if(matchMedia("(pointer: coarse)").matches)return this._checkBoundsMaxLat(this._map.getBounds())}else return Dn;return this._checkBoundsMaxLat(this._map.getBounds().pad(1))}_checkBoundsMaxLat(e){let t=this._maxLat;if(t===void 0)return e;let r=e.getNorth()>=t?1/0:e.getNorth(),l=e.getSouth()<=-t?-1/0:e.getSouth();return new C.LatLngBounds([l,e.getWest()],[r,e.getEast()])}_animationAddLayerNonAnimated(e,t){if(!(t instanceof T))this._featureGroup.addLayer(e);else if(t._childCount===2){t._addToMap();let r=t._getChildren();this._featureGroup.removeLayer(r[0]),this._featureGroup.removeLayer(r[1])}else t._updateIcon()}_overrideMarkerIcon(e){let t=e,r={getChildCount(){return 1},getAllChildMarkers(){return[e]}};return t.options.icon=this.options.iconCreateFunction(r),t.options.icon}refreshClusters(e){let t;e?e instanceof o?t=e._topClusterLevel.getAllChildMarkers():e instanceof C.LayerGroup?t=e.getLayers():e instanceof T?t=e.getAllChildMarkers():e instanceof C.Layer?t=[e]:t=e:t=this._topClusterLevel.getAllChildMarkers();let r=t;return this._flagParentsIconsNeedUpdate(r),this._refreshClustersIcons(),this.options.singleMarkerMode&&this._refreshSingleMarkerModeMarkers(r),this}_flagParentsIconsNeedUpdate(e){let t,r;for(t in e)for(r=I.get(e[t]);r;)r._iconNeedsUpdate=!0,r=r._parent}_refreshSingleMarkerModeMarkers(e){let t,r;for(t in e)r=e[t],this.hasLayer(r)&&r.setIcon(this._overrideMarkerIcon(r))}unspiderfy(){this._unspiderfy()}_spiderfierOnAdd(){this._map.on("click",this.unspiderfy,this),C.DomEvent.on(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.options.zoomAnimation&&this._map.on("zoomstart",this._unspiderfyZoomStart,this)}_spiderfierOnRemove(){this._map.off("click",this.unspiderfy,this),C.DomEvent.off(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.off("zoomstart",this._unspiderfyZoomStart,this),this._unspiderfyZoomOff(),this._noanimationUnspiderfy()}_onKeyDown(e){e.key==="Escape"&&!e.defaultPrevented&&this._spiderfied&&!this._map._controlContainer?.contains(e.target)&&(this.unspiderfy(),e.preventDefault())}_unspiderfyZoomStart(){this._map&&(this._map.on("zoomanim",this._unspiderfyZoomAnim,this),this._map.on("zoom",this._unspiderfyZoom,this))}_unspiderfyZoomOff(){this._map.off("zoomanim",this._unspiderfyZoomAnim,this),this._map.off("zoom",this._unspiderfyZoom,this)}_unspiderfyZoomAnim(){this._unspiderfyZoomOff(),queueMicrotask(()=>this._unspiderfy(!0))}_unspiderfyZoom(){this._unspiderfyZoomOff(),this._spiderfied&&this._spiderfied._fadeUnspiderfy()}_unspiderfy(e){this._spiderfied&&this._spiderfied._unspiderfy(e)}_noanimationUnspiderfy(){this._spiderfied&&this._spiderfied._noanimationUnspiderfy()}_unspiderfyIfIn(e){let t=this._spiderfied;if(t){for(let r=e;r&&r._zoom>=t._zoom;r=r._parent)if(r===t){this._unspiderfy();return}}}_unspiderfyLayer(e){let t=this._spiders.get(e);t&&(this._unspiderfy(),this._spiders.delete(e),this._featureGroup.removeLayer(e),e.clusterShow&&e.clusterShow(),t.latlng&&e.setLatLng(t.latlng),e.setZIndexOffset&&e.setZIndexOffset(0),this._map.removeLayer(t.leg))}_animationZoomOutSingle(e,t,r){let l=this._getExpandedVisibleBounds(),m=this._minZoom;e._recursivelyAnimateChildrenInAndAddSelfToMap(l,this._currentShownBounds,m,t+1,r),this._enqueue(()=>{if(e._childCount===1){let d=e._markers[0];be(d),d.clusterShow&&d.clusterShow()}else e._recursively(l,r,m,d=>{d._recursivelyRemoveChildrenFromMap(l,m,t+1)});this._animationEnd()})}_animationStart(){this._map.getPane("mapPane").classList.add("leaflet-cluster-anim"),this._inZoomAnimation++}_animationZoomIn(e,t){let r=this._getExpandedVisibleBounds(),l=this._featureGroup,m=this._minZoom,d;this._topClusterLevel._recursively(r,e,m,u=>{let h=u._markers,v=r.contains(u.getLatLng())?u.getLatLng():null,_;if(u._isSingleParent()&&e+1===t)l.removeLayer(u),u._recursivelyAddChildrenToMap(null,t,r);else{let g=u.options.opacity;u.clusterHide(),O(u,null,null,g,this.options.animationDuration),u._recursivelyAddChildrenToMap(v,t,r)}for(d=h.length-1;d>=0;d--)_=h[d],r.contains(_.getLatLng())||l.removeLayer(_)}),this._enqueue(()=>{this._topClusterLevel._recursively(r,e,m,u=>{l.removeLayer(u),u.clusterShow()}),this._animationEnd()})}_animationZoomOut(e,t){this._animationZoomOutSingle(this._topClusterLevel,e-1,t),this._topClusterLevel._recursivelyAddChildrenToMap(null,t,this._getExpandedVisibleBounds()),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,e,this._getExpandedVisibleBounds())}_animationAddLayer(e,t){let r=this._featureGroup;if(r.addLayer(e),t instanceof T)if(t._childCount>2){if(t._updateIcon(),this._animationStart(),ne(e)){let l=Se(e),m=this._map.latLngToLayerPoint(t.getLatLng()).round(),d=this._map.latLngToLayerPoint(e.getLatLng()).round();e.clusterHide(),O(e,null,m.subtract(d),l,this.options.animationDuration)}this._enqueue(()=>{r.removeLayer(e),e.clusterShow?.(),this._animationEnd()})}else this._animationStart(),this._animationZoomOutSingle(t,this._map.getMaxZoom(),this._zoom)}_animationEnd(){this._map&&this._map.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._inZoomAnimation--,this.fire("animationend")}}return o})();if(Ee){let o=Pe.prototype;o.options=Object.create(C.FeatureGroup.prototype.options),o.initialize=function(e){this._initGroup(e)};for(let e of["extend","include","mergeOptions","addInitHook"])Pe[e]=C.FeatureGroup[e];let n=o.callInitHooks;o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.call(this);for(let e of o._initHooks)e.call(this)}}}Pe.mergeOptions({maxClusterRadius:80,iconCreateFunction:null,clusterLabel:o=>`${o.getChildCount()} markers`,clusterPane:(C.Marker.defaultOptions??C.Marker.prototype.options).pane,spiderfyOnEveryZoom:!1,spiderfyOnMaxZoom:!0,showCoverageOnHover:!0,zoomToBoundsOnClick:!0,singleMarkerMode:!1,disableClusteringAtZoom:null,removeOutsideVisibleBounds:!0,animate:!0,animationDuration:300,animateAddingMarkers:!1,spiderfyShapePositions:null,spiderfyDistanceMultiplier:1,spiderLegPolylineOptions:{weight:1.5,color:"#222",opacity:.5},spiderfiedClusterOpacity:.3,chunkedLoading:!1,chunkInterval:200,chunkDelay:50,chunkProgress:null,polygonOptions:{}});var jn=["mapContainer"];function Gn(o,n){o&1&&w(0,"app-progress")}var Ye=class o{constructor(n,e,t){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.mProgress=U(!1);this.mPlots={}}ngOnInit(){}ngAfterViewInit(){this.map=k.map(this.mapContainer.nativeElement,{preferCanvas:!0,zoomControl:!0}),k.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors",maxZoom:20}).addTo(this.map);let n=k.featureGroup().addTo(this.map),e=new Pe({chunkedLoading:!0,maxClusterRadius:60});this.map.addLayer(e),this.mProgress.set(!0),this.mCoffeePlotService.locationsItem().subscribe({next:t=>{if(!t){this.mProgress.set(!1);return}this.mPlots=t.data.coffee_plots??[];let r=k.latLngBounds([]);this.mPlots.forEach(l=>{if(!l.geo_json_geometry)return;let m;try{m=typeof l.geo_json_geometry=="string"?JSON.parse(l.geo_json_geometry):l.geo_json_geometry}catch(v){console.warn("Invalid geometry:",l.id);return}if(!m?.type||!m?.coordinates)return;let d={id:l.id,farmer:l.farmer,area_ha:l.size??0,risk_level_id:l.risk_level_id??0,risk_level:l.risk_level??"Unknown",tree_count:l.tree_count};if(m.type==="Point"){let[v,_]=m.coordinates;if(!Number.isFinite(_)||!Number.isFinite(v))return;let g=k.marker([_,v],{icon:this.createPlotIcon(l)});g.bindPopup(this.createPlotPopup(d)),e.addLayer(g),r.extend([_,v]);return}let h=k.geoJSON({type:"Feature",properties:d,geometry:m},{style:v=>{let _=Number(v.properties.risk_level_id);return{color:_>=4?"#224326":"#E2251D",weight:2,fillColor:_>=4?"#62a66b":"#F5B6B3",fillOpacity:.5}},onEachFeature:(v,_)=>{_.bindPopup(this.createPlotPopup(v.properties)),_.on({mouseover:g=>{g.target.setStyle({weight:3,fillOpacity:.75})},mouseout:g=>{g.target.setStyle({weight:2,fillOpacity:.5})}})}});n.addLayer(h),r.extend(h.getBounds())}),r.isValid()&&this.map.fitBounds(r,{padding:[30,30],maxZoom:14}),this.mProgress.set(!1)},error:t=>{t.error?.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}ngOnDestroy(){this.map?.remove()}createPlotIcon(n){let t={"Very Low":"#224326",Low:"#62a66b",Moderate:"#F9A825",High:"#E2251D","Very High":"#8B0000",Unknown:"#64748b"}[n.risk_level?.name??"Unknown"]??"#64748b";return k.divIcon({className:"coffee-plot-marker",html:`
        <div style="
          width: 16px;
          height: 16px;
          background: ${t};
          border: 2px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 5px rgba(0,0,0,.4);
        "></div>
      `,iconSize:[16,16],iconAnchor:[8,8]})}createPlotPopup(n){return`
      <div style="min-width:220px;font-family:Arial">
        <h4 style="margin:0 0 10px;color:#224326">
          ${n.farmer?.name}
        </h4>
        <table style="width:100%;font-size:12px">
          <tr>
            <td><b>Plot Area</b></td>
            <td>${n.area_ha} Ha</td>
          </tr>
          <tr>
            <td><b>Tree Count</b></td>
            <td>${n.tree_count}</td>
          </tr>
          <tr>
            <td><b>Risk Level</b></td>
            <td>${n.risk_level?.name}</td>
          </tr>
        </table>
      </div>
    `}static{this.\u0275fac=function(e){return new(e||o)(L(Z),L(Y),L(D))}}static{this.\u0275cmp=H({type:o,selectors:[["app-locations"]],viewQuery:function(e,t){if(e&1&&yt(jn,5),e&2){let r;Ct(r=xt())&&(t.mapContainer=r.first)}},standalone:!1,decls:30,vars:1,consts:[["mapContainer",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-12"],["id","map"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"]],template:function(e,t){e&1&&(f(0,Gn,1,0,"app-progress",1),s(1,"c-row"),i(2,`
  `),s(3,"c-col",2),i(4,`
    `),s(5,"c-card",3),i(6,`
      `),s(7,"c-card-body"),i(8,`

        `),s(9,"div"),i(10,`
          `),s(11,"div",4),i(12,`
            `),s(13,"div",5),i(14,`
              `),w(15,"div",6,0),i(17,`
            `),a(),i(18,`
          `),a(),i(19,`
          `),s(20,"div",7),i(21,`
            `),s(22,"button",8),i(23,"Cancel"),a(),i(24,`
          `),a(),i(25,`
        `),a(),i(26,`

      `),a(),i(27,`
    `),a(),i(28,`
  `),a(),i(29,`
`),a()),e&2&&c("ngIf",t.mProgress())},dependencies:[V,W,ee,$,Q,K,X],styles:["#map[_ngcontent-%COMP%]{width:100%;height:600px}"]})}};var Rn=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:$e,data:{title:"Coffee Plots"}},{path:"create",component:Ze,data:{title:"Coffee Plots / Create"}},{path:"edit/:id",component:We,data:{title:"Coffee Plots / Edit"}},{path:"show/:id",component:Qe,data:{title:"Coffee Plots / Show"}},{path:"locations",component:Ye,data:{title:"Coffee Plots / Locations"}}],et=class o{static{this.\u0275fac=function(e){return new(e||o)}}static{this.\u0275mod=Ie({type:o})}static{this.\u0275inj=we({imports:[Te,mt.forChild(Rn),mt]})}};var ri=class o{static{this.\u0275fac=function(e){return new(e||o)}}static{this.\u0275mod=Ie({type:o})}static{this.\u0275inj=we({imports:[Te,et,Rt,Mt,Ot,Bt,qt,Dt,Gt,Vt,Ft,Oe]})}};export{ri as CoffeePlotModule};
