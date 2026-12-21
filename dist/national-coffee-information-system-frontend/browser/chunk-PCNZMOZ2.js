import{a as Ue}from"./chunk-YLIRXORT.js";import{a as ai}from"./chunk-D5MIKHAE.js";import{b as ve,c as L,d as ae,e as le,f as Vt,g as Ht,h as me,i as Re,k as de,l as pe,m as ye,n as Ce,o as xe,p as Se,q as Wt}from"./chunk-Z54Z24M2.js";import{a as ee}from"./chunk-C7Q3AUQ5.js";import{a as j,c as D,e as Y}from"./chunk-6L4C3RMD.js";import{$ as At,Ca as jt,Da as Zt,Ea as Rt,G as pt,Ja as Ut,M as kt,Q as Mt,R as Ot,X as Q,Y as K,_ as je,c as re,ca as Nt,d as se,da as zt,e as W,ea as Ze,fa as Bt,g as ze,h as Be,ia as qt,j as qe,ka as X,la as J,na as Dt,o as Tt,ta as Gt,v as De,x as Ge,y as $}from"./chunk-LJGUVRCI.js";import{Cb as c,Db as r,Dc as ne,Eb as a,Ec as oe,Fb as F,Hc as It,Na as xt,Ob as Le,S as Ct,Sa as p,Sb as T,T as Ae,Ub as y,W as mt,Yb as St,Zb as bt,_b as Et,aa as fe,ab as P,ba as he,cc as Lt,fb as H,gb as Ne,hc as i,ic as S,jc as ge,lb as _,lc as z,ma as V,mc as B,nc as q,rc as k,sc as dt,vc as Pt,wc as E,xc as Ft,yc as wt}from"./chunk-XTMRHOEK.js";import{a as yt,e as Ee}from"./chunk-2WH2EVR6.js";var G=class o{constructor(n,e){this.mAppContextService=n;this.http=e}allItems(){let n=`${j.base_url}/coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}createItem(n){let e=`${j.base_url}/coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}getOneItem(n){let e=`${j.base_url}/coffee-plots/${n}`;return this.http.get(e,this.mAppContextService.getHttpOptions())}updateItem(n){let e=`${j.base_url}/coffee-plots/${n.id}`;return this.http.put(e,n,this.mAppContextService.getHttpOptions())}deleteItem(n){let e=`${j.base_url}/coffee-plots/${n.id}`;return this.http.delete(e,this.mAppContextService.getHttpOptions())}paginateItems(n){return this.http.get(n,this.mAppContextService.getHttpOptions())}searchItems(n){let e=`${j.base_url}/search-coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let n=`${j.base_url}/unpaginated-items-coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}locationsItem(){let n=`${j.base_url}/locations-coffee-plots`;return this.http.get(n,this.mAppContextService.getHttpOptions())}filterItems(n){let e=`${j.base_url}/filter-coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}syncPlotItems(n){let e=`${j.base_url}/sync-gis-coffee-plots`;return this.http.post(e,n,this.mAppContextService.getHttpOptions())}static{this.\u0275fac=function(e){return new(e||o)(mt(D),mt(Tt))}}static{this.\u0275prov=Ct({token:o,factory:o.\u0275fac,providedIn:"root"})}};var Z=o=>({"is-invalid":o});function li(o,n){o&1&&F(0,"app-progress")}function mi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function di(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function pi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,di,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("owner_id"))==null||e.errors==null?null:e.errors.required)}}function ui(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function ci(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,ui,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("size").errors)==null?null:e.required)}}function _i(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function fi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,_i,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("soil_profile").errors)==null?null:e.required)}}function hi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function gi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function vi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,gi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("coffee_species_id"))==null||e.errors==null?null:e.errors.required)}}function yi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Ci(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,yi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("number_of_coffee_trees").errors)==null?null:e.required)}}function xi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Si(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function bi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Si,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("cooperative_society_id"))==null||e.errors==null?null:e.errors.required)}}function Ei(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Li(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Pi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Li,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("country_id"))==null||e.errors==null?null:e.errors.required)}}function Fi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function wi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Ii(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,wi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("county_id"))==null||e.errors==null?null:e.errors.required)}}function Ti(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function ki(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Ti,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("latitude").errors)==null?null:e.required)}}function Mi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Oi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Mi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("longitude").errors)==null?null:e.required)}}function Ai(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Ni(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Ai,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("geo_json_geometry").errors)==null?null:e.required)}}var Ve=class o{constructor(n,e,t,s,l){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.router=s;this.fb=l;this.mProgress=V(!1);this.itemForm=this.fb.group({owner_id:["",L.required],size:["",L.required],soil_profile:["",L.nullValidator],coffee_species_id:["",L.required],number_of_coffee_trees:["",L.nullValidator],cooperative_society_id:["",L.nullValidator],country_id:["",L.required],county_id:["",L.required],latitude:["",L.required],longitude:["",L.required],geo_json_geometry:["",L.required]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(n){this.mProgress.set(!0),this.mCoffeePlotService.createItem(n).subscribe({next:e=>{e&&(e.status==="success"?(this.mToastrService.success(e.message),this.router.navigateByUrl("/coffee-plots")):this.mToastrService.warning(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeePlotService.unpaginatedItems().subscribe({next:n=>{n&&(this.mUsers=n.data.users,this.mCoffeeSpecies=n.data.coffee_species,this.mCounties=n.data.counties,this.mCooperativeSocieties=n.data.cooperative_societies,this.mCountries=n.data.countries,this.mProgress.set(!1))},error:n=>{this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(P(G),P(Y),P(D),P(Ge),P(Se))}}static{this.\u0275cmp=H({type:o,selectors:[["app-create"]],standalone:!1,decls:200,vars:52,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","owner_id",1,"col-form-label","required"],["formControlName","owner_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","size",1,"col-form-label","required"],["formControlName","size","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","soil_profile",1,"col-form-label","required1"],["formControlName","soil_profile","type","text",1,"form-control",3,"ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngClass"],["for","number_of_coffee_trees",1,"col-form-label","required1"],["formControlName","number_of_coffee_trees","type","number",1,"form-control",3,"ngClass"],["for","cooperative_society_id",1,"col-form-label","required1"],["formControlName","cooperative_society_id","type","text",1,"form-control",3,"ngClass"],["for","country_id",1,"col-form-label","required"],["formControlName","country_id","type","text",1,"form-control",3,"ngClass"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngClass"],["for","latitude",1,"col-form-label","required"],["formControlName","latitude","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","longitude",1,"col-form-label","required"],["formControlName","longitude","type","number","step","0.01",1,"form-control",3,"ngClass"],["for","geo_json_geometry",1,"col-form-label","required"],["formControlName","geo_json_geometry",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(e,t){if(e&1&&(_(0,li,1,0,"app-progress",0),r(1,"c-row"),i(2,`
  `),r(3,"c-col",1),i(4,`
    `),r(5,"c-card",2),i(6,`
      `),r(7,"c-card-body"),i(8,`

        `),r(9,"form",3),T("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),i(10,`

          `),r(11,"div",4),i(12,`
            `),r(13,"div",5),i(14,`
              `),r(15,"div",6),i(16,`
                `),r(17,"label",7),i(18,"Owner:"),a(),i(19,`
                `),r(20,"select",8),i(21,`
                  `),r(22,"option",9),i(23,"--- Select owner ---"),a(),i(24,`
                  `),_(25,mi,2,3,"option",10),i(26,`
                `),a(),i(27,`
                `),_(28,pi,4,1,"div",11),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),r(32,"div",12),i(33,`
              `),r(34,"div",6),i(35,`
                `),r(36,"label",13),i(37,"Size (Hectares):"),a(),i(38,`
                `),F(39,"input",14),i(40,`
                `),_(41,ci,4,1,"div",11),i(42,`
              `),a(),i(43,`
            `),a(),i(44,`
            `),r(45,"div",12),i(46,`
              `),r(47,"div",6),i(48,`
                `),r(49,"label",15),i(50,"Soil Profile:"),a(),i(51,`
                `),F(52,"input",16),i(53,`
                `),_(54,fi,4,1,"div",11),i(55,`
              `),a(),i(56,`
            `),a(),i(57,`
            `),r(58,"div",12),i(59,`
              `),r(60,"div",6),i(61,`
                `),r(62,"label",17),i(63,"Coffee Species:"),a(),i(64,`
                `),r(65,"select",18),i(66,`
                  `),r(67,"option",9),i(68,"--- Select species ---"),a(),i(69,`
                  `),_(70,hi,2,3,"option",10),i(71,`
                `),a(),i(72,`
                `),_(73,vi,4,1,"div",11),i(74,`
              `),a(),i(75,`
            `),a(),i(76,`
            `),r(77,"div",12),i(78,`
              `),r(79,"div",6),i(80,`
                `),r(81,"label",19),i(82,"Number of Coffee Trees:"),a(),i(83,`
                `),F(84,"input",20),i(85,`
                `),_(86,Ci,4,1,"div",11),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),r(90,"div",5),i(91,`
              `),r(92,"div",6),i(93,`
                `),r(94,"label",21),i(95,"Cooperative Society:"),a(),i(96,`
                `),r(97,"select",22),i(98,`
                  `),r(99,"option",9),i(100,"--- Select society ---"),a(),i(101,`
                  `),_(102,xi,2,3,"option",10),i(103,`
                `),a(),i(104,`
                `),_(105,bi,4,1,"div",11),i(106,`
              `),a(),i(107,`
            `),a(),i(108,`
            `),r(109,"div",12),i(110,`
              `),r(111,"div",6),i(112,`
                `),r(113,"label",23),i(114,"Country:"),a(),i(115,`
                `),r(116,"select",24),i(117,`
                  `),r(118,"option",9),i(119,"--- Select country ---"),a(),i(120,`
                  `),_(121,Ei,2,3,"option",10),i(122,`
                `),a(),i(123,`
                `),_(124,Pi,4,1,"div",11),i(125,`
              `),a(),i(126,`
            `),a(),i(127,`
            `),r(128,"div",12),i(129,`
              `),r(130,"div",6),i(131,`
                `),r(132,"label",25),i(133,"County:"),a(),i(134,`
                `),r(135,"select",26),i(136,`
                  `),r(137,"option",9),i(138,"--- Select county ---"),a(),i(139,`
                  `),_(140,Fi,2,3,"option",10),i(141,`
                `),a(),i(142,`
                `),_(143,Ii,4,1,"div",11),i(144,`
              `),a(),i(145,`
            `),a(),i(146,`
            `),r(147,"div",12),i(148,`
              `),r(149,"div",6),i(150,`
                `),r(151,"label",27),i(152,"Latitude:"),a(),i(153,`
                `),F(154,"input",28),i(155,`
                `),_(156,ki,4,1,"div",11),i(157,`
              `),a(),i(158,`
            `),a(),i(159,`
            `),r(160,"div",12),i(161,`
              `),r(162,"div",6),i(163,`
                `),r(164,"label",29),i(165,"Longitude:"),a(),i(166,`
                `),F(167,"input",30),i(168,`
                `),_(169,Oi,4,1,"div",11),i(170,`
              `),a(),i(171,`
            `),a(),i(172,`
            `),r(173,"div",5),i(174,`
              `),r(175,"div",6),i(176,`
                `),r(177,"label",31),i(178,"Geo Geometry/Polygons:"),a(),i(179,`
                `),F(180,"textarea",32),i(181,`
                `),_(182,Ni,4,1,"div",11),i(183,`
              `),a(),i(184,`
            `),a(),i(185,`
          `),a(),i(186,`

          `),r(187,"div",33),i(188,`
            `),r(189,"button",34),i(190,"Cancel"),a(),i(191,`
            `),r(192,"button",35),i(193,"Submit"),a(),i(194,`
          `),a(),i(195,`

        `),a(),i(196,`

      `),a(),i(197,`
    `),a(),i(198,`
  `),a(),i(199,`
`),a()),e&2){let s,l,m,d,u,f,v,h,g,x;c("ngIf",t.mProgress()),p(9),c("formGroup",t.itemForm),p(11),c("ngClass",E(30,Z,((s=t.itemForm.get("owner_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("owner_id"))==null?null:s.dirty)||((s=t.itemForm.get("owner_id"))==null?null:s.touched)))),p(5),c("ngForOf",t.mUsers),p(3),c("ngIf",((l=t.itemForm.get("owner_id"))==null?null:l.invalid)&&(((l=t.itemForm.get("owner_id"))==null?null:l.dirty)||((l=t.itemForm.get("owner_id"))==null?null:l.touched))),p(11),c("ngClass",E(32,Z,t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched))),p(2),c("ngIf",t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched)),p(11),c("ngClass",E(34,Z,t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched))),p(2),c("ngIf",t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched)),p(11),c("ngClass",E(36,Z,((m=t.itemForm.get("coffee_species_id"))==null?null:m.invalid)&&(((m=t.itemForm.get("coffee_species_id"))==null?null:m.dirty)||((m=t.itemForm.get("coffee_species_id"))==null?null:m.touched)))),p(5),c("ngForOf",t.mCoffeeSpecies),p(3),c("ngIf",((d=t.itemForm.get("coffee_species_id"))==null?null:d.invalid)&&(((d=t.itemForm.get("coffee_species_id"))==null?null:d.dirty)||((d=t.itemForm.get("coffee_species_id"))==null?null:d.touched))),p(11),c("ngClass",E(38,Z,t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched))),p(2),c("ngIf",t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched)),p(11),c("ngClass",E(40,Z,((u=t.itemForm.get("cooperative_society_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("cooperative_society_id"))==null?null:u.dirty)||((u=t.itemForm.get("cooperative_society_id"))==null?null:u.touched)))),p(5),c("ngForOf",t.mCooperativeSocieties),p(3),c("ngIf",((f=t.itemForm.get("cooperative_society_id"))==null?null:f.invalid)&&(((f=t.itemForm.get("cooperative_society_id"))==null?null:f.dirty)||((f=t.itemForm.get("cooperative_society_id"))==null?null:f.touched))),p(11),c("ngClass",E(42,Z,((v=t.itemForm.get("country_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("country_id"))==null?null:v.dirty)||((v=t.itemForm.get("country_id"))==null?null:v.touched)))),p(5),c("ngForOf",t.mCountries),p(3),c("ngIf",((h=t.itemForm.get("country_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("country_id"))==null?null:h.dirty)||((h=t.itemForm.get("country_id"))==null?null:h.touched))),p(11),c("ngClass",E(44,Z,((g=t.itemForm.get("county_id"))==null?null:g.invalid)&&(((g=t.itemForm.get("county_id"))==null?null:g.dirty)||((g=t.itemForm.get("county_id"))==null?null:g.touched)))),p(5),c("ngForOf",t.mCounties),p(3),c("ngIf",((x=t.itemForm.get("county_id"))==null?null:x.invalid)&&(((x=t.itemForm.get("county_id"))==null?null:x.dirty)||((x=t.itemForm.get("county_id"))==null?null:x.touched))),p(11),c("ngClass",E(46,Z,t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched))),p(2),c("ngIf",t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched)),p(11),c("ngClass",E(48,Z,t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched))),p(2),c("ngIf",t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched)),p(11),c("ngClass",E(50,Z,t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched))),p(2),c("ngIf",t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched)),p(10),c("disabled",t.itemForm.invalid)}},dependencies:[re,se,W,$,ee,Q,K,X,J,me,Ce,xe,ve,Re,ye,ae,le,pe,de],encapsulation:2})}};var R=o=>({"is-invalid":o});function zi(o,n){o&1&&F(0,"app-progress")}function Bi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function qi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Di(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,qi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("owner_id"))==null||e.errors==null?null:e.errors.required)}}function Gi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function ji(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Gi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("size").errors)==null?null:e.required)}}function Zi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Ri(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Zi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("soil_profile").errors)==null?null:e.required)}}function Ui(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Vi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Hi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Vi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("coffee_species_id"))==null||e.errors==null?null:e.errors.required)}}function Wi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function $i(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Wi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("number_of_coffee_trees").errors)==null?null:e.required)}}function Qi(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Ki(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Xi(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Ki,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("cooperative_society_id"))==null||e.errors==null?null:e.errors.required)}}function Ji(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Yi(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function en(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,Yi,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("country_id"))==null||e.errors==null?null:e.errors.required)}}function tn(o,n){if(o&1&&(r(0,"option",36),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function nn(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function on(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,nn,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("county_id"))==null||e.errors==null?null:e.errors.required)}}function rn(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function sn(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,rn,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("latitude").errors)==null?null:e.required)}}function an(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function ln(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,an,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("longitude").errors)==null?null:e.required)}}function mn(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function dn(o,n){if(o&1&&(r(0,"div",37),i(1,`
                  `),_(2,mn,2,0,"div",0),i(3,`
                `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("geo_json_geometry").errors)==null?null:e.required)}}var Je=class o{constructor(n,e,t,s,l,m){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.router=s;this.fb=l;this.route=m;this.mProgress=V(!1);this.item={};this.itemForm=this.fb.group({owner_id:["",L.required],size:["",L.required],soil_profile:["",L.nullValidator],coffee_species_id:["",L.required],number_of_coffee_trees:["",L.nullValidator],cooperative_society_id:["",L.nullValidator],country_id:["",L.required],county_id:["",L.required],latitude:["",L.required],longitude:["",L.required],geo_json_geometry:["",L.required]})}ngOnInit(){this.getItem(),this.loadUnpaginatedItems()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeePlotService.getOneItem(this.id).subscribe({next:n=>{n&&(this.item=n,this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onSubmit(n){n.id=this.item.id,this.mProgress.set(!0),this.mCoffeePlotService.updateItem(n).subscribe({next:e=>{e&&(this.mToastrService.success(e.message),this.router.navigateByUrl("/coffee-plots"),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeePlotService.unpaginatedItems().subscribe({next:n=>{n&&(this.mUsers=n.data.users,this.mCoffeeSpecies=n.data.coffee_species,this.mCounties=n.data.counties,this.mCooperativeSocieties=n.data.cooperative_societies,this.mCountries=n.data.countries,this.mProgress.set(!1))},error:n=>{this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(P(G),P(Y),P(D),P(Ge),P(Se),P(De))}}static{this.\u0275cmp=H({type:o,selectors:[["app-edit"]],standalone:!1,decls:200,vars:63,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","owner_id",1,"col-form-label","required"],["formControlName","owner_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-md-6"],["for","size",1,"col-form-label","required"],["formControlName","size","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","soil_profile",1,"col-form-label","required1"],["formControlName","soil_profile","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","coffee_species_id",1,"col-form-label","required"],["formControlName","coffee_species_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","number_of_coffee_trees",1,"col-form-label","required1"],["formControlName","number_of_coffee_trees","type","number",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","cooperative_society_id",1,"col-form-label","required1"],["formControlName","cooperative_society_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","country_id",1,"col-form-label","required"],["formControlName","country_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","county_id",1,"col-form-label","required"],["formControlName","county_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","latitude",1,"col-form-label","required"],["formControlName","latitude","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","longitude",1,"col-form-label","required"],["formControlName","longitude","type","number","step","0.01",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","geo_json_geometry",1,"col-form-label","required"],["formControlName","geo_json_geometry",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(e,t){if(e&1&&(_(0,zi,1,0,"app-progress",0),r(1,"c-row"),i(2,`
  `),r(3,"c-col",1),i(4,`
    `),r(5,"c-card",2),i(6,`
      `),r(7,"c-card-body"),i(8,`

        `),r(9,"form",3),T("ngSubmit",function(){return t.onSubmit(t.itemForm.value)}),i(10,`

          `),r(11,"div",4),i(12,`
            `),r(13,"div",5),i(14,`
              `),r(15,"div",6),i(16,`
                `),r(17,"label",7),i(18,"Owner:"),a(),i(19,`
                `),r(20,"select",8),q("ngModelChange",function(l){return B(t.item.owner_id,l)||(t.item.owner_id=l),l}),i(21,`
                  `),r(22,"option",9),i(23,"--- Select owner ---"),a(),i(24,`
                  `),_(25,Bi,2,3,"option",10),i(26,`
                `),a(),i(27,`
                `),_(28,Di,4,1,"div",11),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),r(32,"div",12),i(33,`
              `),r(34,"div",6),i(35,`
                `),r(36,"label",13),i(37,"Size (Hectares):"),a(),i(38,`
                `),r(39,"input",14),q("ngModelChange",function(l){return B(t.item.size,l)||(t.item.size=l),l}),a(),i(40,`
                `),_(41,ji,4,1,"div",11),i(42,`
              `),a(),i(43,`
            `),a(),i(44,`
            `),r(45,"div",12),i(46,`
              `),r(47,"div",6),i(48,`
                `),r(49,"label",15),i(50,"Soil Profile:"),a(),i(51,`
                `),r(52,"input",16),q("ngModelChange",function(l){return B(t.item.soil_profile,l)||(t.item.soil_profile=l),l}),a(),i(53,`
                `),_(54,Ri,4,1,"div",11),i(55,`
              `),a(),i(56,`
            `),a(),i(57,`
            `),r(58,"div",12),i(59,`
              `),r(60,"div",6),i(61,`
                `),r(62,"label",17),i(63,"Coffee Species:"),a(),i(64,`
                `),r(65,"select",18),q("ngModelChange",function(l){return B(t.item.coffee_species_id,l)||(t.item.coffee_species_id=l),l}),i(66,`
                  `),r(67,"option",9),i(68,"--- Select species ---"),a(),i(69,`
                  `),_(70,Ui,2,3,"option",10),i(71,`
                `),a(),i(72,`
                `),_(73,Hi,4,1,"div",11),i(74,`
              `),a(),i(75,`
            `),a(),i(76,`
            `),r(77,"div",12),i(78,`
              `),r(79,"div",6),i(80,`
                `),r(81,"label",19),i(82,"Number of Coffee Trees:"),a(),i(83,`
                `),r(84,"input",20),q("ngModelChange",function(l){return B(t.item.number_of_coffee_trees,l)||(t.item.number_of_coffee_trees=l),l}),a(),i(85,`
                `),_(86,$i,4,1,"div",11),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),r(90,"div",5),i(91,`
              `),r(92,"div",6),i(93,`
                `),r(94,"label",21),i(95,"Cooperative Society:"),a(),i(96,`
                `),r(97,"select",22),q("ngModelChange",function(l){return B(t.item.cooperative_society_id,l)||(t.item.cooperative_society_id=l),l}),i(98,`
                  `),r(99,"option",9),i(100,"--- Select society ---"),a(),i(101,`
                  `),_(102,Qi,2,3,"option",10),i(103,`
                `),a(),i(104,`
                `),_(105,Xi,4,1,"div",11),i(106,`
              `),a(),i(107,`
            `),a(),i(108,`
            `),r(109,"div",12),i(110,`
              `),r(111,"div",6),i(112,`
                `),r(113,"label",23),i(114,"Country:"),a(),i(115,`
                `),r(116,"select",24),q("ngModelChange",function(l){return B(t.item.country_id,l)||(t.item.country_id=l),l}),i(117,`
                  `),r(118,"option",9),i(119,"--- Select country ---"),a(),i(120,`
                  `),_(121,Ji,2,3,"option",10),i(122,`
                `),a(),i(123,`
                `),_(124,en,4,1,"div",11),i(125,`
              `),a(),i(126,`
            `),a(),i(127,`
            `),r(128,"div",12),i(129,`
              `),r(130,"div",6),i(131,`
                `),r(132,"label",25),i(133,"County:"),a(),i(134,`
                `),r(135,"select",26),q("ngModelChange",function(l){return B(t.item.county_id,l)||(t.item.county_id=l),l}),i(136,`
                  `),r(137,"option",9),i(138,"--- Select county ---"),a(),i(139,`
                  `),_(140,tn,2,3,"option",10),i(141,`
                `),a(),i(142,`
                `),_(143,on,4,1,"div",11),i(144,`
              `),a(),i(145,`
            `),a(),i(146,`
            `),r(147,"div",12),i(148,`
              `),r(149,"div",6),i(150,`
                `),r(151,"label",27),i(152,"Latitude:"),a(),i(153,`
                `),r(154,"input",28),q("ngModelChange",function(l){return B(t.item.latitude,l)||(t.item.latitude=l),l}),a(),i(155,`
                `),_(156,sn,4,1,"div",11),i(157,`
              `),a(),i(158,`
            `),a(),i(159,`
            `),r(160,"div",12),i(161,`
              `),r(162,"div",6),i(163,`
                `),r(164,"label",29),i(165,"Longitude:"),a(),i(166,`
                `),r(167,"input",30),q("ngModelChange",function(l){return B(t.item.longitude,l)||(t.item.longitude=l),l}),a(),i(168,`
                `),_(169,ln,4,1,"div",11),i(170,`
              `),a(),i(171,`
            `),a(),i(172,`
            `),r(173,"div",5),i(174,`
              `),r(175,"div",6),i(176,`
                `),r(177,"label",31),i(178,"Geo Geometry/Polygons:"),a(),i(179,`
                `),r(180,"textarea",32),q("ngModelChange",function(l){return B(t.item.geo_json_geometry,l)||(t.item.geo_json_geometry=l),l}),a(),i(181,`
                `),_(182,dn,4,1,"div",11),i(183,`
              `),a(),i(184,`
            `),a(),i(185,`
          `),a(),i(186,`

          `),r(187,"div",33),i(188,`
            `),r(189,"button",34),i(190,"Cancel"),a(),i(191,`
            `),r(192,"button",35),i(193,"Submit"),a(),i(194,`
          `),a(),i(195,`

        `),a(),i(196,`

      `),a(),i(197,`
    `),a(),i(198,`
  `),a(),i(199,`
`),a()),e&2){let s,l,m,d,u,f,v,h,g,x;c("ngIf",t.mProgress()),p(9),c("formGroup",t.itemForm),p(11),z("ngModel",t.item.owner_id),c("ngClass",E(41,R,((s=t.itemForm.get("owner_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("owner_id"))==null?null:s.dirty)||((s=t.itemForm.get("owner_id"))==null?null:s.touched)))),p(5),c("ngForOf",t.mUsers),p(3),c("ngIf",((l=t.itemForm.get("owner_id"))==null?null:l.invalid)&&(((l=t.itemForm.get("owner_id"))==null?null:l.dirty)||((l=t.itemForm.get("owner_id"))==null?null:l.touched))),p(11),z("ngModel",t.item.size),c("ngClass",E(43,R,t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched))),p(2),c("ngIf",t.itemForm.get("size").invalid&&(t.itemForm.get("size").dirty||t.itemForm.get("size").touched)),p(11),z("ngModel",t.item.soil_profile),c("ngClass",E(45,R,t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched))),p(2),c("ngIf",t.itemForm.get("soil_profile").invalid&&(t.itemForm.get("soil_profile").dirty||t.itemForm.get("soil_profile").touched)),p(11),z("ngModel",t.item.coffee_species_id),c("ngClass",E(47,R,((m=t.itemForm.get("coffee_species_id"))==null?null:m.invalid)&&(((m=t.itemForm.get("coffee_species_id"))==null?null:m.dirty)||((m=t.itemForm.get("coffee_species_id"))==null?null:m.touched)))),p(5),c("ngForOf",t.mCoffeeSpecies),p(3),c("ngIf",((d=t.itemForm.get("coffee_species_id"))==null?null:d.invalid)&&(((d=t.itemForm.get("coffee_species_id"))==null?null:d.dirty)||((d=t.itemForm.get("coffee_species_id"))==null?null:d.touched))),p(11),z("ngModel",t.item.number_of_coffee_trees),c("ngClass",E(49,R,t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched))),p(2),c("ngIf",t.itemForm.get("number_of_coffee_trees").invalid&&(t.itemForm.get("number_of_coffee_trees").dirty||t.itemForm.get("number_of_coffee_trees").touched)),p(11),z("ngModel",t.item.cooperative_society_id),c("ngClass",E(51,R,((u=t.itemForm.get("cooperative_society_id"))==null?null:u.invalid)&&(((u=t.itemForm.get("cooperative_society_id"))==null?null:u.dirty)||((u=t.itemForm.get("cooperative_society_id"))==null?null:u.touched)))),p(5),c("ngForOf",t.mCooperativeSocieties),p(3),c("ngIf",((f=t.itemForm.get("cooperative_society_id"))==null?null:f.invalid)&&(((f=t.itemForm.get("cooperative_society_id"))==null?null:f.dirty)||((f=t.itemForm.get("cooperative_society_id"))==null?null:f.touched))),p(11),z("ngModel",t.item.country_id),c("ngClass",E(53,R,((v=t.itemForm.get("country_id"))==null?null:v.invalid)&&(((v=t.itemForm.get("country_id"))==null?null:v.dirty)||((v=t.itemForm.get("country_id"))==null?null:v.touched)))),p(5),c("ngForOf",t.mCountries),p(3),c("ngIf",((h=t.itemForm.get("country_id"))==null?null:h.invalid)&&(((h=t.itemForm.get("country_id"))==null?null:h.dirty)||((h=t.itemForm.get("country_id"))==null?null:h.touched))),p(11),z("ngModel",t.item.county_id),c("ngClass",E(55,R,((g=t.itemForm.get("county_id"))==null?null:g.invalid)&&(((g=t.itemForm.get("county_id"))==null?null:g.dirty)||((g=t.itemForm.get("county_id"))==null?null:g.touched)))),p(5),c("ngForOf",t.mCounties),p(3),c("ngIf",((x=t.itemForm.get("county_id"))==null?null:x.invalid)&&(((x=t.itemForm.get("county_id"))==null?null:x.dirty)||((x=t.itemForm.get("county_id"))==null?null:x.touched))),p(11),z("ngModel",t.item.latitude),c("ngClass",E(57,R,t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched))),p(2),c("ngIf",t.itemForm.get("latitude").invalid&&(t.itemForm.get("latitude").dirty||t.itemForm.get("latitude").touched)),p(11),z("ngModel",t.item.longitude),c("ngClass",E(59,R,t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched))),p(2),c("ngIf",t.itemForm.get("longitude").invalid&&(t.itemForm.get("longitude").dirty||t.itemForm.get("longitude").touched)),p(11),z("ngModel",t.item.geo_json_geometry),c("ngClass",E(61,R,t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched))),p(2),c("ngIf",t.itemForm.get("geo_json_geometry").invalid&&(t.itemForm.get("geo_json_geometry").dirty||t.itemForm.get("geo_json_geometry").touched)),p(10),c("disabled",t.itemForm.invalid)}},dependencies:[re,se,W,$,ee,Q,K,X,J,me,Ce,xe,ve,Re,ye,ae,le,pe,de],encapsulation:2})}};var $t=Ee(ai());var pn=o=>({"is-invalid":o}),un=(o,n,e)=>({"bg-danger":o,"bg-warning":n,"bg-success":e}),cn=()=>[1],_n=(o,n)=>({active:o,disabled:n});function fn(o,n){o&1&&F(0,"app-progress")}function hn(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function gn(o,n){if(o&1&&(r(0,"div",24),i(1,`
                  `),_(2,hn,2,0,"div",1),i(3,`
                `),a()),o&2){let e=y();p(2),c("ngIf",e.search_term.errors==null?null:e.search_term.errors.required)}}function vn(o,n){if(o&1){let e=Le();r(0,"button",37),T("click",function(){fe(e);let s=y().$implicit,l=y(2);return he(l.onDelete(s))}),F(1,"i",38),a()}}function yn(o,n){if(o&1&&(r(0,"tr"),i(1,`
                `),r(2,"td"),i(3),ne(4,"number"),a(),i(5,`
                `),r(6,"td"),i(7),a(),i(8,`
                `),r(9,"td"),i(10),a(),i(11,`
                `),i(12,`
                `),i(13,`
                `),r(14,"td"),i(15),ne(16,"number"),a(),i(17,`
                `),r(18,"td"),i(19,`
                  `),i(20,`
                  `),r(21,"span",30),i(22),a(),i(23,`
                `),a(),i(24,`
                `),r(25,"td"),i(26),ne(27,"date"),a(),r(28,"td"),i(29,`
                  `),r(30,"div",31),i(31,`
                    `),r(32,"button",32),F(33,"i",33),a(),i(34,`
                    `),r(35,"button",34),i(36," "),F(37,"i",35),a(),i(38,`
                    `),_(39,vn,2,0,"button",36),i(40,`
                  `),a(),i(41,`
                `),a(),i(42,`
              `),a()),o&2){let e=n.$implicit,t=n.index,s=y(2);p(3),ge("",oe(4,12,s.mPageFrom+t),"."),p(4),S(e.farmer==null?null:e.farmer.name),p(3),ge("",e.size," ha"),p(5),S(oe(16,14,e.tree_count)),p(6),c("ngClass",wt(18,un,e.risk_level_id==1||e.risk_level_id==2,e.risk_level_id==3,e.risk_level_id==4||e.risk_level_id==5)),p(),S(e==null||e.risk_level==null?null:e.risk_level.name),p(4),ge("",oe(27,16,e.created_at),`
                `),p(6),c("routerLink",dt("/coffee-plots/show/",e.id)),p(3),c("routerLink",dt("/coffee-plots/edit/",e.id)),p(4),c("ngIf",s.mAppContextService.hasRoles(Pt(22,cn)))}}function Cn(o,n){if(o&1&&(r(0,"div",25),i(1,`
          `),r(2,"table",26),i(3,`
            `),r(4,"thead",27),i(5,`
              `),r(6,"tr"),i(7,`
                `),r(8,"th",28),i(9,"#"),a(),i(10,`
                `),r(11,"th",28),i(12,"Farmer"),a(),i(13,`
                `),r(14,"th",28),i(15,"Size"),a(),i(16,`
                `),i(17,`
                `),r(18,"th",28),i(19,"Tree Count"),a(),i(20,`
                `),r(21,"th",28),i(22,"Risk Level"),a(),i(23,`
                `),r(24,"th",28),i(25,"Created"),a(),i(26,`
                `),r(27,"th",28),i(28,"Action"),a(),i(29,`
              `),a(),i(30,`
            `),a(),i(31,`
            `),r(32,"tbody"),i(33,`
              `),_(34,yn,43,23,"tr",29),i(35,`
            `),a(),i(36,`
          `),a(),i(37,`
        `),a()),o&2){let e=y();p(34),c("ngForOf",e.mPlots)}}function xn(o,n){if(o&1){let e=Le();r(0,"li",41),i(1,`
              `),r(2,"a",42),T("click",function(){let s=fe(e).$implicit,l=y(2);return he(l.onChangePage(s.url))}),a(),i(3,`
            `),a()}if(o&2){let e=n.$implicit;c("ngClass",Ft(2,_n,e.active,!e.url)),p(2),c("innerHTML",e.label,xt)}}function Sn(o,n){if(o&1&&(r(0,"div"),i(1,`
          `),r(2,"ul",39),i(3,`
            `),_(4,xn,4,5,"li",40),i(5,`
          `),a(),i(6,`
        `),a()),o&2){let e=y();p(4),c("ngForOf",e.links)}}function bn(o,n){o&1&&(i(0,`
          `),r(1,"p",43),i(2,"No items"),a(),i(3,`
        `))}var Ye=class o{constructor(n,e,t){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.mPlots={};this.links=[];this.mProgress=V(!1)}ngOnInit(){this.index(),this.search_term=new Ht("",L.required),this.itemForm=new Vt({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mCoffeePlotService.allItems().subscribe({next:n=>{n&&(this.mPageFrom=n.from,this.mPlots=n.data,this.links=n.links),this.mProgress.set(!1)},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}onChangePage(n){this.mProgress.set(!0),this.mCoffeePlotService.paginateItems(n).subscribe({next:e=>{e&&(this.mPageFrom=e.from,this.mPlots=e.data,this.links=e.links,this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onDelete(n){$t.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+n.size+' ha"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(t=>{t.isConfirmed&&(this.mProgress.set(!0),this.mCoffeePlotService.deleteItem(n).subscribe({next:s=>{s&&(this.mPlots=this.mPlots.filter(l=>l.id!==n.id),this.mToastrService.warning(s.message),this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.warning(s.error.message),this.mProgress.set(!1)}}))})}onSubmit(n){this.mProgress.set(!0),this.mCoffeePlotService.searchItems(n).subscribe({next:e=>{e&&(this.mPlots=e.salutations,this.mToastrService.success(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onSearch(n){this.mProgress.set(!0),this.mCoffeePlotService.searchItems(n).subscribe({next:e=>{e&&(this.mPlots=e.data,this.mToastrService.success(e.message),this.mProgress.set(!1))},error:e=>{e.error.message&&this.mToastrService.warning(e.error.message),this.mProgress.set(!1)}})}onSyncPlotItems(n,e){let t={category_id:n,data_source_id:e};this.mProgress.set(!0),this.mCoffeePlotService.syncPlotItems(t).subscribe({next:s=>{s&&(console.log(s),this.mToastrService.success(s.message),this.index(),this.mProgress.set(!1))},error:s=>{s.error.message&&this.mToastrService.error(s.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(P(G),P(Y),P(D))}}static{this.\u0275cmp=H({type:o,selectors:[["app-index"]],standalone:!1,decls:86,vars:9,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/coffee-plots/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],["role","group","aria-label","Basic example",1,"btn-group"],[2,"display","inline"],["cButton","","cDropdownToggle","",1,"btn","btn-light","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-sync"],["cDropdownMenu","",1,"border-0"],["cDropdownItem","",1,"btn-icon",3,"click"],["routerLink","/coffee-plots/locations",1,"btn","btn-dark","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-map-pin"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"badge","rounded-pill",3,"ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(e,t){if(e&1&&(_(0,fn,1,0,"app-progress",1),r(1,"c-row"),i(2,`
  `),r(3,"c-col",2),i(4,`
    `),r(5,"c-card",3),i(6,`
      `),r(7,"c-card-header"),i(8,`
        `),r(9,"div",4),i(10,`
          `),r(11,"div",5),i(12,`
            `),r(13,"a",6),i(14,`
              `),F(15,"i",7),i(16,` Add
            `),a(),i(17,`
            `),r(18,"div",8),i(19,`
              `),r(20,"c-dropdown",9),i(21,`
                `),r(22,"button",10),i(23,`
                  `),F(24,"i",11),i(25,` Plots/Forests
                `),a(),i(26,`
                `),r(27,"ul",12),i(28,`
                    `),r(29,"li",13),T("click",function(){return t.onSyncPlotItems("1","1")}),i(30,"GPS Surveys > 4ha"),a(),i(31,`
                    `),r(32,"li",13),T("click",function(){return t.onSyncPlotItems("0","1")}),i(33,"GPS Surveys < 4ha"),a(),i(34,`
                    `),r(35,"li",13),T("click",function(){return t.onSyncPlotItems("1","2")}),i(36,"Remote Sensing > 4ha"),a(),i(37,`
                    `),r(38,"li",13),T("click",function(){return t.onSyncPlotItems("0","2")}),i(39,"Remote Sensing < 4ha"),a(),i(40,`
                `),a(),i(41,`
                `),i(42,`
              `),a(),i(43,`
              `),r(44,"a",14),i(45,`
                `),F(46,"i",15),i(47,` Map
              `),a(),i(48,`
            `),a(),i(49,`
          `),a(),i(50,`
          `),r(51,"div"),i(52,`
            `),r(53,"form",16),T("ngSubmit",function(){return t.onSearch(t.itemForm.value)}),i(54,`
              `),r(55,"div",17),i(56,`
                `),F(57,"input",18),i(58,`
                `),r(59,"div",19),i(60,`
                  `),r(61,"button",20),i(62,`
                    `),F(63,"i",21),i(64,`
                  `),a(),i(65,`
                `),a(),i(66,`
                `),_(67,gn,4,1,"div",22),i(68,`
              `),a(),i(69,`
            `),a(),i(70,`
          `),a(),i(71,`
        `),a(),i(72,`
      `),a(),i(73,`
      `),r(74,"c-card-body"),i(75,`

        `),_(76,Cn,38,1,"div",23),i(77,`

        `),_(78,Sn,7,1,"div",1),i(79,`

        `),_(80,bn,4,0,"ng-template",null,0,It),i(82,`

      `),a(),i(83,`
    `),a(),i(84,`
  `),a(),i(85,`
`),a()),e&2){let s=Lt(81);c("ngIf",t.mProgress()),p(53),c("formGroup",t.itemForm),p(4),c("ngClass",E(7,pn,t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched))),p(10),c("ngIf",t.search_term.invalid&&(t.search_term.dirty||t.search_term.touched)),p(9),c("ngIf",t.mPlots.length>0)("ngIfElse",s),p(2),c("ngIf",t.links)}},dependencies:[re,se,W,$,ee,Mt,Q,K,je,X,J,Zt,jt,me,ve,ae,le,pe,de,Ze,Bt,Nt,zt,Be,ze],styles:[".dropdown-submenu[_ngcontent-%COMP%]{position:relative}.dropdown-submenu[_ngcontent-%COMP%] > .dropdown-menu[_ngcontent-%COMP%]{top:0;left:100%;margin-top:-1px;display:none}.dropdown-submenu[_ngcontent-%COMP%]:hover > .dropdown-menu[_ngcontent-%COMP%]{display:block}.dropdown-submenu[_ngcontent-%COMP%] > .dropdown-item[_ngcontent-%COMP%]{cursor:pointer}"]})}};function En(o,n){o&1&&F(0,"app-progress")}function Ln(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.farmer==null?null:e.item.farmer.name)}}function Pn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),ge("",e.item.size," ha")}}function Fn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.soil_profile)}}function wn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.coffee_species==null?null:e.item.coffee_species.name)}}function In(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.cooperative_society==null?null:e.item.cooperative_society.name)}}function Tn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.country==null?null:e.item.country.name)}}function kn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.county==null?null:e.item.county.name)}}function Mn(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.latitude)}}function On(o,n){if(o&1&&(r(0,"div",11),i(1),a()),o&2){let e=y();p(),S(e.item.longitude)}}function An(o,n){if(o&1&&(r(0,"div",11),i(1),ne(2,"date"),a()),o&2){let e=y();p(),S(oe(2,1,e.item.created_at))}}function Nn(o,n){if(o&1&&(r(0,"div",11),i(1),ne(2,"date"),a()),o&2){let e=y();p(),S(oe(2,1,e.item.updated_at))}}var et=class o{constructor(n,e,t,s){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.route=s;this.mProgress=V(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mCoffeePlotService.getOneItem(this.id).subscribe({next:n=>{n&&(this.item=n,this.mProgress.set(!1))},error:n=>{n.error.message&&this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(e){return new(e||o)(P(G),P(Y),P(D),P(De))}}static{this.\u0275cmp=H({type:o,selectors:[["app-show"]],standalone:!1,decls:145,vars:12,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","investor_id"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],[1,"text-muted"]],template:function(e,t){e&1&&(_(0,En,1,0,"app-progress",0),r(1,"c-row"),i(2,`
  `),r(3,"c-col",1),i(4,`
    `),r(5,"c-card",2),i(6,`
      `),r(7,"c-card-body"),i(8,`

        `),r(9,"div"),i(10,`
          `),r(11,"div",3),i(12,`
            `),r(13,"div",4),i(14,`
              `),r(15,"div",5),i(16,`
                `),r(17,"label",6),i(18,"Owner:"),a(),i(19,`
                `),_(20,Ln,2,1,"div",7),i(21,`
              `),a(),i(22,`
            `),a(),i(23,`
            `),r(24,"div",4),i(25,`
              `),r(26,"div",5),i(27,`
                `),r(28,"label",6),i(29,"Size:"),a(),i(30,`
                `),_(31,Pn,2,1,"div",7),i(32,`
              `),a(),i(33,`
            `),a(),i(34,`
            `),r(35,"div",4),i(36,`
              `),r(37,"div",5),i(38,`
                `),r(39,"label",6),i(40,"Soil Profile:"),a(),i(41,`
                `),_(42,Fn,2,1,"div",7),i(43,`
              `),a(),i(44,`
            `),a(),i(45,`
            `),r(46,"div",4),i(47,`
              `),r(48,"div",5),i(49,`
                `),r(50,"label",6),i(51,"Coffee Species:"),a(),i(52,`
                `),_(53,wn,2,1,"div",7),i(54,`
              `),a(),i(55,`
            `),a(),i(56,`
            `),r(57,"div",8),i(58,`
              `),r(59,"div",5),i(60,`
                `),r(61,"label",6),i(62,"Cooperative Society:"),a(),i(63,`
                `),_(64,In,2,1,"div",7),i(65,`
              `),a(),i(66,`
            `),a(),i(67,`
            `),r(68,"div",4),i(69,`
              `),r(70,"div",5),i(71,`
                `),r(72,"label",6),i(73,"Country:"),a(),i(74,`
                `),_(75,Tn,2,1,"div",7),i(76,`
              `),a(),i(77,`
            `),a(),i(78,`
            `),r(79,"div",4),i(80,`
              `),r(81,"div",5),i(82,`
                `),r(83,"label",6),i(84,"County:"),a(),i(85,`
                `),_(86,kn,2,1,"div",7),i(87,`
              `),a(),i(88,`
            `),a(),i(89,`
            `),r(90,"div",4),i(91,`
              `),r(92,"div",5),i(93,`
                `),r(94,"label",6),i(95,"Latitude:"),a(),i(96,`
                `),_(97,Mn,2,1,"div",7),i(98,`
              `),a(),i(99,`
            `),a(),i(100,`
            `),r(101,"div",4),i(102,`
              `),r(103,"div",5),i(104,`
                `),r(105,"label",6),i(106,"Longitude:"),a(),i(107,`
                `),_(108,On,2,1,"div",7),i(109,`
              `),a(),i(110,`
            `),a(),i(111,`
            `),r(112,"div",4),i(113,`
              `),r(114,"div",5),i(115,`
                `),r(116,"label",6),i(117,"Created At:"),a(),i(118,`
                `),_(119,An,3,3,"div",7),i(120,`
              `),a(),i(121,`
            `),a(),i(122,`
            `),r(123,"div",4),i(124,`
              `),r(125,"div",5),i(126,`
                `),r(127,"label",6),i(128,"Updated At:"),a(),i(129,`
                `),_(130,Nn,3,3,"div",7),i(131,`
              `),a(),i(132,`
            `),a(),i(133,`
          `),a(),i(134,`
          `),r(135,"div",9),i(136,`
            `),r(137,"button",10),i(138,"Cancel"),a(),i(139,`
          `),a(),i(140,`
        `),a(),i(141,`

      `),a(),i(142,`
    `),a(),i(143,`
  `),a(),i(144,`
`),a()),e&2&&(c("ngIf",t.mProgress()),p(20),c("ngIf",t.item.owner),p(11),c("ngIf",t.item.size),p(11),c("ngIf",t.item.soil_profile),p(11),c("ngIf",t.item.coffee_species_id),p(11),c("ngIf",t.item.cooperative_society_id),p(11),c("ngIf",t.item.country),p(11),c("ngIf",t.item.county),p(11),c("ngIf",t.item.latitude),p(11),c("ngIf",t.item.longitude),p(11),c("ngIf",t.item.created_at),p(11),c("ngIf",t.item.updated_at))},dependencies:[W,$,ee,Q,K,X,J,ze],encapsulation:2})}};var A=Ee(Ue());var C=Ee(Ue(),1);var we=class{constructor(n){this._radius=n,this._sqRadius=n*n,this._cellSize=2*n,this._rows=new Map}addObject(n,e){let t=this._getCoord(e.x),s=this._getCoord(e.y),l=this._rows.get(s);l||(l=new Map,this._rows.set(s,l));let m=l.get(t);m||(m=[],l.set(t,m)),m.push(n,e.x,e.y)}removeObject(n,e){let t=this._getCoord(e.x),s=this._getCoord(e.y),l=this._rows.get(s),m=l?.get(t);if(!l||!m)return!1;for(let d=0;d<m.length;d+=3)if(m[d]===n){if(m.length===3)l.delete(t),l.size===0&&this._rows.delete(s);else{for(let u=d+3;u<m.length;u++)m[u-3]=m[u];m.length-=3}return!0}return!1}getNearObject(n){let e=n.x,t=n.y,s=this._getCoord(e-this._radius),l=this._getCoord(t-this._radius),m=this._sqRadius,d=null;for(let u=0;u<2;u++){let f=this._rows.get(l+u);if(f)for(let v=0;v<2;v++){let h=f.get(s+v);if(h)for(let g=0;g<h.length;g+=3){let x=h[g+1]-e,I=h[g+2]-t,O=x*x+I*I;(O<m||O<=m&&d===null)&&(m=O,d=h[g])}}}return d}_getCoord(n){let e=Math.floor(n/this._cellSize);return isFinite(e)?e:n}};var b=Ee(Ue(),1);var Qt={getDistant(o,n){let e=n[1].lat-n[0].lat;return(n[0].lng-n[1].lng)*(o.lat-n[0].lat)+e*(o.lng-n[0].lng)},findMostDistantPointFromBaseLine(o,n){let e=[],t=0,s=null,l,m,d;for(l=n.length-1;l>=0;l--){if(m=n[l],d=this.getDistant(m,o),d>0)e.push(m);else continue;d>t&&(t=d,s=m)}return{maxPoint:s,newPoints:e}},buildConvexHull(o,n){let e=this.findMostDistantPointFromBaseLine(o,n);return e.maxPoint?[...this.buildConvexHull([o[0],e.maxPoint],e.newPoints),...this.buildConvexHull([e.maxPoint,o[1]],e.newPoints)]:[o[0]]},getConvexHull(o){if(o.length===0)return[];let n=-1/0,e=1/0,t=-1/0,s=1/0,l=o[0],m=o[0],d=o[0],u=o[0],f,v,h;for(h=o.length-1;h>=0;h--){let g=o[h];g.lat>n&&(l=g,n=g.lat),g.lat<e&&(m=g,e=g.lat),g.lng>t&&(d=g,t=g.lng),g.lng<s&&(u=g,s=g.lng)}return e!==n?(v=m,f=l):(v=u,f=d),[...this.buildConvexHull([v,f],o),...this.buildConvexHull([f,v],o)]}};var zn=b.version.startsWith("1."),w=new WeakMap,Bn=.5;function qn(o){let n=o?.getElement();return n instanceof SVGGeometryElement?n:null}var _e="leaflet.markercluster",_t=250,Yt="cubic-bezier(0,0,0.25,1)",Kt;function ei(){return Kt??=window.matchMedia("(prefers-reduced-motion: reduce)"),Kt.matches}function ti(o){let n=o._shadow;return[o.getElement(),n].filter(e=>e!=null)}function ue(o){return(o instanceof b.Marker||o instanceof b.Path)&&!!o.getElement()}function Ie(o){return o instanceof b.Marker?o.options.opacity??1:1}function Xt(o){return o?Array.isArray(o)?new b.Point(o[0],o[1]):new b.Point(o.x,o.y):new b.Point(0,0)}function Jt(o){return`${o.x}px ${o.y}px`}function N(o,n,e,t,s,l=!1){let m=new b.Point(0,0);for(let d of ti(o))(n||e)&&!ei()&&d.animate({translate:[Jt(n??m),Jt(e??m)]},l?{duration:_t,easing:Yt,id:_e}:{duration:s,easing:"ease-out",id:_e}),t!==void 0&&d.animate([{opacity:t,offset:0}],{duration:s,easing:"ease-in",id:_e})}function ft(o,n=!1){for(let e of o)for(let t of e.getAnimations({subtree:n}))t.id===_e&&t.cancel()}function Te(o){ue(o)&&ft(ti(o))}function ct(o,n,e,t=!1){let s=o.options.opacity;n||o.setStyle({opacity:0});let l=qn(o);if(l){if(!ei()){let m=`${l.getTotalLength()+.1}`,d={strokeDasharray:m,strokeDashoffset:m},u={strokeDasharray:m,strokeDashoffset:"0"};l.animate(n?[d,u]:[u,d],t?{duration:_t,easing:Yt,id:_e}:{duration:e,easing:"ease-out",id:_e})}l.animate([{strokeOpacity:n?0:s,offset:0}],{duration:e,easing:"ease-in",id:_e})}}function tt(o,n,e){return n.subtract(o.latLngToLayerPoint(e.getLatLng()).round())}var M=class o extends b.Marker{constructor(n,e,t,s){super(t?t.getLatLng():new b.LatLng(0,0),{pane:n.options.clusterPane}),this._gridPoint=void 0,this.options.icon=this,this._group=n,this._zoom=e,this._markers=[],this._childClusters=[],this._childCount=0,this._iconNeedsUpdate=!0,this._boundsNeedUpdate=!0,this._fading=!1,this._bounds=new b.LatLngBounds,this._parent=void 0,this._iconObj=void 0,t&&this._addChild(t),s&&this._addChild(s)}getAllChildMarkers(n,e){return this._getChildren(n||[],e)}_getChildren(n=[],e=!1){for(let s=this._childClusters.length-1;s>=0;s--)this._childClusters[s]._getChildren(n,e);let t=this._group._dragging;for(let s=this._markers.length-1;s>=0;s--)e&&t.has(this._markers[s])||n.push(this._markers[s]);return n}getChildCount(){return this._childCount}zoomToBounds(n){let e=this._childClusters.slice(),t=this._zoom+1,s=this._group._map,l=n??{},m=Xt(l.paddingTopLeft||l.padding).add(Xt(l.paddingBottomRight||l.padding)),d=s.getBoundsZoom(this._bounds,!1,m),u=s.getZoom();for(;e.length>0&&d>t;)t++,e=e.flatMap(f=>f._childClusters);d>t?s.setView(this.getLatLng(),t):d<=u?s.setView(this.getLatLng(),u+1):s.fitBounds(this._bounds,n)}getBounds(){let n=new b.LatLngBounds;return n.extend(this._bounds),n}getConvexHull(){return Qt.getConvexHull(this._getChildren().map(n=>n.getLatLng()))}_updateIcon(){this._iconNeedsUpdate=!0,this.getElement()&&this.setIcon(this.options.icon)}createIcon(){return(this._iconNeedsUpdate||!this._iconObj)&&(this._iconObj=this._group.options.iconCreateFunction(this),this._iconNeedsUpdate=!1),this._iconObj.createIcon()}createShadow(){return this._iconObj.createShadow()}_getPopupAnchor(){return this._withIconObj(()=>super._getPopupAnchor())}_getTooltipAnchor(n){return this._withIconObj(()=>super._getTooltipAnchor(n))}_withIconObj(n){let e=this.options,t=e.icon;this._iconObj??=this._group.options.iconCreateFunction(this),e.icon=this._iconObj;try{return n()}finally{e.icon=t}}_initIcon(){super._initIcon();let n=this._group,e=this._icon;e.setAttribute("aria-label",n.options.clusterLabel(this)),n._spiderfiesOnClick(this)?e.setAttribute("aria-expanded",`${n._spiderfied===this}`):e.removeAttribute("aria-expanded"),n.options.showCoverageOnHover&&b.DomEvent.on(e,{focus:this._showCoverage,blur:this._hideCoverage},this)}_removeIcon(){this._icon?.contains(document.activeElement)&&this._map?.getContainer().focus({preventScroll:!0}),super._removeIcon()}_showCoverage(){this._group._showCoverage({layer:this})}_hideCoverage(){this._group._hideCoverage()}_setExpanded(n){let e=this._icon;if(!e)return;e.setAttribute("aria-expanded",`${n}`);let t=document.activeElement;!n&&t&&this._getChildren().some(s=>s.getElement?.()?.contains(t))&&e.focus({preventScroll:!0})}_addChild(n){let e=1;n instanceof o?(this._childClusters.push(n),n._parent=this,e=n._childCount):this._markers.push(n);let t=this;for(;t;)t._childCount+=e,t._iconNeedsUpdate=!0,t._boundsNeedUpdate=!0,t=t._parent}_recalculateBounds(){let n=this._markers,e=this._childClusters,t=this._childCount,s=0,l=0;if(this._bounds=new b.LatLngBounds,t!==0){for(let m=0;m<n.length;m++){let d=n[m].getLatLng();this._bounds.extend(d),s+=d.lat,l+=d.lng}for(let m=0;m<e.length;m++){let d=e[m];d._boundsNeedUpdate&&d._recalculateBounds(),this._bounds.extend(d._bounds);let u=d._wLatLng,f=d._childCount;s+=u.lat*f,l+=u.lng*f}this._wLatLng=new b.LatLng(s/t,l/t),this._latlng=this._wLatLng,this._boundsNeedUpdate=!1}}_addToMap(){this._group._featureGroup.addLayer(this)}_recursivelyAnimateChildrenIn(n,e,t){let s=this._group._map,l=m=>{if(ue(m)){let d=Ie(m);m.clusterHide(),N(m,null,tt(s,e,m),d,this._group.options.animationDuration)}};this._recursively(n,this._group._minZoom,t-1,m=>{for(let d=m._markers.length-1;d>=0;d--)l(m._markers[d])},m=>{for(let d=m._childClusters.length-1;d>=0;d--)l(m._childClusters[d])})}_recursivelyAnimateChildrenInAndAddSelfToMap(n,e,t,s,l){this._recursively(n,l,t,m=>{m._recursivelyAnimateChildrenIn(n,m._group._map.latLngToLayerPoint(m.getLatLng()).round(),s),m._addToMap(),m._isSingleParent()&&s-1===l?m._recursivelyRemoveChildrenFromMap(e,t,s):N(m,null,null,0,m._group.options.animationDuration)})}_recursivelyAddChildrenToMap(n,e,t){let s=this._group,l=n&&s._map.latLngToLayerPoint(n).round();this._recursively(t,s._minZoom-1,e,m=>{if(e!==m._zoom)for(let d=m._markers.length-1;d>=0;d--){let u=m._markers[d];t.contains(u.getLatLng())&&(s._featureGroup.addLayer(u),l&&ue(u)&&N(u,tt(s._map,l,u),null,0,s.options.animationDuration))}},m=>{m._addToMap(),l&&N(m,tt(s._map,l,m),null,void 0,s.options.animationDuration)})}_recursivelyRemoveChildrenFromMap(n,e,t,s,l){this._recursively(n,e-1,t-1,m=>{for(let d=m._markers.length-1;d>=0;d--){let u=m._markers[d];(!s||!s.contains(u.getLatLng()))&&!(l&&m._group._keepForPopup(u))&&(m._group._featureGroup.removeLayer(u),u.clusterShow&&u.clusterShow())}},m=>{for(let d=m._childClusters.length-1;d>=0;d--){let u=m._childClusters[d];(!s||!s.contains(u.getLatLng()))&&!(l&&m._group._keepForPopup(u))&&(m._group._featureGroup.removeLayer(u),u.clusterShow&&u.clusterShow())}})}_recursively(n,e,t,s,l){let m=this._childClusters,d=this._zoom;if(e<=d&&(s&&s(this),l&&d===t&&l(this)),d<e||d<t)for(let u=m.length-1;u>=0;u--){let f=m[u];f._boundsNeedUpdate&&f._recalculateBounds(),n.intersects(f._bounds)&&f._recursively(n,e,t,s,l)}}_isSingleParent(){return this._childClusters.length>0&&this._childClusters[0]._childCount===this._childCount}spiderfy(){let n=this._group;if(n._spiderfied===this||n._inZoomAnimation)return;let e=this._getChildren([],!0),t=n._map.latLngToLayerPoint(this.getLatLng()),s=this,l;n._unspiderfy(),n._spiderfied=this,this._setExpanded(!0),n.options.spiderfyShapePositions?l=n.options.spiderfyShapePositions(e.length,t):e.length>=s._circleSpiralSwitchover?l=s._generatePointsSpiral(e.length,t):(t.y+=10,l=s._generatePointsCircle(e.length,t)),this._animationSpiderfy(e,l);let m=this._icon;if(m){let d=e.map(u=>u.getElement?.());m.after(...d.filter(u=>u?.parentNode===m.parentNode))}}unspiderfy(){this._unspiderfy()}_unspiderfy(n=!1){if(this._fading){this._noanimationUnspiderfy();return}this._group._inZoomAnimation||(this._setExpanded(!1),this._animationUnspiderfy(n),this._group._spiderfied=null)}_generatePointsCircle(n,e){let t=this._group.options.spiderfyDistanceMultiplier*this._circleFootSeparation*(2+n),s=this._2PI/n,l=[],m=t/this._2PI;m=Math.max(m,35),l.length=n;for(let d=0;d<n;d++){let u=this._circleStartAngle+d*s;l[d]=new b.Point(e.x+m*Math.cos(u),e.y+m*Math.sin(u)).round()}return l}_generatePointsSpiral(n,e){let t=this._group.options.spiderfyDistanceMultiplier,s=t*this._spiralFootSeparation,l=t*this._spiralLengthFactor*this._2PI,m=[],d=t*this._spiralLengthStart,u=0;m.length=n;for(let f=n;f>=0;f--)f<n&&(m[f]=new b.Point(e.x+d*Math.cos(u),e.y+d*Math.sin(u)).round()),u+=s/d+f*5e-4,d+=l/u;return m}_fadeUnspiderfy(){let n=this._group,e=n.options.animationDuration;this._fading=!0,this.setOpacity(1),N(this,null,null,n.options.spiderfiedClusterOpacity,e);for(let t of this._getChildren([],!0)){let s=n._spiders.get(t);if(s){if(t.closePopup(),ue(t)){let l=Ie(t);t.clusterHide(),N(t,null,null,l,e)}ct(s.leg,!1,e)}}}_noanimationUnspiderfy(){let n=this._group,e=n._map,t=n._featureGroup,s=n._spiders,l=this._getChildren([],!0);this._setExpanded(!1),this._fading=!1,n._ignoreMove=!0,this.setOpacity(1);for(let m=l.length-1;m>=0;m--){let d=l[m],u=s.get(d);u&&(Te(d),d.clusterShow?.()),t.removeLayer(d),u&&(s.delete(d),u.latlng&&d.setLatLng(u.latlng),d.setZIndexOffset&&d.setZIndexOffset(0),e.removeLayer(u.leg))}n.fire("unspiderfied",{cluster:this,markers:l}),n._ignoreMove=!1,n._spiderfied=null}_animationSpiderfy(n,e){let t=this._group,s=t._map,l=t._featureGroup,m=this.getLatLng(),d=s.latLngToLayerPoint(m).round(),u=t.options.animationDuration,f=yt({},t.options.spiderLegPolylineOptions);f.opacity??=Bn,t._ignoreMove=!0,t._animationStart();for(let v=0;v<n.length;v++){let h=n[v],g=s.layerPointToLatLng(e[v]),x=new b.Polyline([m,g],f);s.addLayer(x),t._spiders.set(h,{leg:x,latlng:h.getLatLng()}),ct(x,!0,u),h.setZIndexOffset&&h.setZIndexOffset(1e6),h.setLatLng(g),l.addLayer(h),ue(h)&&N(h,tt(s,d,h),null,0,u)}this.setOpacity(t.options.spiderfiedClusterOpacity),N(this,null,null,1,u),t._ignoreMove=!1,setTimeout(()=>{t._animationEnd(),t.fire("spiderfied",{cluster:this,markers:n})},u)}_animationUnspiderfy(n){let e=this._group,t=e._map,s=e._featureGroup,l=e._spiders,m=n?_t-50:e.options.animationDuration,d=this._getChildren([],!0),u=v=>t.latLngToLayerPoint(v).round(),f=u(this.getLatLng());e._ignoreMove=!0,e._animationStart(),this.setOpacity(1),N(this,null,null,e.options.spiderfiedClusterOpacity,m);for(let v=d.length-1;v>=0;v--){let h=d[v],g=l.get(h),x=g?.latlng;if(!g||!x)continue;h.closePopup();let I=u(x),O=n?I:u(h.getLatLng());if(h.setLatLng(x),g.latlng=null,ue(h)){let U=Ie(h);h.clusterHide(),N(h,O.subtract(I),f.subtract(I),U,m,n)}else s.removeLayer(h);ct(g.leg,!1,m,n)}e._ignoreMove=!1,setTimeout(()=>{let v=0;for(let h=d.length-1;h>=0;h--)l.has(d[h])&&v++;for(let h=d.length-1;h>=0;h--){let g=d[h],x=l.get(g);x&&(g.clusterShow&&g.clusterShow(),Te(g),g.setZIndexOffset&&g.setZIndexOffset(0),v>1&&s.removeLayer(g),t.removeLayer(x.leg),l.delete(g))}e._animationEnd(),e.fire("unspiderfied",{cluster:this,markers:d})},m)}};zn&&(M.prototype.options=Object.create(b.Marker.prototype.options));M.mergeOptions(b.Icon.defaultOptions??b.Icon.prototype.options);Object.assign(M.prototype,{_2PI:Math.PI*2,_circleFootSeparation:25,_circleStartAngle:0,_spiralFootSeparation:28,_spiralLengthStart:11,_spiralLengthFactor:5,_circleSpiralSwitchover:9});var it=class extends M{_animationSpiderfy(n,e){let t=this._group,s=t._map,l=t._featureGroup,m=this._group.options.spiderLegPolylineOptions;t._ignoreMove=!0;for(let d=0;d<n.length;d++){let u=s.layerPointToLatLng(e[d]),f=n[d],v=new b.Polyline([this.getLatLng(),u],m);s.addLayer(v),t._spiders.set(f,{leg:v,latlng:f.getLatLng()}),f.setLatLng(u),f.setZIndexOffset&&f.setZIndexOffset(1e6),l.addLayer(f)}this.setOpacity(t.options.spiderfiedClusterOpacity),t._ignoreMove=!1,t.fire("spiderfied",{cluster:this,markers:n})}_animationUnspiderfy(){this._noanimationUnspiderfy()}_fadeUnspiderfy(){this._noanimationUnspiderfy()}};var be=Ee(Ue(),1);be.Marker.include({clusterHide(){let o=this.options.opacity;return this.setOpacity(0),this.options.opacity=o,this},clusterShow(){return this.setOpacity(this.options.opacity)},refreshIconOptions(o,n){let e=this.options.icon;return be.Util.setOptions(e,o),this.setIcon(e),n&&w.get(this)?._group.refreshClusters(this),this}});be.Path.include({clusterHide(){return this._path&&(this._path.style.opacity="0"),this},clusterShow(){return this._path&&(this._path.style.opacity=""),this}});var Me=C.version.startsWith("1."),ii=Me?"clusterclick clusterkeypress":"clusterclick",Dn=Me?{}:{pointerover:"mouseover",pointerout:"mouseout"};function ni(o){return`cluster${Dn[o]??o}`}function ke(o){return!!o.getLatLng}function nt(o){let n=[];for(let e of o)e instanceof C.LayerGroup?n.push(...nt(e.getLayers())):n.push(e);return n}var Gn=new C.LatLngBounds(new C.LatLng(-1/0,-1/0),new C.LatLng(1/0,1/0));function oi(o,n){let e=this._getExpandedVisibleBounds(),t=s=>{this._featureGroup.removeLayer(s),s.clusterShow?.()};this._topClusterLevel._recursively(this._currentShownBounds,this._minZoom-1,o-1,s=>{for(let l of s._markers)(s._zoom>=n||!e.contains(l.getLatLng()))&&t(l)},s=>s._childClusters.forEach(t)),this._topClusterLevel._recursivelyAddChildrenToMap(null,n,e),this.fire("animationend")}var jn={_animationStart(){},_animationZoomIn:oi,_animationZoomOut:oi,_animationAddLayer(o,n){this._animationAddLayerNonAnimated(o,n)}},Oe=(()=>{class o extends C.FeatureGroup{static initHooks=!0;constructor(e){super(Me?e:void 0),Me||(this._initGroup(e),this.callInitHooks())}_initGroup(e){C.Util.setOptions(this,e),this.options.iconCreateFunction||(this.options.iconCreateFunction=this._defaultIconCreateFunction),this._featureGroup=new C.FeatureGroup,this._featureGroup.addEventParent(this),this._nonPointGroup=new C.FeatureGroup,this._nonPointGroup.addEventParent(this),this._inZoomAnimation=0,this._ignoreMove=!1,this._needsClustering=new Set,this._queue=[],this._queueTimeout=null,this._spiderfied=null,this._spiders=new Map,this._shownPolygon=null,this._dragging=new Set,this._moving=null,this._keptForPopup=new Set,this._generation=0;let t=this.options.animate;t||Object.assign(this,jn),this._markerCluster=t?M:it}addLayer(e){if(e instanceof C.LayerGroup)return this.addLayers([e]);let t=e;if(!ke(t))return this._nonPointGroup.addLayer(t),this.fire("layeradd",{layer:t}),this;if(this.hasLayer(t))return this;if(w.get(t)?._group.removeLayer(t),!this._map)return this._needsClustering.add(t),this.fire("layeradd",{layer:t}),this;let s=this._addLayer(t);this._unspiderfyIfIn(s),this.fire("layeradd",{layer:t}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons();let l=this._zoom,m=t;for(;s&&s._zoom>=l;)m=s,s=s._parent;let d=this._currentShownBounds.contains(m.getLatLng());return t===this._moving&&!(d&&m===t)&&this._featureGroup.removeLayer(t),d&&(this.options.animateAddingMarkers?this._animationAddLayer(t,m):this._animationAddLayerNonAnimated(t,m)),this}removeLayer(e){if(typeof e=="number"){let l=this.getLayer(e);return l?this.removeLayer(l):this}if(e instanceof C.LayerGroup)return this.removeLayers([e]);let t=e;if(!ke(t))return this._nonPointGroup.removeLayer(t),this.fire("layerremove",{layer:t}),this;if(this._unbindChild(t),this._needsClustering.delete(t))return this.fire("layerremove",{layer:t}),this;let s=w.get(t);return s?._group!==this?this:(this._unspiderfyLayer(t),this._removeLayer(t,!0,void 0,s),this.fire("layerremove",{layer:t}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._featureGroup.hasLayer(t)&&(t===this._moving?Te(t):this._featureGroup.removeLayer(t),t.clusterShow&&t.clusterShow()),this)}addLayers(e,t){if(!Array.isArray(e))return this.addLayer(e);let s=nt(e),l=s.length,m=this._nonPointGroup;if(!this._map){let U=!t&&this.listens("layeradd");for(let te of s){if(!ke(te))m.addLayer(te);else if(!this.hasLayer(te))w.get(te)?._group.removeLayer(te),this._needsClustering.add(te);else continue;U&&this.fire("layeradd",{layer:te})}return this}let d=this._featureGroup,u=this._needsClustering,f=this._generation,{chunkedLoading:v,chunkInterval:h,chunkProgress:g}=this.options,x=performance.now(),I=0,O=()=>{if(f!==this._generation)return;if(!this._map){this.addLayers(s.slice(I));return}let U=performance.now(),te=I,ht=!t&&this.listens("layeradd"),gt=new Set;for(;I<l&&!(v&&I>te&&I%200===0&&performance.now()-U>h);I++){let ie=s[I];if(!ke(ie)){m.addLayer(ie),ht&&this.fire("layeradd",{layer:ie});continue}let st=w.get(ie);if(st){if(st._group===this)continue;st._group.removeLayer(ie)}else if(u.has(ie))continue;let at=this._addLayer(ie,gt);if(this._unspiderfyIfIn(at),ht&&this.fire("layeradd",{layer:ie}),at.getChildCount()===2){let lt=at.getAllChildMarkers(),vt=lt[0]===ie?lt[1]:lt[0];vt._map&&d.removeLayer(vt)}}this._removeFromTop(gt),g&&g(I,l,performance.now()-x),I===l?(this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds)):setTimeout(O,this.options.chunkDelay)};return O(),this}removeLayers(e){if(!Array.isArray(e))return this.removeLayer(e);let t=nt(e),s=this._featureGroup,l=this._nonPointGroup;for(let u of t)this._unbindChild(u);for(let u of t)this._unspiderfyLayer(u);let m=this.listens("layerremove"),d=new Set;for(let u of t){let f=w.get(u);this._needsClustering.delete(u)?m&&this.fire("layerremove",{layer:u}):f?f._group===this&&(this._removeLayer(u,!0,d,f),m&&this.fire("layerremove",{layer:u}),s.hasLayer(u)&&(s.removeLayer(u),u.clusterShow&&u.clusterShow())):(l.removeLayer(u),m&&this.fire("layerremove",{layer:u}))}return this._topClusterLevel?(this._removeFromTop(d),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._map&&this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds),this):this}clearLayers(){if(this._generation++,this._noanimationUnspiderfy(),this._featureGroup.clearLayers(),this._nonPointGroup.clearLayers(),this.eachLayer(e=>{let t=e;this._unbindChild(t),w.delete(t)}),this._needsClustering.clear(),this._map)this._generateInitialClusters();else{let e=this;delete e._gridClusters,delete e._gridUnclustered,delete e._points,delete e._topClusterLevel}return this}getBounds(){let e=new C.LatLngBounds;this._topClusterLevel&&e.extend(this._topClusterLevel._bounds);for(let t of this._needsClustering)e.extend(t.getLatLng());return e.extend(this._nonPointGroup.getBounds()),e}eachLayer(e,t){let s=[...this._needsClustering];this._topClusterLevel&&this._topClusterLevel._getChildren(s);for(let l=s.length-1;l>=0;l--)e.call(t,s[l]);return this._nonPointGroup.eachLayer(e,t),this}getLayers(){let e=[];return this.eachLayer(t=>{e.push(t)}),e}getLayer(e){let t;return e=Number(e),this.eachLayer(s=>{C.Util.stamp(s)===e&&(t=s)}),t}hasLayer(e){if(typeof e=="number")return!!this.getLayer(e);if(e instanceof C.LayerGroup){let t=nt([e]);return t.length>0&&t.every(s=>this.hasLayer(s))}return e?ke(e)?this._needsClustering.has(e)||w.get(e)?._group===this:this._nonPointGroup.hasLayer(e):!1}zoomToShowLayer(e,t){let s=this._map;if(!s||!this.hasLayer(e))return;let l=e,m=typeof t=="function"?t:()=>{},d=w.get(l),u=!1,f=()=>{let v=this._map!==s||!this.hasLayer(e);if(v||(s.hasLayer(l)||d&&s.hasLayer(d))&&!this._inZoomAnimation){if(s.off("moveend",f,this),this.off("animationend",f,this),v)return;s.hasLayer(l)?m():d&&(this.once("spiderfied",m,this),d.spiderfy())}else d&&!u&&!this._inZoomAnimation&&(u=!0,s.setView(l.getLatLng(),d._zoom+1))};s.hasLayer(l)&&s.getBounds().contains(l.getLatLng())?m():!d||d._zoom<Math.round(this._map.getZoom())?(this._map.on("moveend",f,this),this._map.panTo(l.getLatLng())):(this._map.on("moveend",f,this),this.on("animationend",f,this),d.zoomToBounds())}onAdd(e){if(this._map=e,!isFinite(this._map.getMaxZoom()))throw new Error("Map has no maxZoom specified");if(this._featureGroup.addTo(e),this._nonPointGroup.addTo(e),!this._gridClusters)this._generateInitialClusters();else if(this._zoomRangeChanged()){let s=this._topClusterLevel._getChildren();for(let l of s)w.delete(l),this._needsClustering.add(l);this._generateInitialClusters()}this._maxLat=e.options.crs.projection.MAX_LATITUDE,this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds(),this._map.on("zoomstart",this._stopAnimations,this),this._map.on("zoomend",this._zoomEnd,this),this._map.on("moveend",this._moveEnd,this),this._map.on("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.on("popupclose",this._popupClose,this),this._spiderfierOnAdd(),this._bindEvents();let t=[...this._needsClustering];this._needsClustering.clear(),this.addLayers(t,!0)}onRemove(e){e.off("zoomstart",this._stopAnimations,this),e.off("zoomend",this._zoomEnd,this),e.off("moveend",this._moveEnd,this),e.off("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.off("popupclose",this._popupClose,this),this._keptForPopup.clear();for(let t of this._dragging)t.off("dragend",this._childMarkerDragEnd,this);this._dragging.clear(),this._unbindEvents(),e.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._spiderfierOnRemove(),delete this._maxLat,this._hideCoverage(),this._featureGroup.remove(),this._nonPointGroup.remove(),this._featureGroup.clearLayers(),this._map=null}getVisibleParent(e){if(this._featureGroup.hasLayer(e))return e;let t=w.get(e);for(;t&&!this._featureGroup.hasLayer(t);)t=t._parent;return t||null}getParent(e){let t=e instanceof M?e._parent:w.get(e);return t?._group===this&&t!==this._topClusterLevel?t:null}_removeFromTop(e){if(e.size){let t=this._topClusterLevel;t._markers=t._markers.filter(s=>!e.has(s)),t._childClusters=t._childClusters.filter(s=>!e.has(s))}}_arraySplice(e,t){for(let s=e.length-1;s>=0;s--)if(e[s]===t)return e.splice(s,1),!0;return!1}_removeFromGridUnclustered(e,t){let s=this._gridUnclustered,l=this._points.get(e);for(;t>=this._minZoom&&s[t].removeObject(e,l);t--);}_unbindChild(e){e.off("move",this._childMarkerMoved,this),this._dragging.delete(e)&&(e.off("dragend",this._childMarkerDragEnd,this),e!==this._moving&&this._featureGroup.removeLayer(e))}_childMarkerMoved(e){let t=e.target;if(!this._dragging.has(t)){if(e.originalEvent)this._startDrag(t);else if(!this._ignoreMove){let s=t.isPopupOpen();this._moveChild(t),s&&t.openPopup()}}}_moveChild(e){let t=this._spiders.get(e);t&&(t.latlng=null);let s=this._moving;this._moving=e,this.removeLayer(e),this.addLayer(e),this._moving=s}_startDrag(e){let t=this._spiders.get(e);this._dragging.add(e),e.on("dragend",this._childMarkerDragEnd,this),t&&(this._spiders.delete(e),this._map.removeLayer(t.leg),e.setZIndexOffset?.(0),this._unspiderfy()),this._removeLayer(e,!0),this._needsClustering.add(e),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons()}_childMarkerDragEnd(e){this._moveChild(e.target)}_removeLayer(e,t,s,l=w.get(e)){let m=this._gridClusters,d=this._gridUnclustered,u=this._points,f=this._featureGroup,v=this._minZoom;for(t&&(this._removeFromGridUnclustered(e,this._maxZoom),u.delete(e)),s&&l===this._topClusterLevel?s.add(e):this._arraySplice(l._markers,e);l&&(l._childCount--,l._boundsNeedUpdate=!0,!(l._zoom<v));){if(t&&l._childCount<=1){let h=l._markers[0]===e?l._markers[1]:l._markers[0],g=l._parent;m[l._zoom].removeObject(l,l._gridPoint),d[l._zoom].addObject(h,u.get(h)),s&&g===this._topClusterLevel?s.add(l):this._arraySplice(g._childClusters,l),g._markers.push(h),w.set(h,g),l.getElement()&&(f.removeLayer(l),s||f.addLayer(h))}else l._iconNeedsUpdate=!0;l=l._parent}w.delete(e)}fire(e,t,s){if(t&&t.layer instanceof M){let l=t.originalEvent?.relatedTarget;if(l instanceof Node&&t.layer.getElement()?.contains(l))return this;e=ni(e)}return super.fire(e,t,s)}listens(e,...t){return super.listens(e,...t)||super.listens(ni(e),...t)}_defaultIconCreateFunction(e){let t=e.getChildCount(),s=" marker-cluster-";return t<10?s+="small":t<100?s+="medium":s+="large",new C.DivIcon({html:`<div><span>${t}</span></div>`,className:`marker-cluster${s}`,iconSize:new C.Point(40,40)})}_bindEvents(){let e=this._map,t=this.options.spiderfyOnMaxZoom,s=this.options.showCoverageOnHover,l=this.options.zoomToBoundsOnClick,m=this.options.spiderfyOnEveryZoom;(t||l||m)&&this.on(ii,this._zoomOrSpiderfy,this),s&&(this.on("clustermouseover",this._showCoverage,this),this.on("clustermouseout",this._hideCoverage,this),e.on("zoomend",this._hideCoverage,this))}_zoomOrSpiderfy(e){let t=e.layer,s=e.originalEvent;if(!(e.type==="clusterkeypress"&&s&&s.key!=="Enter"||s?.defaultPrevented)){if(this._spiderfied===t){t.unspiderfy();return}this.options.zoomToBoundsOnClick&&!(this.options.spiderfyOnMaxZoom&&this._neverSplits(t))&&t.zoomToBounds(),this._spiderfiesOnClick(t)&&t.spiderfy()}}_neverSplits(e){let t=e;for(;t._childClusters.length===1;)t=t._childClusters[0];return t._zoom===this._maxZoom&&t._childCount===e._childCount}_spiderfiesOnClick(e){return this.options.spiderfyOnEveryZoom||this.options.spiderfyOnMaxZoom&&this._neverSplits(e)}_showCoverage(e){let t=this._map,s=e.layer;if(!this._inZoomAnimation&&(this._shownPolygon&&t.removeLayer(this._shownPolygon),s!==this._spiderfied)){let l=this.options.polygonOptions;this._shownPolygon=new C.Polygon(s.getConvexHull(),typeof l=="function"?l(s):l),t.addLayer(this._shownPolygon)}}_hideCoverage(){this._shownPolygon&&(this._map.removeLayer(this._shownPolygon),this._shownPolygon=null)}_unbindEvents(){this.off(ii,this._zoomOrSpiderfy,this),this.off("clustermouseover",this._showCoverage,this),this.off("clustermouseout",this._hideCoverage,this),this._map.off("zoomend",this._hideCoverage,this)}_stopAnimations(){ft([this._map.getContainer()],!0)}_zoomEnd(){this._map&&(this._unspiderfyZoomOff(),this._noanimationUnspiderfy(),this._mergeSplitClusters(),this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds())}_moveEnd(){this._updateShownLayers(this._zoom)}_updateShownLayers(e){if(this._inZoomAnimation)return;let t=this._getExpandedVisibleBounds();this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,t,!0),this._topClusterLevel._recursivelyAddChildrenToMap(null,e,t),this._currentShownBounds=t}_keepForPopup(e){let t=e.isPopupOpen()?e.getPopup():this.isPopupOpen()?this.getPopup():null;return t&&t._source===e?(this._keptForPopup.add(e),!0):!1}_popupClose(e){let t=e.sourceTarget;this._keptForPopup.has(t)&&this._removeKeptForPopup(t)}_removeKeptForPopup(e){this._keptForPopup.delete(e),this._featureGroup.hasLayer(e)&&!this._currentShownBounds.contains(e.getLatLng())&&this._featureGroup.removeLayer(e)}_zoomRange(){let e=this._map,{disableClusteringAtZoom:t}=this.options;return[Math.floor(e.getMinZoom()),t!==null?t-1:Math.ceil(e.getMaxZoom())]}_zoomRangeChanged(){let[e,t]=this._zoomRange();return e!==this._minZoom||t!==this._maxZoom}_zoomLevelsChange(){let[e,t]=this._zoomRange();if(isFinite(e)&&isFinite(t)&&this._zoomRangeChanged()){let s=this._map;this._processQueue(),this.onRemove(s),this.onAdd(s)}}_generateInitialClusters(){let e=this._map.options.crs,[t,s]=this._zoomRange(),l=this.options.maxClusterRadius,m=typeof l=="function"?l:()=>l;if(!isFinite(t))throw new Error("Map has no minZoom specified");this._minZoom=t,this._maxZoom=s,this._crs=e,this._gridClusters={},this._gridUnclustered={},this._points=new Map;for(let d=s;d>=t;d--){let u=m(d)*e.scale(s)/e.scale(d);this._gridClusters[d]=new we(u),this._gridUnclustered[d]=new we(u)}this._topClusterLevel=new this._markerCluster(this,t-1)}_addLayer(e,t){let s=this._gridClusters,l=this._gridUnclustered,m=this._points,d=this._minZoom,u=this._crs.latLngToPoint(e.getLatLng(),this._maxZoom);this.options.singleMarkerMode&&this._overrideMarkerIcon(e),e.on("move",this._childMarkerMoved,this),m.set(e,u);for(let f=this._maxZoom;f>=d;f--){let v=s[f].getNearObject(u);if(v)return v._addChild(e),w.set(e,v),v;let h=l[f].getNearObject(u);if(h){let g=w.get(h);this._removeLayer(h,!1,t,g);let x=new this._markerCluster(this,f,h,e),I=m.get(h);x._gridPoint=I,s[f].addObject(x,I),w.set(h,x),w.set(e,x);let O=x;for(let U=f-1;U>g._zoom;U--)O=new this._markerCluster(this,U,O),O._gridPoint=I,s[U].addObject(O,I);return g._addChild(O),this._removeFromGridUnclustered(h,f),x}l[f].addObject(e,u)}return this._topClusterLevel._addChild(e),w.set(e,this._topClusterLevel),this._topClusterLevel}_refreshClustersIcons(){this._featureGroup.eachLayer(e=>{e instanceof M&&e._iconNeedsUpdate&&e._updateIcon()})}_enqueue(e){this._queue.push(e),this._queueTimeout||(this._queueTimeout=setTimeout(()=>this._processQueue(),this.options.animationDuration))}_processQueue(){for(let e of this._queue)e();this._queue.length=0,this._queueTimeout!==null&&clearTimeout(this._queueTimeout),this._queueTimeout=null}_mergeSplitClusters(){let e=Math.round(this._map.getZoom());this._processQueue();for(let t of[...this._keptForPopup])(this._zoom>=e||t instanceof M)&&this._removeKeptForPopup(t);this._zoom<e&&this._currentShownBounds.intersects(this._getExpandedVisibleBounds())?(this._animationStart(),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,this._getExpandedVisibleBounds()),this._animationZoomIn(this._zoom,e)):this._zoom>e?(this._animationStart(),this._animationZoomOut(this._zoom,e)):this._updateShownLayers(e)}_getExpandedVisibleBounds(){if(this.options.removeOutsideVisibleBounds){if(matchMedia("(pointer: coarse)").matches)return this._checkBoundsMaxLat(this._map.getBounds())}else return Gn;return this._checkBoundsMaxLat(this._map.getBounds().pad(1))}_checkBoundsMaxLat(e){let t=this._maxLat;if(t===void 0)return e;let s=e.getNorth()>=t?1/0:e.getNorth(),l=e.getSouth()<=-t?-1/0:e.getSouth();return new C.LatLngBounds([l,e.getWest()],[s,e.getEast()])}_animationAddLayerNonAnimated(e,t){if(!(t instanceof M))this._featureGroup.addLayer(e);else if(t._childCount===2){t._addToMap();let s=t._getChildren();this._featureGroup.removeLayer(s[0]),this._featureGroup.removeLayer(s[1])}else t._updateIcon()}_overrideMarkerIcon(e){let t=e,s={getChildCount(){return 1},getAllChildMarkers(){return[e]}};return t.options.icon=this.options.iconCreateFunction(s),t.options.icon}refreshClusters(e){let t;e?e instanceof o?t=e._topClusterLevel.getAllChildMarkers():e instanceof C.LayerGroup?t=e.getLayers():e instanceof M?t=e.getAllChildMarkers():e instanceof C.Layer?t=[e]:t=e:t=this._topClusterLevel.getAllChildMarkers();let s=t;return this._flagParentsIconsNeedUpdate(s),this._refreshClustersIcons(),this.options.singleMarkerMode&&this._refreshSingleMarkerModeMarkers(s),this}_flagParentsIconsNeedUpdate(e){let t,s;for(t in e)for(s=w.get(e[t]);s;)s._iconNeedsUpdate=!0,s=s._parent}_refreshSingleMarkerModeMarkers(e){let t,s;for(t in e)s=e[t],this.hasLayer(s)&&s.setIcon(this._overrideMarkerIcon(s))}unspiderfy(){this._unspiderfy()}_spiderfierOnAdd(){this._map.on("click",this.unspiderfy,this),C.DomEvent.on(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.options.zoomAnimation&&this._map.on("zoomstart",this._unspiderfyZoomStart,this)}_spiderfierOnRemove(){this._map.off("click",this.unspiderfy,this),C.DomEvent.off(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.off("zoomstart",this._unspiderfyZoomStart,this),this._unspiderfyZoomOff(),this._noanimationUnspiderfy()}_onKeyDown(e){e.key==="Escape"&&!e.defaultPrevented&&this._spiderfied&&!this._map._controlContainer?.contains(e.target)&&(this.unspiderfy(),e.preventDefault())}_unspiderfyZoomStart(){this._map&&(this._map.on("zoomanim",this._unspiderfyZoomAnim,this),this._map.on("zoom",this._unspiderfyZoom,this))}_unspiderfyZoomOff(){this._map.off("zoomanim",this._unspiderfyZoomAnim,this),this._map.off("zoom",this._unspiderfyZoom,this)}_unspiderfyZoomAnim(){this._unspiderfyZoomOff(),queueMicrotask(()=>this._unspiderfy(!0))}_unspiderfyZoom(){this._unspiderfyZoomOff(),this._spiderfied&&this._spiderfied._fadeUnspiderfy()}_unspiderfy(e){this._spiderfied&&this._spiderfied._unspiderfy(e)}_noanimationUnspiderfy(){this._spiderfied&&this._spiderfied._noanimationUnspiderfy()}_unspiderfyIfIn(e){let t=this._spiderfied;if(t){for(let s=e;s&&s._zoom>=t._zoom;s=s._parent)if(s===t){this._unspiderfy();return}}}_unspiderfyLayer(e){let t=this._spiders.get(e);t&&(this._unspiderfy(),this._spiders.delete(e),this._featureGroup.removeLayer(e),e.clusterShow&&e.clusterShow(),t.latlng&&e.setLatLng(t.latlng),e.setZIndexOffset&&e.setZIndexOffset(0),this._map.removeLayer(t.leg))}_animationZoomOutSingle(e,t,s){let l=this._getExpandedVisibleBounds(),m=this._minZoom;e._recursivelyAnimateChildrenInAndAddSelfToMap(l,this._currentShownBounds,m,t+1,s),this._enqueue(()=>{if(e._childCount===1){let d=e._markers[0];Te(d),d.clusterShow&&d.clusterShow()}else e._recursively(l,s,m,d=>{d._recursivelyRemoveChildrenFromMap(l,m,t+1)});this._animationEnd()})}_animationStart(){this._map.getPane("mapPane").classList.add("leaflet-cluster-anim"),this._inZoomAnimation++}_animationZoomIn(e,t){let s=this._getExpandedVisibleBounds(),l=this._featureGroup,m=this._minZoom,d;this._topClusterLevel._recursively(s,e,m,u=>{let f=u._markers,v=s.contains(u.getLatLng())?u.getLatLng():null,h;if(u._isSingleParent()&&e+1===t)l.removeLayer(u),u._recursivelyAddChildrenToMap(null,t,s);else{let g=u.options.opacity;u.clusterHide(),N(u,null,null,g,this.options.animationDuration),u._recursivelyAddChildrenToMap(v,t,s)}for(d=f.length-1;d>=0;d--)h=f[d],s.contains(h.getLatLng())||l.removeLayer(h)}),this._enqueue(()=>{this._topClusterLevel._recursively(s,e,m,u=>{l.removeLayer(u),u.clusterShow()}),this._animationEnd()})}_animationZoomOut(e,t){this._animationZoomOutSingle(this._topClusterLevel,e-1,t),this._topClusterLevel._recursivelyAddChildrenToMap(null,t,this._getExpandedVisibleBounds()),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,e,this._getExpandedVisibleBounds())}_animationAddLayer(e,t){let s=this._featureGroup;if(s.addLayer(e),t instanceof M)if(t._childCount>2){if(t._updateIcon(),this._animationStart(),ue(e)){let l=Ie(e),m=this._map.latLngToLayerPoint(t.getLatLng()).round(),d=this._map.latLngToLayerPoint(e.getLatLng()).round();e.clusterHide(),N(e,null,m.subtract(d),l,this.options.animationDuration)}this._enqueue(()=>{s.removeLayer(e),e.clusterShow?.(),this._animationEnd()})}else this._animationStart(),this._animationZoomOutSingle(t,this._map.getMaxZoom(),this._zoom)}_animationEnd(){this._map&&this._map.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._inZoomAnimation--,this.fire("animationend")}}return o})();if(Me){let o=Oe.prototype;o.options=Object.create(C.FeatureGroup.prototype.options),o.initialize=function(e){this._initGroup(e)};for(let e of["extend","include","mergeOptions","addInitHook"])Oe[e]=C.FeatureGroup[e];let n=o.callInitHooks;o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.call(this);for(let e of o._initHooks)e.call(this)}}}Oe.mergeOptions({maxClusterRadius:80,iconCreateFunction:null,clusterLabel:o=>`${o.getChildCount()} markers`,clusterPane:(C.Marker.defaultOptions??C.Marker.prototype.options).pane,spiderfyOnEveryZoom:!1,spiderfyOnMaxZoom:!0,showCoverageOnHover:!0,zoomToBoundsOnClick:!0,singleMarkerMode:!1,disableClusteringAtZoom:null,removeOutsideVisibleBounds:!0,animate:!0,animationDuration:300,animateAddingMarkers:!1,spiderfyShapePositions:null,spiderfyDistanceMultiplier:1,spiderLegPolylineOptions:{weight:1.5,color:"#222",opacity:.5},spiderfiedClusterOpacity:.3,chunkedLoading:!1,chunkInterval:200,chunkDelay:50,chunkProgress:null,polygonOptions:{}});var Zn=["mapContainer"],ri=o=>({"is-invalid":o});function Rn(o,n){o&1&&F(0,"app-progress")}function Un(o,n){if(o&1&&(r(0,"option",22),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function Vn(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Hn(o,n){if(o&1&&(r(0,"div",23),i(1,`
                      `),_(2,Vn,2,0,"div",1),i(3,`
                    `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("category_id"))==null||e.errors==null?null:e.errors.required)}}function Wn(o,n){if(o&1&&(r(0,"option",22),i(1),a()),o&2){let e=n.$implicit;c("value",k(e.id)),p(),S(e.name)}}function $n(o,n){o&1&&(r(0,"div"),i(1,"This field is required."),a())}function Qn(o,n){if(o&1&&(r(0,"div",23),i(1,`
                      `),_(2,$n,2,0,"div",1),i(3,`
                    `),a()),o&2){let e,t=y();p(2),c("ngIf",(e=t.itemForm.get("plot_risk_level_id").errors)==null?null:e.required)}}var ot=class o{constructor(n,e,t,s){this.mCoffeePlotService=n;this.mToastrService=e;this.mAppContextService=t;this.fb=s;this.mTotalPlots=0;this.mProgress=V(!1);this.mPlots=[];this.itemForm=this.fb.group({category_id:["",L.nullValidator],plot_risk_level_id:["",L.nullValidator]})}ngOnInit(){this.mCategories=[{id:1,name:"\u2265 4 ha"},{id:2,name:"< 4 ha"}],this.loadUnpaginatedItems()}loadUnpaginatedItems(){this.mProgress.set(!0),this.mCoffeePlotService.unpaginatedItems().subscribe({next:n=>{n&&(this.mPlotRiskLevels=n.data.plot_risk_levels,this.mProgress.set(!1))},error:n=>{this.mToastrService.warning(n.error.message),this.mProgress.set(!1)}})}ngAfterViewInit(){this.map=A.map(this.mapContainer.nativeElement,{preferCanvas:!0,zoomControl:!0}),A.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors",maxZoom:20}).addTo(this.map),this.polygonLayer=A.featureGroup().addTo(this.map),this.markerCluster=new Oe({chunkedLoading:!0,maxClusterRadius:60}),this.map.addLayer(this.markerCluster);let n={category_id:"size >=4",plot_risk_level_id:null};this.loadPlots(n)}ngOnDestroy(){this.map?.remove()}onFilter(n,e){let t={category_id:n,plot_risk_level_id:e};this.loadPlots(t)}loadPlots(n){this.mProgress.set(!0),this.mCoffeePlotService.filterItems(n).subscribe({next:e=>{this.mPlots=e.data?.coffee_plots??[],this.mTotalPlots=this.mPlots.length,this.renderCoffeePlots(this.mPlots),this.mProgress.set(!1)},error:e=>{this.mProgress.set(!1),e.error?.message&&this.mToastrService.warning(e.error.message)}})}renderCoffeePlots(n){this.polygonLayer.clearLayers(),this.markerCluster.clearLayers();let e=A.latLngBounds([]);n.forEach(t=>{if(!t.geo_json_geometry)return;let s;try{s=typeof t.geo_json_geometry=="string"?JSON.parse(t.geo_json_geometry):t.geo_json_geometry}catch(u){console.warn("Invalid geometry:",t.id);return}if(!s?.type||!s?.coordinates)return;let l={id:t.id,farmer:t.farmer,area_ha:t.size??0,risk_level_id:t.risk_level_id??0,risk_level:t.risk_level??"Unknown",tree_count:t.tree_count};if(s.type==="Point"){let[u,f]=s.coordinates;if(!Number.isFinite(f)||!Number.isFinite(u))return;let v=A.marker([f,u],{icon:this.createPlotIcon(t)});v.bindPopup(this.createPlotPopup(l)),this.markerCluster.addLayer(v),e.extend([f,u]);return}let d=A.geoJSON({type:"Feature",properties:l,geometry:s},{style:u=>{let f=Number(u.properties.risk_level_id);return{color:f>=4?"#224326":"#E2251D",weight:2,fillColor:f>=4?"#62a66b":"#F5B6B3",fillOpacity:.5}},onEachFeature:(u,f)=>{f.bindPopup(this.createPlotPopup(u.properties)),f.on({mouseover:v=>{v.target.setStyle({weight:3,fillOpacity:.75})},mouseout:v=>{v.target.setStyle({weight:2,fillOpacity:.5})}})}});this.polygonLayer.addLayer(d),e.extend(d.getBounds())}),e.isValid()&&this.map.fitBounds(e,{padding:[30,30],maxZoom:14})}createPlotIcon(n){let t={"Very Low":"#224326",Low:"#62a66b",Moderate:"#F9A825",High:"#E2251D","Very High":"#8B0000",Unknown:"#64748b"}[n.risk_level?.name??"Unknown"]??"#64748b";return A.divIcon({className:"coffee-plot-marker",html:`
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
    `}static{this.\u0275fac=function(e){return new(e||o)(P(G),P(Y),P(D),P(Se))}}static{this.\u0275cmp=H({type:o,selectors:[["app-locations"]],viewQuery:function(e,t){if(e&1&&St(Zn,5),e&2){let s;bt(s=Et())&&(t.mapContainer=s.first)}},standalone:!1,decls:84,vars:15,consts:[["mapContainer",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],[1,"text-muted"],[1,"card-tools"],[3,"formGroup"],[1,"mb-3"],[1,"input-group","input-group-sm1"],[1,"input-group-text"],["formControlName","category_id","type","text",1,"form-control",3,"change","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["formControlName","plot_risk_level_id","type","text",1,"form-control",3,"change","ngClass"],[1,"row"],[1,"col-12"],["id","map"],[1,"mt-3","text-end"],["routerLink","/coffee-plots","type","button",1,"btn","btn-light"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(e,t){if(e&1){let s=Le();_(0,Rn,1,0,"app-progress",1),r(1,"c-row"),i(2,`
  `),r(3,"c-col",2),i(4,`
    `),r(5,"c-card",3),i(6,`
      `),r(7,"c-card-header"),i(8,`
          `),r(9,"div",4),i(10,`
            `),r(11,"div",5),i(12,`
              `),r(13,"h6"),i(14,"Plots: "),r(15,"span",6),i(16),ne(17,"number"),a()(),i(18,`
            `),a(),i(19,`
            `),r(20,"div",7),i(21,`
              `),r(22,"form",8),i(23,`
                `),r(24,"div",9),i(25,`
                  `),i(26,`
                  `),r(27,"div",10),i(28,`
                    `),r(29,"span",11),i(30,"Category"),a(),i(31,`
                    `),r(32,"select",12),T("change",function(){let m;return fe(s),he(t.onFilter((m=t.itemForm.get("category_id"))==null?null:m.value,(m=t.itemForm.get("plot_risk_level_id"))==null?null:m.value))}),i(33,`
                      `),r(34,"option",13),i(35,"--- category ---"),a(),i(36,`
                      `),_(37,Un,2,3,"option",14),i(38,`
                    `),a(),i(39,`
                    `),_(40,Hn,4,1,"div",15),i(41,`
                    `),r(42,"span",11),i(43,"Risk Level"),a(),i(44,`
                    `),r(45,"select",16),T("change",function(){let m;return fe(s),he(t.onFilter((m=t.itemForm.get("category_id"))==null?null:m.value,(m=t.itemForm.get("plot_risk_level_id"))==null?null:m.value))}),i(46,`
                      `),r(47,"option",13),i(48,"--- risk level ---"),a(),i(49,`
                      `),_(50,Wn,2,3,"option",14),i(51,`
                    `),a(),i(52,`
                    `),_(53,Qn,4,1,"div",15),i(54,`
                  `),a(),i(55,`
                `),a(),i(56,`
              `),a(),i(57,`
            `),a(),i(58,`
          `),a(),i(59,`
        `),a(),i(60,`
      `),r(61,"c-card-body"),i(62,`

        `),r(63,"div"),i(64,`
          `),r(65,"div",17),i(66,`
            `),r(67,"div",18),i(68,`
              `),F(69,"div",19,0),i(71,`
            `),a(),i(72,`
          `),a(),i(73,`
          `),r(74,"div",20),i(75,`
            `),r(76,"button",21),i(77,"Cancel"),a(),i(78,`
          `),a(),i(79,`
        `),a(),i(80,`

      `),a(),i(81,`
    `),a(),i(82,`
  `),a(),i(83,`
`),a()}if(e&2){let s,l,m;c("ngIf",t.mProgress()),p(16),S(oe(17,9,t.mTotalPlots)),p(6),c("formGroup",t.itemForm),p(10),c("ngClass",E(11,ri,((s=t.itemForm.get("category_id"))==null?null:s.invalid)&&(((s=t.itemForm.get("category_id"))==null?null:s.dirty)||((s=t.itemForm.get("category_id"))==null?null:s.touched)))),p(5),c("ngForOf",t.mCategories),p(3),c("ngIf",((l=t.itemForm.get("category_id"))==null?null:l.invalid)&&(((l=t.itemForm.get("category_id"))==null?null:l.dirty)||((l=t.itemForm.get("category_id"))==null?null:l.touched))),p(5),c("ngClass",E(13,ri,((m=t.itemForm.get("plot_risk_level_id"))==null?null:m.invalid)&&(((m=t.itemForm.get("plot_risk_level_id"))==null?null:m.dirty)||((m=t.itemForm.get("plot_risk_level_id"))==null?null:m.touched)))),p(5),c("ngForOf",t.mPlotRiskLevels),p(3),c("ngIf",t.itemForm.get("plot_risk_level_id").invalid&&(t.itemForm.get("plot_risk_level_id").dirty||t.itemForm.get("plot_risk_level_id").touched))}},dependencies:[re,se,W,$,ee,Q,K,je,X,J,me,Ce,xe,ye,ae,le,pe,de,Be],styles:["#map[_ngcontent-%COMP%]{width:100%;height:600px}"]})}};var Kn=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:Ye,data:{title:"Coffee Plots"}},{path:"create",component:Ve,data:{title:"Coffee Plots / Create"}},{path:"edit/:id",component:Je,data:{title:"Coffee Plots / Edit"}},{path:"show/:id",component:et,data:{title:"Coffee Plots / Show"}},{path:"locations",component:ot,data:{title:"Coffee Plots / Locations"}}],rt=class o{static{this.\u0275fac=function(e){return new(e||o)}}static{this.\u0275mod=Ne({type:o})}static{this.\u0275inj=Ae({imports:[qe,pt.forChild(Kn),pt]})}};var si=class o{static{this.\u0275fac=function(e){return new(e||o)}}static{this.\u0275mod=Ne({type:o})}static{this.\u0275inj=Ae({imports:[qe,rt,Ut,Ot,At,qt,Dt,Gt,Rt,Wt,kt,Ze]})}};export{si as CoffeePlotModule};
