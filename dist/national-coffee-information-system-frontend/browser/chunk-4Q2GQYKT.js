import{a as ft}from"./chunk-D5MIKHAE.js";import{b as L,c as v,d as U,e as $,f as ot,g as lt,h as H,j as G,k as z,l as J,m as X,n as Z,o as ee,p as mt}from"./chunk-BM53EE3Q.js";import{a as q}from"./chunk-JOK5E7DV.js";import{a as N,b as at,c as k,e as R}from"./chunk-YB65XEJN.js";import{$ as Je,Ca as tt,Da as it,Ea as nt,G as qe,Ja as rt,M as We,Q as Qe,R as Ke,X as O,Y as V,_ as Ye,c as A,d as B,e as D,g as he,h as He,ia as Xe,j as ye,ka as M,la as j,n as Ge,na as Ze,o as ze,ta as et,v as K,x as Y,y as P}from"./chunk-CXDIAI54.js";import{Ac as xe,Cb as s,Cc as ne,Db as n,Dc as re,Eb as r,Fb as x,Gc as $e,Na as Me,Oa as T,Ob as E,S as Ve,Sa as m,Sb as f,T as _e,Ub as p,W as Re,aa as S,ab as _,ba as b,cc as je,fb as w,gb as ue,hc as e,ic as h,jc as Be,lb as d,lc as fe,ma as C,mc as ge,nc as ve,rc as y,sc as ie,tc as Le,vc as g,wc as u,xc as Ue}from"./chunk-OA5LGREU.js";import{a as Ae,b as Oe,e as ut}from"./chunk-2WH2EVR6.js";var I=class a{constructor(o,t){this.mAppContextService=o;this.http=t}allItems(){let o=`${N.base_url}/dealer-registrations`;return this.http.get(o,this.mAppContextService.getHttpOptions())}createItem(o){let t=`${N.base_url}/dealer-registrations`;return this.http.post(t,o)}getOneItem(o){let t=`${N.base_url}/dealer-registrations/${o}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}updateItem(o,t){let i=`${N.base_url}/dealer-registrations/${o}`;return this.http.post(i,t)}deleteItem(o){let t=`${N.base_url}/dealer-registrations/${o.id}`;return this.http.delete(t,this.mAppContextService.getHttpOptions())}paginateItems(o){return this.http.get(o,this.mAppContextService.getHttpOptions())}searchItems(o){let t=`${N.base_url}/search-dealer-registrations`;return this.http.post(t,o,this.mAppContextService.getHttpOptions())}unpaginatedItems(){let o=`${N.base_url}/unpaginated-items-dealer-registrations`;return this.http.get(o,this.mAppContextService.getHttpOptions())}importRegisteredDealersItem(o){let t=`${N.base_url}/import-registered-dealers-dealer-registrations`;return this.http.post(t,o)}filterLicenseTypes(o){let t=`${N.base_url}/filter-license-types/${o}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}nextPreviousStatusItem(o){let t=`${N.base_url}/next-previous-status-process-dealer-registrations/${o}`;return this.http.get(t,this.mAppContextService.getHttpOptions())}reviewApplicationItem(o){let t=`${N.base_url}/review-process-dealer-registrations/${o.id}`;return this.http.post(t,o,this.mAppContextService.getHttpOptions())}onDownloadCertificate(o){let t=new Ge;t=t.set("Accept","application/pdf");let i=`${N.base_url}/certificate-pdf/${o.id}`;return this.http.get(i,{headers:t,responseType:"blob"})}static{this.\u0275fac=function(t){return new(t||a)(Re(k),Re(ze))}}static{this.\u0275prov=Ve({token:a,factory:a.\u0275fac,providedIn:"root"})}};var F=a=>({"is-invalid":a}),gt=()=>[2],st=()=>[13,16,17,18],vt=()=>[13,16,17],W=()=>[16],xt=()=>[16,17],Ne=()=>[18],ht=()=>[16,17,18];function yt(a,o){a&1&&x(0,"app-progress")}function Ct(a,o){if(a&1&&(n(0,"option",22),e(1),r()),a&2){let t=o.$implicit;s("value",y(t.id)),m(),h(t.name)}}function St(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function bt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                  `),d(2,St,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("user_id"))==null||t.errors==null?null:t.errors.required)}}function Et(a,o){if(a&1){let t=E();n(0,"div",24),e(1,`
                    `),n(2,"input",25),f("change",function(l){let c=S(t).$implicit,ce=p();return b(ce.onCategoryChange(+c.id,l))}),r(),e(3,`
                    `),n(4,"label",26),e(5),r(),e(6,`
                  `),r()}if(a&2){let t=o.$implicit,i=p();m(2),s("id","category_"+t.id)("checked",i.mSelectedCategories.includes(+t.id)),m(2),s("for","category_"+t.id),m(),h(t.name)}}function Ft(a,o){if(a&1&&(n(0,"option",22),e(1),r()),a&2){let t=o.$implicit;s("value",y(t.id)),m(),h(t.name)}}function It(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Tt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,It,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("cooperative_society_id"))==null||t.errors==null?null:t.errors.required)}}function wt(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",28),e(5,"Cooperative Society:"),r(),e(6,`
                  `),n(7,"select",29),e(8,`
                    `),n(9,"option",9),e(10,"--- Select cooperative society ---"),r(),e(11,`
                    `),d(12,Ft,2,3,"option",10),e(13,`
                  `),r(),e(14,`
                  `),d(15,Tt,4,1,"div",11),e(16,`
                `),r(),e(17,`
              `),r()),a&2){let t,i,l=p();m(7),s("ngClass",u(3,F,((t=l.itemForm.get("cooperative_society_id"))==null?null:t.invalid)&&(((t=l.itemForm.get("cooperative_society_id"))==null?null:t.dirty)||((t=l.itemForm.get("cooperative_society_id"))==null?null:t.touched)))),m(5),s("ngForOf",l.mCooperativeSocieties),m(3),s("ngIf",((i=l.itemForm.get("cooperative_society_id"))==null?null:i.invalid)&&(((i=l.itemForm.get("cooperative_society_id"))==null?null:i.dirty)||((i=l.itemForm.get("cooperative_society_id"))==null?null:i.touched)))}}function Dt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Pt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Dt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("certificate_of_incorporation_or_registration"))==null||t.errors==null?null:t.errors.required)}}function kt(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",30),e(5,"Certificate of Incorporation or Registration:"),r(),e(6,`
                  `),n(7,"input",31),f("change",function(l){S(t);let c=p();return b(c.onCertificateOfIncorporationOrRegistrationChange(l))}),r(),e(8,`
                  `),d(9,Pt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:t.invalid)&&(((t=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:t.dirty)||((t=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:i.invalid)&&(((i=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:i.dirty)||((i=l.itemForm.get("certificate_of_incorporation_or_registration"))==null?null:i.touched)))}}function Rt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function qt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Rt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("directors_details_id_passport_and_kra_pins"))==null||t.errors==null?null:t.errors.required)}}function Nt(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",32),e(5,"Names, National ID/Passport and PIN Numbers of Directors, Officials or Proprietors:"),r(),e(6,`
                  `),n(7,"input",33),f("change",function(l){S(t);let c=p();return b(c.onDirectorsDetailsIdPassportAndKraPinsChange(l))}),r(),e(8,`
                  `),d(9,qt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:t.invalid)&&(((t=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:t.dirty)||((t=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:i.invalid)&&(((i=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:i.dirty)||((i=l.itemForm.get("directors_details_id_passport_and_kra_pins"))==null?null:i.touched)))}}function At(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ot(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,At,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("tax_compliance_certificate"))==null||t.errors==null?null:t.errors.required)}}function Vt(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",34),e(5,"KRA Tax Compliance Certificate:"),r(),e(6,`
                  `),n(7,"input",35),f("change",function(l){S(t);let c=p();return b(c.onTaxComplianceCertificateChange(l))}),r(),e(8,`
                  `),d(9,Ot,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("tax_compliance_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("tax_compliance_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("tax_compliance_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("tax_compliance_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("tax_compliance_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("tax_compliance_certificate"))==null?null:i.touched)))}}function Mt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function jt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Mt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("premises_ownership_or_lease_document"))==null||t.errors==null?null:t.errors.required)}}function Bt(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",36),e(5,"Proof of Ownership or Lease of the Training Premises:"),r(),e(6,`
                  `),n(7,"input",37),f("change",function(l){S(t);let c=p();return b(c.onPremisesOwnershipOrLeaseDocumentChange(l))}),r(),e(8,`
                  `),d(9,jt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:t.invalid)&&(((t=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:t.dirty)||((t=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:i.invalid)&&(((i=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:i.dirty)||((i=l.itemForm.get("premises_ownership_or_lease_document"))==null?null:i.touched)))}}function Lt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ut(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Lt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("training_equipment_inventory"))==null||t.errors==null?null:t.errors.required)}}function $t(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",38),e(5,"Cupping, Roasting and Brewing Equipment Appropriate to Courses Offered:"),r(),e(6,`
                  `),n(7,"input",39),f("change",function(l){S(t);let c=p();return b(c.onTrainingEquipmentInventoryChange(l))}),r(),e(8,`
                  `),d(9,Ut,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("training_equipment_inventory"))==null?null:t.invalid)&&(((t=l.itemForm.get("training_equipment_inventory"))==null?null:t.dirty)||((t=l.itemForm.get("training_equipment_inventory"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("training_equipment_inventory"))==null?null:i.invalid)&&(((i=l.itemForm.get("training_equipment_inventory"))==null?null:i.dirty)||((i=l.itemForm.get("training_equipment_inventory"))==null?null:i.touched)))}}function Ht(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Gt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Ht,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("course_outline_and_training_curriculum"))==null||t.errors==null?null:t.errors.required)}}function zt(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",40),e(5,"Course Outline and Training Curriculum (Developed by the Board under Regulation 6B(2)):"),r(),e(6,`
                  `),n(7,"input",41),f("change",function(l){S(t);let c=p();return b(c.onCourseOutlineAndTrainingCurriculumChange(l))}),r(),e(8,`
                  `),d(9,Gt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:t.invalid)&&(((t=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:t.dirty)||((t=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:i.invalid)&&(((i=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:i.dirty)||((i=l.itemForm.get("course_outline_and_training_curriculum"))==null?null:i.touched)))}}function Wt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Qt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Wt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("company_profile"))==null||t.errors==null?null:t.errors.required)}}function Kt(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",42),e(5,"Names, Qualifications and Certificates of Trainers (Including at least One Liquorer Licensed by the Board for Cupping Courses):"),r(),e(6,`
                  `),x(7,"input",43),e(8,`
                  `),d(9,Qt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()),a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("company_profile"))==null?null:t.invalid)&&(((t=l.itemForm.get("company_profile"))==null?null:t.dirty)||((t=l.itemForm.get("company_profile"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("company_profile"))==null?null:i.invalid)&&(((i=l.itemForm.get("company_profile"))==null?null:i.dirty)||((i=l.itemForm.get("company_profile"))==null?null:i.touched)))}}function Yt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Jt(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Yt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("public_health_certificate"))==null||t.errors==null?null:t.errors.required)}}function Xt(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",44),e(5,"Names, Qualifications and Certificates of Trainers (Including at least One Liquorer Licensed by the Board for Cupping Courses):"),r(),e(6,`
                  `),x(7,"input",45),e(8,`
                  `),d(9,Jt,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()),a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("public_health_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("public_health_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("public_health_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("public_health_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("public_health_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("public_health_certificate"))==null?null:i.touched)))}}function Zt(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function ei(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Zt,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("public_health_certificate"))==null||t.errors==null?null:t.errors.required)}}function ti(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",44),e(5,"Registration or Accreditation by the Relevant Education or Training Accreditation Body (Where Applicable):"),r(),e(6,`
                  `),x(7,"input",45),e(8,`
                  `),d(9,ei,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()),a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("public_health_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("public_health_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("public_health_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("public_health_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("public_health_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("public_health_certificate"))==null?null:i.touched)))}}function ii(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function ni(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,ii,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("public_health_certificate"))==null||t.errors==null?null:t.errors.required)}}function ri(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",44),e(5,"Public Health Certificate (For the Premises):"),r(),e(6,`
                  `),x(7,"input",45),e(8,`
                  `),d(9,ni,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()),a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("public_health_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("public_health_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("public_health_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("public_health_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("public_health_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("public_health_certificate"))==null?null:i.touched)))}}function ai(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function oi(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,ai,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("company_profile"))==null||t.errors==null?null:t.errors.required)}}function li(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",42),e(5,"Company Profile (Showing Experience in Organising Exhibitions, Festivals, Competitions or Trade Fairs):"),r(),e(6,`
                  `),n(7,"input",46),f("change",function(l){S(t);let c=p();return b(c.onCompanyProfileChange(l))}),r(),e(8,`
                  `),d(9,oi,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("company_profile"))==null?null:t.invalid)&&(((t=l.itemForm.get("company_profile"))==null?null:t.dirty)||((t=l.itemForm.get("company_profile"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("company_profile"))==null?null:i.invalid)&&(((i=l.itemForm.get("company_profile"))==null?null:i.dirty)||((i=l.itemForm.get("company_profile"))==null?null:i.touched)))}}function mi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function si(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,mi,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("project_document"))==null||t.errors==null?null:t.errors.required)}}function di(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",47),e(5,"Project Document (Stating  Objectives, Counties and Areas of Operation, Target Beneficiaries, Budget, Sources of Funding/Furation):"),r(),e(6,`
                  `),n(7,"input",48),f("change",function(l){S(t);let c=p();return b(c.onProjectDocumentChange(l))}),r(),e(8,`
                  `),d(9,si,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("project_document"))==null?null:t.invalid)&&(((t=l.itemForm.get("project_document"))==null?null:t.dirty)||((t=l.itemForm.get("project_document"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("project_document"))==null?null:i.invalid)&&(((i=l.itemForm.get("project_document"))==null?null:i.dirty)||((i=l.itemForm.get("project_document"))==null?null:i.touched)))}}function pi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function ci(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,pi,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("county_government_support_letters_and_mou"))==null||t.errors==null?null:t.errors.required)}}function _i(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",49),e(5,"Letters of Support or/and MoUs with Respective County Governments:"),r(),e(6,`
                  `),n(7,"input",50),f("change",function(l){S(t);let c=p();return b(c.onCountyGovernmentSupportLettersAndMouChange(l))}),r(),e(8,`
                  `),d(9,ci,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:t.invalid)&&(((t=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:t.dirty)||((t=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:i.invalid)&&(((i=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:i.dirty)||((i=l.itemForm.get("county_government_support_letters_and_mou"))==null?null:i.touched)))}}function ui(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function fi(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,ui,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null||t.errors==null?null:t.errors.required)}}function gi(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",51),e(5,"Implementation Plan and Monitoring & Evaluation Framework:"),r(),e(6,`
                  `),n(7,"input",52),f("change",function(l){S(t);let c=p();return b(c.onImplementationPlanMonitoringAndEvaluationFrameworkChange(l))}),r(),e(8,`
                  `),d(9,fi,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:t.invalid)&&(((t=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:t.dirty)||((t=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:i.invalid)&&(((i=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:i.dirty)||((i=l.itemForm.get("implementation_plan_monitoring_and_evaluation_framework"))==null?null:i.touched)))}}function vi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function xi(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,vi,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null||t.errors==null?null:t.errors.required)}}function hi(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",53),e(5,"Names, Qualifications and Certificates of the Trainers (Including at least One Liquorer Licensed by the Board for Cupping Courses):"),r(),e(6,`
                  `),n(7,"input",54),f("change",function(l){S(t);let c=p();return b(c.onNamesQualificationsAndCertificatesOfTrainersChange(l))}),r(),e(8,`
                  `),d(9,xi,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:t.invalid)&&(((t=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:t.dirty)||((t=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:i.invalid)&&(((i=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:i.dirty)||((i=l.itemForm.get("names_qualifications_and_certificates_of_trainers"))==null?null:i.touched)))}}function yi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ci(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,yi,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("education_or_training_accreditation_certificate"))==null||t.errors==null?null:t.errors.required)}}function Si(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",55),e(5,"Registration or Accreditation by Relevant Education or Training Accreditation Body:"),r(),e(6,`
                  `),n(7,"input",56),f("change",function(l){S(t);let c=p();return b(c.onEducationOrTrainingAccreditationCertificateChange(l))}),r(),e(8,`
                  `),d(9,Ci,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("education_or_training_accreditation_certificate"))==null?null:i.touched)))}}function bi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ei(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,bi,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("public_health_certificate"))==null||t.errors==null?null:t.errors.required)}}function Fi(a,o){if(a&1){let t=E();n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",57),e(5,"Public Health Certificate for the Premises:"),r(),e(6,`
                  `),n(7,"input",58),f("change",function(l){S(t);let c=p();return b(c.onpublicHealthCertificateChange(l))}),r(),e(8,`
                  `),d(9,Ei,4,1,"div",11),e(10,`
                `),r(),e(11,`
              `),r()}if(a&2){let t,i,l=p();m(7),s("ngClass",u(2,F,((t=l.itemForm.get("public_health_certificate"))==null?null:t.invalid)&&(((t=l.itemForm.get("public_health_certificate"))==null?null:t.dirty)||((t=l.itemForm.get("public_health_certificate"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("public_health_certificate"))==null?null:i.invalid)&&(((i=l.itemForm.get("public_health_certificate"))==null?null:i.dirty)||((i=l.itemForm.get("public_health_certificate"))==null?null:i.touched)))}}function Ii(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ti(a,o){if(a&1&&(n(0,"div",23),e(1,`
                    `),d(2,Ii,2,0,"div",0),e(3,`
                  `),r()),a&2){let t,i=p(2);m(2),s("ngIf",(t=i.itemForm.get("self_declaration_form"))==null||t.errors==null?null:t.errors.required)}}function wi(a,o){if(a&1&&(n(0,"div",27),e(1,`
                `),n(2,"div",6),e(3,`
                  `),n(4,"label",59),e(5,"Self-declaration of any Indebtedness, Conflicts and Litigations within the Coffee Industry (In Form M): "),n(6,"a",60),e(7,"Download Here"),r()(),e(8,`
                  `),x(9,"input",61),e(10,`
                  `),d(11,Ti,4,1,"div",11),e(12,`
                `),r(),e(13,`
              `),r()),a&2){let t,i,l=p();m(9),s("ngClass",u(2,F,((t=l.itemForm.get("self_declaration_form"))==null?null:t.invalid)&&(((t=l.itemForm.get("self_declaration_form"))==null?null:t.dirty)||((t=l.itemForm.get("self_declaration_form"))==null?null:t.touched)))),m(2),s("ngIf",((i=l.itemForm.get("self_declaration_form"))==null?null:i.invalid)&&(((i=l.itemForm.get("self_declaration_form"))==null?null:i.dirty)||((i=l.itemForm.get("self_declaration_form"))==null?null:i.touched)))}}var Ce=class a{constructor(o,t,i,l,c){this.mDealerRegistrationService=o;this.mToastrService=t;this.mAppContextService=i;this.router=l;this.fb=c;this.mProgress=C(!1);this.mSelectedCategories=[];this.itemForm=this.fb.group({user_id:["",v.required],category_id:[[]],cooperative_society_id:["",v.nullValidator],certificate_of_incorporation_or_registration:["",v.nullValidator],directors_details_id_passport_and_kra_pins:["",v.nullValidator],tax_compliance_certificate:["",v.nullValidator],premises_ownership_or_lease_document:["",v.nullValidator],training_equipment_inventory:["",v.nullValidator],course_outline_and_training_curriculum:["",v.nullValidator],names_qualifications_and_certificates_of_trainers:["",v.nullValidator],education_or_training_accreditation_certificate:["",v.nullValidator],public_health_certificate:["",v.nullValidator],company_profile:["",v.nullValidator],project_document:["",v.nullValidator],county_government_support_letters_and_mou:["",v.nullValidator],implementation_plan_monitoring_and_evaluation_framework:["",v.nullValidator],self_declaration_form:["",v.nullValidator]})}ngOnInit(){this.loadUnpaginatedItems()}onSubmit(o){let t=new FormData;t.append("user_id",o.user_id),t.append("category_id",this.mSelectedCategories),t.append("certificate_of_incorporation_or_registration",this.certificate_of_incorporation_or_registration_file?t.append("certificate_of_incorporation_or_registration",this.certificate_of_incorporation_or_registration_file,this.certificate_of_incorporation_or_registration_file.name):t.append("certificate_of_incorporation_or_registration","")),t.append("directors_details_id_passport_and_kra_pins",this.directors_details_id_passport_and_kra_pins_file?t.append("directors_details_id_passport_and_kra_pins",this.directors_details_id_passport_and_kra_pins_file,this.directors_details_id_passport_and_kra_pins_file.name):t.append("directors_details_id_passport_and_kra_pins","")),t.append("tax_compliance_certificate",this.tax_compliance_certificate_file?t.append("tax_compliance_certificate",this.tax_compliance_certificate_file,this.tax_compliance_certificate_file.name):t.append("tax_compliance_certificate","")),t.append("premises_ownership_or_lease_document",this.premises_ownership_or_lease_document_file?t.append("premises_ownership_or_lease_document",this.premises_ownership_or_lease_document_file,this.premises_ownership_or_lease_document_file.name):t.append("premises_ownership_or_lease_document","")),t.append("training_equipment_inventory",this.training_equipment_inventory_file?t.append("training_equipment_inventory",this.training_equipment_inventory_file,this.training_equipment_inventory_file.name):t.append("training_equipment_inventory","")),t.append("course_outline_and_training_curriculum",this.course_outline_and_training_curriculum_file?t.append("course_outline_and_training_curriculum",this.course_outline_and_training_curriculum_file,this.course_outline_and_training_curriculum_file.name):t.append("course_outline_and_training_curriculum","")),t.append("names_qualifications_and_certificates_of_trainers",this.names_qualifications_and_certificates_of_trainers_file?t.append("names_qualifications_and_certificates_of_trainers",this.names_qualifications_and_certificates_of_trainers_file,this.names_qualifications_and_certificates_of_trainers_file.name):t.append("names_qualifications_and_certificates_of_trainers","")),t.append("education_or_training_accreditation_certificate",this.education_or_training_accreditation_certificate_file?t.append("education_or_training_accreditation_certificate",this.education_or_training_accreditation_certificate_file,this.education_or_training_accreditation_certificate_file.name):t.append("education_or_training_accreditation_certificate","")),t.append("public_health_certificate",this.public_health_certificate_file?t.append("public_health_certificate",this.public_health_certificate_file,this.public_health_certificate_file.name):t.append("public_health_certificate","")),t.append("company_profile",this.company_profile_file?t.append("company_profile",this.company_profile_file,this.company_profile_file.name):t.append("company_profile","")),t.append("project_document",this.project_document_file?t.append("project_document",this.project_document_file,this.project_document_file.name):t.append("project_document","")),t.append("county_government_support_letters_and_mou",this.county_government_support_letters_and_mou_file?t.append("county_government_support_letters_and_mou",this.county_government_support_letters_and_mou_file,this.county_government_support_letters_and_mou_file.name):t.append("county_government_support_letters_and_mou","")),t.append("implementation_plan_monitoring_and_evaluation_framework",this.implementation_plan_monitoring_and_evaluation_framework_file?t.append("implementation_plan_monitoring_and_evaluation_framework",this.implementation_plan_monitoring_and_evaluation_framework_file,this.implementation_plan_monitoring_and_evaluation_framework_file.name):t.append("implementation_plan_monitoring_and_evaluation_framework","")),t.append("cooperative_society_id",o.cooperative_society_id),t.append("_method","POST"),this.mProgress.set(!0),this.mDealerRegistrationService.createItem(t).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/dealer-registrations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mDealerRegistrationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mDealershipCategories=o.data.dealership_categories,this.mCooperativeSocieties=o.data.cooperative_societies,this.mUsers=o.data.users,console.log(o),this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onCategoryChange(o,t){t.target.checked?this.mSelectedCategories.includes(o)||this.mSelectedCategories.push(o):this.mSelectedCategories=this.mSelectedCategories.filter(l=>l!==o),this.itemForm.patchValue({category_id:this.mSelectedCategories}),console.log(this.mSelectedCategories)}hasID(o){return o.some(t=>this.mSelectedCategories.includes(t))}onCertificateOfIncorporationOrRegistrationChange(o){if(o.target.value){let t=o.target.files[0];this.certificate_of_incorporation_or_registration_file=t}}onDirectorsDetailsIdPassportAndKraPinsChange(o){if(o.target.value){let t=o.target.files[0];this.directors_details_id_passport_and_kra_pins_file=t}}onTaxComplianceCertificateChange(o){if(o.target.value){let t=o.target.files[0];this.tax_compliance_certificate_file=t}}onProjectDocumentChange(o){if(o.target.value){let t=o.target.files[0];this.project_document_file=t}}onCountyGovernmentSupportLettersAndMouChange(o){if(o.target.value){let t=o.target.files[0];this.county_government_support_letters_and_mou_file=t}}onImplementationPlanMonitoringAndEvaluationFrameworkChange(o){if(o.target.value){let t=o.target.files[0];this.implementation_plan_monitoring_and_evaluation_framework_file=t}}onCompanyProfileChange(o){if(o.target.value){let t=o.target.files[0];this.company_profile_file=t}}onPremisesOwnershipOrLeaseDocumentChange(o){if(o.target.value){let t=o.target.files[0];this.premises_ownership_or_lease_document_file=t}}onTrainingEquipmentInventoryChange(o){if(o.target.value){let t=o.target.files[0];this.training_equipment_inventory_file=t}}onCourseOutlineAndTrainingCurriculumChange(o){if(o.target.value){let t=o.target.files[0];this.course_outline_and_training_curriculum_file=t}}onNamesQualificationsAndCertificatesOfTrainersChange(o){if(o.target.value){let t=o.target.files[0];this.names_qualifications_and_certificates_of_trainers_file=t}}onEducationOrTrainingAccreditationCertificateChange(o){if(o.target.value){let t=o.target.files[0];this.education_or_training_accreditation_certificate_file=t}}onpublicHealthCertificateChange(o){if(o.target.value){let t=o.target.files[0];this.public_health_certificate_file=t}}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(k),_(Y),_(ee))}}static{this.\u0275cmp=w({type:a,selectors:[["app-create"]],standalone:!1,decls:113,vars:47,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","user_id",1,"col-form-label","required"],["formControlName","user_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],["class","col-md-6",4,"ngIf"],[1,"mt-3","text-end"],["routerLink","/dealer-registrations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"],[1,"col-md-6"],["for","cooperative_society_id",1,"col-form-label","required1"],["formControlName","cooperative_society_id","type","text",1,"form-control",3,"ngClass"],["for","certificate_of_incorporation_or_registration",1,"col-form-label","required"],["formControlName","certificate_of_incorporation_or_registration","type","file",1,"form-control",3,"change","ngClass"],["for","directors_details_id_passport_and_kra_pins",1,"col-form-label","required"],["formControlName","directors_details_id_passport_and_kra_pins","type","file",1,"form-control",3,"change","ngClass"],["for","tax_compliance_certificate",1,"col-form-label","required"],["formControlName","tax_compliance_certificate","type","file",1,"form-control",3,"change","ngClass"],["for","premises_ownership_or_lease_document",1,"col-form-label","required"],["formControlName","premises_ownership_or_lease_document","type","file",1,"form-control",3,"change","ngClass"],["for","training_equipment_inventory",1,"col-form-label","required"],["formControlName","training_equipment_inventory","type","file",1,"form-control",3,"change","ngClass"],["for","course_outline_and_training_curriculum",1,"col-form-label","required"],["formControlName","course_outline_and_training_curriculum","type","file",1,"form-control",3,"change","ngClass"],["for","company_profile",1,"col-form-label","required"],["formControlName","company_profile","type","file",1,"form-control",3,"ngClass"],["for","public_health_certificate",1,"col-form-label","required"],["formControlName","public_health_certificate","type","file",1,"form-control",3,"ngClass"],["formControlName","company_profile","type","file",1,"form-control",3,"change","ngClass"],["for","project_document",1,"col-form-label","required1"],["formControlName","project_document","type","file",1,"form-control",3,"change","ngClass"],["for","county_government_support_letters_and_mou",1,"col-form-label","required1"],["formControlName","county_government_support_letters_and_mou","type","file",1,"form-control",3,"change","ngClass"],["for","implementation_plan_monitoring_and_evaluation_framework",1,"col-form-label","required"],["formControlName","implementation_plan_monitoring_and_evaluation_framework","type","file",1,"form-control",3,"change","ngClass"],["for","names_qualifications_and_certificates_of_trainers",1,"col-form-label","required"],["formControlName","names_qualifications_and_certificates_of_trainers","type","file",1,"form-control",3,"change","ngClass"],["for","education_or_training_accreditation_certificate",1,"col-form-label","required1"],["formControlName","education_or_training_accreditation_certificate","type","file",1,"form-control",3,"change","ngClass"],["for","public_health_certificate",1,"col-form-label","required1"],["formControlName","public_health_certificate","type","file",1,"form-control",3,"change","ngClass"],["for","self_declaration_form",1,"col-form-label","required"],["routerLink","/forms-and-resources","target","_blank"],["formControlName","self_declaration_form","type","file",1,"form-control",3,"ngClass"]],template:function(t,i){if(t&1&&(d(0,yt,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),f("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"User:"),r(),e(19,`
                `),n(20,"select",8),e(21,`
                  `),n(22,"option",9),e(23,"--- Select user ---"),r(),e(24,`
                  `),d(25,Ct,2,3,"option",10),e(26,`
                `),r(),e(27,`
                `),d(28,bt,4,1,"div",11),e(29,`
              `),r(),e(30,`
            `),r(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,`
                  Dealership/Service Types:
                `),r(),e(38,`
                `),n(39,"div",13),e(40,`
                  `),d(41,Et,7,4,"div",14),e(42,`
                `),r(),e(43,`
              `),r(),e(44,`
            `),r(),e(45,`
          `),r(),e(46,`

          `),n(47,"fieldset",15),e(48,`
            `),n(49,"legend",16)(50,"h6",17),e(51,"Attachments & Other"),r()(),e(52,`
            `),n(53,"div",4),e(54,`
              `),e(55,`
              `),d(56,wt,18,5,"div",18),e(57,`
              `),e(58,`
              `),d(59,kt,12,4,"div",18),e(60,`
              `),d(61,Nt,12,4,"div",18),e(62,`
              `),d(63,Vt,12,4,"div",18),e(64,`
              `),d(65,Bt,12,4,"div",18),e(66,`
              `),d(67,$t,12,4,"div",18),e(68,`
              `),d(69,zt,12,4,"div",18),e(70,`
              `),d(71,Kt,12,4,"div",18),e(72,`
              `),d(73,Xt,12,4,"div",18),e(74,`
              `),d(75,ti,12,4,"div",18),e(76,`
              `),d(77,ri,12,4,"div",18),e(78,`
              `),e(79,`
              `),d(80,li,12,4,"div",18),e(81,`
               `),e(82,`
              `),d(83,di,12,4,"div",18),e(84,`
              `),d(85,_i,12,4,"div",18),e(86,`
              `),d(87,gi,12,4,"div",18),e(88,`
              `),d(89,hi,12,4,"div",18),e(90,`
              `),d(91,Si,12,4,"div",18),e(92,`
              `),d(93,Fi,12,4,"div",18),e(94,`
              `),e(95,`
              `),d(96,wi,14,4,"div",18),e(97,`
            `),r(),e(98,`
          `),r(),e(99,`

          `),n(100,"div",19),e(101,`
            `),n(102,"button",20),e(103,"Cancel"),r(),e(104,`
            `),n(105,"button",21),e(106,"Submit"),r(),e(107,`
          `),r(),e(108,`
        `),r(),e(109,`

      `),r(),e(110,`
    `),r(),e(111,`
  `),r(),e(112,`
`),r()),t&2){let l,c;s("ngIf",i.mProgress()),m(9),s("formGroup",i.itemForm),m(11),s("ngClass",u(26,F,((l=i.itemForm.get("user_id"))==null?null:l.invalid)&&(((l=i.itemForm.get("user_id"))==null?null:l.dirty)||((l=i.itemForm.get("user_id"))==null?null:l.touched)))),m(5),s("ngForOf",i.mUsers),m(3),s("ngIf",((c=i.itemForm.get("user_id"))==null?null:c.invalid)&&(((c=i.itemForm.get("user_id"))==null?null:c.dirty)||((c=i.itemForm.get("user_id"))==null?null:c.touched))),m(13),s("ngForOf",i.mDealershipCategories),m(15),s("ngIf",i.hasID(g(28,gt))),m(3),s("ngIf",i.hasID(g(29,st))),m(2),s("ngIf",i.hasID(g(30,st))),m(2),s("ngIf",i.hasID(g(31,vt))),m(2),s("ngIf",i.hasID(g(32,W))),m(2),s("ngIf",i.hasID(g(33,W))),m(2),s("ngIf",i.hasID(g(34,W))),m(2),s("ngIf",i.hasID(g(35,W))),m(2),s("ngIf",i.hasID(g(36,W))),m(2),s("ngIf",i.hasID(g(37,W))),m(2),s("ngIf",i.hasID(g(38,W))),m(3),s("ngIf",i.hasID(g(39,xt))),m(3),s("ngIf",i.hasID(g(40,Ne))),m(2),s("ngIf",i.hasID(g(41,Ne))),m(2),s("ngIf",i.hasID(g(42,Ne))),m(2),s("ngIf",i.hasID(g(43,W))),m(2),s("ngIf",i.hasID(g(44,W))),m(2),s("ngIf",i.hasID(g(45,W))),m(3),s("ngIf",i.hasID(g(46,ht))),m(9),s("disabled",i.itemForm.invalid)}},dependencies:[A,B,D,P,q,O,V,M,j,H,X,Z,L,J,U,$,z,G],encapsulation:2})}};var be=a=>({"is-invalid":a});function Di(a,o){a&1&&x(0,"app-progress")}function Pi(a,o){if(a&1&&(n(0,"option",24),e(1),r()),a&2){let t=o.$implicit;s("value",y(t.id)),m(),h(t.name)}}function ki(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ri(a,o){if(a&1&&(n(0,"div",25),e(1,`
                  `),d(2,ki,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("user_id"))==null||t.errors==null?null:t.errors.required)}}function qi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Ni(a,o){if(a&1&&(n(0,"div",25),e(1,`
                  `),d(2,qi,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("brief_company_profile").errors)==null?null:t.required)}}function Ai(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Oi(a,o){if(a&1&&(n(0,"div",25),e(1,`
                  `),d(2,Ai,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("directors_of_dealership").errors)==null?null:t.required)}}function Vi(a,o){if(a&1){let t=E();n(0,"div",26),e(1,`
                    `),n(2,"input",27),f("change",function(l){let c=S(t).$implicit,ce=p();return b(ce.onCategoryChange(+c.id,l))}),r(),e(3,`
                    `),n(4,"label",28),e(5),r(),e(6,`
                  `),r()}if(a&2){let t=o.$implicit,i=p();m(2),s("id","category_"+t.id)("checked",i.mSelectedCategories.includes(+t.id)),m(2),s("for","category_"+t.id),m(),h(t.name)}}function Mi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function ji(a,o){if(a&1&&(n(0,"div",25),e(1,`
                  `),d(2,Mi,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("engaged_persons_professional_skills").errors)==null?null:t.required)}}var Ee=class a{constructor(o,t,i,l,c,ce){this.mDealerRegistrationService=o;this.mToastrService=t;this.mAppContextService=i;this.router=l;this.fb=c;this.route=ce;this.mProgress=C(!1);this.mSelectedCategories=[];this.itemForm=this.fb.group({user_id:["",v.required],brief_company_profile:["",v.required],directors_of_dealership:["",v.required],category_id:[[]],engaged_persons_professional_skills:["",v.required]})}ngOnInit(){this.loadUnpaginatedItems(),this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mDealerRegistrationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mSelectedCategories=this.item.dealership_services?.map(t=>Number(t.category_id))??[],this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onSubmit(o){let t=new FormData;t.append("user_id",o.user_id),t.append("brief_company_profile",o.brief_company_profile),t.append("directors_of_dealership",o.directors_of_dealership),t.append("category_id",this.mSelectedCategories),this.engaged_persons_professional_skills_file?t.append("engaged_persons_professional_skills",this.engaged_persons_professional_skills_file,this.engaged_persons_professional_skills_file.name):t.append("engaged_persons_professional_skills",""),t.append("_method","PUT"),this.mProgress.set(!0),this.mDealerRegistrationService.updateItem(this.id,t).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/dealer-registrations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mDealerRegistrationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mDealershipCategories=o.data.dealership_categories,this.mUsers=o.data.users,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onCategoryChange(o,t){t.target.checked?this.mSelectedCategories.includes(o)||this.mSelectedCategories.push(o):this.mSelectedCategories=this.mSelectedCategories.filter(l=>l!==o),this.itemForm.patchValue({category_id:this.mSelectedCategories})}onEngagedPersonsProfessionalSkillsChange(o){if(o.target.value){let t=o.target.files[0];this.engaged_persons_professional_skills_file=t}}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(k),_(Y),_(ee),_(K))}}static{this.\u0275cmp=w({type:a,selectors:[["app-edit"]],standalone:!1,decls:99,vars:24,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","user_id",1,"col-form-label","required"],["formControlName","user_id","type","text",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","brief_company_profile",1,"col-form-label","required"],["formControlName","brief_company_profile","type","date",1,"form-control",3,"ngModelChange","ngModel","ngClass"],["for","directors_of_dealership",1,"col-form-label","required"],["formControlName","directors_of_dealership","type","date",1,"form-control",3,"ngModelChange","ngModel","ngClass"],[1,"col-form-label","required"],[1,"row","container"],["class","col-md-4 form-check",4,"ngFor","ngForOf"],["for","engaged_persons_professional_skills",1,"col-form-label","required"],["formControlName","engaged_persons_professional_skills","type","file",1,"form-control",3,"change","ngClass"],[1,"mt-3","text-end"],["routerLink","/dealer-registrations","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"],[1,"col-md-4","form-check"],["type","checkbox",1,"form-check-input",3,"change","id","checked"],[1,"form-check-label",3,"for"]],template:function(t,i){if(t&1&&(d(0,Di,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),f("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"User:"),r(),e(19,`
                `),n(20,"select",8),ve("ngModelChange",function(c){return ge(i.item.id,c)||(i.item.id=c),c}),e(21,`
                  `),n(22,"option",9),e(23,"--- Select user ---"),r(),e(24,`
                  `),d(25,Pi,2,3,"option",10),e(26,`
                `),r(),e(27,`
                `),d(28,Ri,4,1,"div",11),e(29,`
              `),r(),e(30,`
            `),r(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Brief Company Profile:"),r(),e(38,`
                `),n(39,"textarea",13),ve("ngModelChange",function(c){return ge(i.item.profile.brief_company_profile,c)||(i.item.profile.brief_company_profile=c),c}),r(),e(40,`
                `),d(41,Ni,4,1,"div",11),e(42,`
              `),r(),e(43,`
            `),r(),e(44,`
            `),n(45,"div",5),e(46,`
              `),n(47,"div",6),e(48,`
                `),n(49,"label",14),e(50,"Directors of Dealership (Names and ID/Passport Numbers):"),r(),e(51,`
                `),n(52,"textarea",15),ve("ngModelChange",function(c){return ge(i.item.profile.directors_of_dealership,c)||(i.item.profile.directors_of_dealership=c),c}),r(),e(53,`
                `),d(54,Oi,4,1,"div",11),e(55,`
              `),r(),e(56,`
            `),r(),e(57,`
            `),n(58,"div",5),e(59,`
              `),n(60,"div",6),e(61,`
                `),n(62,"label",16),e(63,`
                  Dealership/Service Types:
                `),r(),e(64,`
                `),n(65,"div",17),e(66,`
                  `),d(67,Vi,7,4,"div",18),e(68,`
                `),r(),e(69,`
              `),r(),e(70,`
            `),r(),e(71,`
            `),n(72,"div",5),e(73,`
              `),n(74,"div",6),e(75,`
                `),n(76,"label",19),e(77,"Engaged Persons Professional Skills (Attach profiles of warehouseman, liquorer, agronomist, engineer, if other professional specify):"),r(),e(78,`
                `),n(79,"input",20),f("change",function(c){return i.onEngagedPersonsProfessionalSkillsChange(c)}),r(),e(80,`
                `),d(81,ji,4,1,"div",11),e(82,`
              `),r(),e(83,`
            `),r(),e(84,`
          `),r(),e(85,`
          `),n(86,"div",21),e(87,`
            `),n(88,"button",22),e(89,"Cancel"),r(),e(90,`
            `),n(91,"button",23),e(92,"Submit"),r(),e(93,`
          `),r(),e(94,`
        `),r(),e(95,`

      `),r(),e(96,`
    `),r(),e(97,`
  `),r(),e(98,`
`),r()),t&2){let l,c;s("ngIf",i.mProgress()),m(9),s("formGroup",i.itemForm),m(11),fe("ngModel",i.item.id),s("ngClass",u(16,be,((l=i.itemForm.get("user_id"))==null?null:l.invalid)&&(((l=i.itemForm.get("user_id"))==null?null:l.dirty)||((l=i.itemForm.get("user_id"))==null?null:l.touched)))),m(5),s("ngForOf",i.mUsers),m(3),s("ngIf",((c=i.itemForm.get("user_id"))==null?null:c.invalid)&&(((c=i.itemForm.get("user_id"))==null?null:c.dirty)||((c=i.itemForm.get("user_id"))==null?null:c.touched))),m(11),fe("ngModel",i.item.profile.brief_company_profile),s("ngClass",u(18,be,i.itemForm.get("brief_company_profile").invalid&&(i.itemForm.get("brief_company_profile").dirty||i.itemForm.get("brief_company_profile").touched))),m(2),s("ngIf",i.itemForm.get("brief_company_profile").invalid&&(i.itemForm.get("brief_company_profile").dirty||i.itemForm.get("brief_company_profile").touched)),m(11),fe("ngModel",i.item.profile.directors_of_dealership),s("ngClass",u(20,be,i.itemForm.get("directors_of_dealership").invalid&&(i.itemForm.get("directors_of_dealership").dirty||i.itemForm.get("directors_of_dealership").touched))),m(2),s("ngIf",i.itemForm.get("directors_of_dealership").invalid&&(i.itemForm.get("directors_of_dealership").dirty||i.itemForm.get("directors_of_dealership").touched)),m(13),s("ngForOf",i.mDealershipCategories),m(12),s("ngClass",u(22,be,i.itemForm.get("engaged_persons_professional_skills").invalid&&(i.itemForm.get("engaged_persons_professional_skills").dirty||i.itemForm.get("engaged_persons_professional_skills").touched))),m(2),s("ngIf",i.itemForm.get("engaged_persons_professional_skills").invalid&&(i.itemForm.get("engaged_persons_professional_skills").dirty||i.itemForm.get("engaged_persons_professional_skills").touched)),m(10),s("disabled",i.itemForm.invalid)}},dependencies:[A,B,D,P,q,O,V,M,j,H,X,Z,L,J,U,$,z,G],encapsulation:2})}};var dt=ut(ft());var Fe=()=>[1],Bi=a=>({"is-invalid":a}),Li=a=>["/dealer-registrations/process",a],Ui=(a,o,t,i,l,c)=>({"bg-secondary":a,"bg-warning":o,"bg-dark":t,"bg-success":i,"bg-danger":l,"bg-info":c}),$i=(a,o)=>({active:a,disabled:o});function Hi(a,o){a&1&&x(0,"app-progress")}function Gi(a,o){a&1&&(n(0,"a",17),e(1,`
              `),x(2,"i",18),e(3,` Import
            `),r())}function zi(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Wi(a,o){if(a&1&&(n(0,"div",19),e(1,`
                  `),d(2,zi,2,0,"div",1),e(3,`
                `),r()),a&2){let t=p();m(2),s("ngIf",t.search_term.errors==null?null:t.search_term.errors.required)}}function Qi(a,o){if(a&1){let t=E();n(0,"span"),e(1,`
                    `),n(2,"button",32),f("click",function(){S(t);let l=p().$implicit,c=p(2);return b(c.onDownloadCertificate(l))}),e(3,"Download"),r(),e(4,`
                  `),r()}}function Ki(a,o){if(a&1&&(n(0,"button",33),x(1,"i",34),r()),a&2){let t=p().$implicit;s("routerLink",ie("/dealer-registrations/edit/",t.id))}}function Yi(a,o){if(a&1){let t=E();n(0,"button",35),f("click",function(){S(t);let l=p().$implicit,c=p(2);return b(c.onDelete(l))}),x(1,"i",36),r()}}function Ji(a,o){if(a&1&&(n(0,"tr"),e(1,`
                `),n(2,"td"),e(3),ne(4,"number"),r(),e(5,`
                `),n(6,"td")(7,"a",25),e(8),r()(),e(9,`
                `),n(10,"td"),e(11),r(),e(12,`
                `),n(13,"td"),e(14),r(),e(15,`
                `),n(16,"td")(17,"span",26),e(18),r()(),e(19,`
                `),n(20,"td"),e(21,`
                  `),d(22,Qi,5,0,"span",1),e(23,`
                `),r(),e(24,`
                `),n(25,"td"),e(26),ne(27,"date"),r(),e(28,`
                `),n(29,"td"),e(30,`
                  `),n(31,"div",27),e(32,`
                    `),n(33,"button",28),x(34,"i",29),r(),e(35,`
                    `),d(36,Ki,2,2,"button",30),e(37,`
                    `),d(38,Yi,2,0,"button",31),e(39,`
                  `),r(),e(40,`
                `),r(),e(41,`
              `),r()),a&2){let t=o.$implicit,i=o.index,l=p(2);m(3),Be("",re(4,15,l.mPageFrom+i),"."),m(4),s("routerLink",ie("/dealer-registrations/show/",t.id)),m(),h(t.application_number),m(3),h(t.user==null?null:t.user.name),m(3),h(t.dealership_services.length),m(3),s("routerLink",l.mAppContextService.hasTypes(g(19,Fe))?u(20,Li,t.id):null)("ngClass",xe(22,Ui,t.status_id==1,t.status_id==2,t.status_id==3,t.status_id==4,t.status_id==5,t.status_id==6)),m(),h(t==null||t.status==null?null:t.status.name),m(4),s("ngIf",t.status_id==4),m(4),h(re(27,17,t.created_at)),m(7),s("routerLink",ie("/dealer-registrations/show/",t.id)),m(3),s("ngIf",l.mAppContextService.hasRoles(g(29,Fe))||t.status_id==1||t.status_id==2),m(2),s("ngIf",l.mAppContextService.hasRoles(g(30,Fe))||t.status_id==1||t.status_id==2)}}function Xi(a,o){if(a&1&&(n(0,"div",20),e(1,`
          `),n(2,"table",21),e(3,`
            `),n(4,"thead",22),e(5,`
              `),n(6,"tr"),e(7,`
                `),n(8,"th",23),e(9,"#"),r(),e(10,`
                `),n(11,"th",23),e(12,"Number"),r(),e(13,`
                `),n(14,"th",23),e(15,"Applicant"),r(),e(16,`
                `),n(17,"th",23),e(18,"Categories"),r(),e(19,`
                `),n(20,"th",23),e(21,"Status"),r(),e(22,`
                `),n(23,"th",23),e(24,"Certificate"),r(),e(25,`
                `),n(26,"th",23),e(27,"Created"),r(),e(28,`
                `),n(29,"th",23),e(30,"Action"),r(),e(31,`
              `),r(),e(32,`
            `),r(),e(33,`
            `),n(34,"tbody"),e(35,`
              `),d(36,Ji,42,31,"tr",24),e(37,`
            `),r(),e(38,`
          `),r(),e(39,`
        `),r()),a&2){let t=p();m(36),s("ngForOf",t.mUsers)}}function Zi(a,o){if(a&1){let t=E();n(0,"li",39),e(1,`
              `),n(2,"a",40),f("click",function(){let l=S(t).$implicit,c=p(2);return b(c.onChangePage(l.url))}),r(),e(3,`
            `),r()}if(a&2){let t=o.$implicit;s("ngClass",Ue(2,$i,t.active,!t.url)),m(2),s("innerHTML",t.label,Me)}}function en(a,o){if(a&1&&(n(0,"div"),e(1,`
          `),n(2,"ul",37),e(3,`
            `),d(4,Zi,4,5,"li",38),e(5,`
          `),r(),e(6,`
        `),r()),a&2){let t=p();m(4),s("ngForOf",t.links)}}function tn(a,o){a&1&&(e(0,`
          `),n(1,"p",41),e(2,"No items"),r(),e(3,`
        `))}var Ie=class a{constructor(o,t,i){this.mDealerRegistrationService=o;this.mToastrService=t;this.mAppContextService=i;this.mUsers={};this.links=[];this.mProgress=C(!1)}ngOnInit(){this.index(),this.search_term=new lt("",v.required),this.itemForm=new ot({search_term:this.search_term})}index(){this.mProgress.set(!0),this.mDealerRegistrationService.allItems().subscribe({next:o=>{o&&(this.mPageFrom=o.from,this.mUsers=o.data,this.links=o.links),this.mProgress.set(!1)},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onChangePage(o){this.mProgress.set(!0),this.mDealerRegistrationService.paginateItems(o).subscribe({next:t=>{t&&(this.mPageFrom=t.from,this.mUsers=t.data,this.links=t.links,this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDelete(o){dt.default.mixin({customClass:{cancelButton:"btn btn-dark",confirmButton:"btn btn-danger ms-2"},buttonsStyling:!1}).fire({title:'Remove "'+o.application_number+'"?',text:"You won't be able to revert this!",icon:"error",showCancelButton:!0,reverseButtons:!0,cancelButtonText:"Cancel",confirmButtonText:"Delete"}).then(i=>{i.isConfirmed&&(this.mProgress.set(!0),this.mDealerRegistrationService.deleteItem(o).subscribe({next:l=>{l&&(this.mUsers=this.mUsers.filter(c=>c.id!==o.id),this.mToastrService.warning(l.message),this.mProgress.set(!1))},error:l=>{l.error.message&&this.mToastrService.warning(l.error.message),this.mProgress.set(!1)}}))})}onSubmit(o){this.mProgress.set(!0),this.mDealerRegistrationService.searchItems(o).subscribe({next:t=>{t&&(this.mUsers=t.salutations,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onSearch(o){this.mProgress.set(!0),this.mDealerRegistrationService.searchItems(o).subscribe({next:t=>{t&&(this.mUsers=t.data,this.mToastrService.success(t.message),this.mProgress.set(!1))},error:t=>{t.error.message&&this.mToastrService.warning(t.error.message),this.mProgress.set(!1)}})}onDownloadCertificate(o){this.mProgress.set(!0),this.mDealerRegistrationService.onDownloadCertificate(o).subscribe({next:t=>{if(t){this.mToastrService.success(t.message);let l=t;var i=URL.createObjectURL(l);window.open(i,"_blank"),this.mProgress.set(!1)}},error:t=>{t.error.message&&this.mToastrService.error(t.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(k))}}static{this.\u0275cmp=w({type:a,selectors:[["app-index"]],standalone:!1,decls:56,vars:11,consts:[["noItemsTemplate",""],[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"d-flex","justify-content-between","align-items-center"],[1,"card-title"],["routerLink","/dealer-registrations/create",1,"btn","btn-warning","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-plus-circle"],["routerLink","/dealer-registrations/import","class","btn btn-light btn-sm text-light1",4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"input-group","input-group-sm",2,"width","150px"],["type","text","formControlName","search_term","placeholder","Search",1,"form-control","float-right",3,"ngClass"],[1,"input-group-append"],["type","submit",1,"btn","btn-success","btn-sm"],["aria-hidden","true",1,"fa-solid","fa-search"],["class","invalid-feedback","type","chip",4,"ngIf"],["class","table-responsive",4,"ngIf","ngIfElse"],["routerLink","/dealer-registrations/import",1,"btn","btn-light","btn-sm","text-light1"],["aria-hidden","true",1,"fa-solid","fa-upload"],["type","chip",1,"invalid-feedback"],[1,"table-responsive"],["cTable","","striped",""],["cTableColor","light1"],["scope","col"],[4,"ngFor","ngForOf"],[1,"small","fw-bold",3,"routerLink"],[1,"badge","rounded-pill",3,"routerLink","ngClass"],[1,"text-nowrap"],[1,"btn","btn-outline-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-eye"],["class","btn btn-dark btn-sm me-1",3,"routerLink",4,"ngIf"],["class","btn btn-danger btn-sm",3,"click",4,"ngIf"],[1,"btn","btn-link","btn-sm",3,"click"],[1,"btn","btn-dark","btn-sm","me-1",3,"routerLink"],["aria-hidden","true",1,"fa-solid","fa-pencil-alt"],[1,"btn","btn-danger","btn-sm",3,"click"],["aria-hidden","true",1,"fa-solid","fa-trash"],[1,"pagination"],["class","page-item",3,"ngClass",4,"ngFor","ngForOf"],[1,"page-item",3,"ngClass"],[1,"page-link",3,"click","innerHTML"],[1,"p-5","text-center","text-muted"]],template:function(t,i){if(t&1&&(d(0,Hi,1,0,"app-progress",1),n(1,"c-row"),e(2,`
  `),n(3,"c-col",2),e(4,`
    `),n(5,"c-card",3),e(6,`
      `),n(7,"c-card-header"),e(8,`
        `),n(9,"div",4),e(10,`
          `),n(11,"div",5),e(12,`
            `),n(13,"a",6),e(14,`
              `),x(15,"i",7),e(16,` Add
            `),r(),e(17,`
            `),d(18,Gi,4,0,"a",8),e(19,`
          `),r(),e(20,`
          `),n(21,"div"),e(22,`
            `),n(23,"form",9),f("ngSubmit",function(){return i.onSearch(i.itemForm.value)}),e(24,`
              `),n(25,"div",10),e(26,`
                `),x(27,"input",11),e(28,`
                `),n(29,"div",12),e(30,`
                  `),n(31,"button",13),e(32,`
                    `),x(33,"i",14),e(34,`
                  `),r(),e(35,`
                `),r(),e(36,`
                `),d(37,Wi,4,1,"div",15),e(38,`
              `),r(),e(39,`
            `),r(),e(40,`
          `),r(),e(41,`
        `),r(),e(42,`
      `),r(),e(43,`
      `),n(44,"c-card-body"),e(45,`

        `),d(46,Xi,40,1,"div",16),e(47,`

        `),d(48,en,7,1,"div",1),e(49,`

        `),d(50,tn,4,0,"ng-template",null,0,$e),e(52,`

      `),r(),e(53,`
    `),r(),e(54,`
  `),r(),e(55,`
`),r()),t&2){let l=je(51);s("ngIf",i.mProgress()),m(18),s("ngIf",i.mAppContextService.hasRoles(g(8,Fe))),m(5),s("formGroup",i.itemForm),m(4),s("ngClass",u(9,Bi,i.search_term.invalid&&(i.search_term.dirty||i.search_term.touched))),m(10),s("ngIf",i.search_term.invalid&&(i.search_term.dirty||i.search_term.touched)),m(9),s("ngIf",i.mUsers.length>0)("ngIfElse",l),m(2),s("ngIf",i.links)}},dependencies:[A,B,D,P,q,O,V,Ye,M,j,it,tt,H,L,U,$,z,G,He,he],encapsulation:2})}};var pt=a=>({"is-invalid":a});function nn(a,o){a&1&&x(0,"app-progress")}function rn(a,o){if(a&1&&(n(0,"option",15),e(1),r()),a&2){let t=o.$implicit;s("value",y(t.id)),m(),h(t.alias)}}function an(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function on(a,o){if(a&1&&(n(0,"div",16),d(1,an,2,0,"div",0),r()),a&2){let t,i=p();m(),s("ngIf",(t=i.itemForm.get("status_id"))==null||t.errors==null?null:t.errors.required)}}function ln(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function mn(a,o){if(a&1&&(n(0,"div",16),d(1,ln,2,0,"div",0),r()),a&2){let t,i=p();m(),s("ngIf",(t=i.itemForm.get("remarks").errors)==null?null:t.required)}}var Te=class a{constructor(o,t,i,l,c,ce){this.mToastrService=o;this.mDealerRegistrationService=t;this.mAppContextService=i;this.router=l;this.fb=c;this.route=ce;this.mProgress=C(!1);this.item={};this.mEditor=at;this.itemForm=this.fb.group({status_id:["",v.required],remarks:["",v.nullValidator]})}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress=C(!0),this.mDealerRegistrationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.getNextPreviousStatus(),this.mProgress=C(!1))},error:o=>{o.error.message&&this.mToastrService.error(o.error.message),this.mProgress=C(!1)}})}onSubmit(o){let t=Oe(Ae({},o),{id:this.id});this.mProgress=C(!0),this.mDealerRegistrationService.reviewApplicationItem(t).subscribe({next:i=>{i.status==="success"&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/dealer-registrations"),this.mProgress=C(!1))},error:i=>{i.error.message&&this.mToastrService.error(i.error.message),this.mProgress=C(!1)}})}getNextPreviousStatus(){this.mProgress=C(!0),this.mDealerRegistrationService.nextPreviousStatusItem(this.item.status_id).subscribe({next:o=>{o&&(this.mNextPreviousStatuses=o,this.mProgress=C(!1))},error:o=>{o.error.message&&this.mToastrService.error(o.error.message),this.mProgress=C(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(_(R),_(I),_(k),_(Y),_(ee),_(K))}}static{this.\u0275cmp=w({type:a,selectors:[["app-review"]],standalone:!1,decls:24,vars:12,consts:[[4,"ngIf"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","status_id",1,"col-form-label","required"],["formControlName","status_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","remarks",1,"col-form-label","required1"],["formControlName","remarks","type","text",1,"form-control",3,"ngClass"],[1,"mt-3","text-end"],["routerLink","/dealer-registrations","type","button","cButton","","color","light",1,"me-2"],["type","submit","cButton","","color","warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(t,i){if(t&1&&(d(0,nn,1,0,"app-progress",0),n(1,"div")(2,"form",1),f("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),n(3,"div",2)(4,"div",3)(5,"div",4)(6,"label",5),e(7,"Status:"),r(),n(8,"select",6)(9,"option",7),e(10,"--- Select status ---"),r(),d(11,rn,2,3,"option",8),r(),d(12,on,2,1,"div",9),r()(),n(13,"div",3)(14,"div",4)(15,"label",10),e(16,"Remarks:"),r(),x(17,"textarea",11),d(18,mn,2,1,"div",9),r()()(),n(19,"div",12)(20,"button",13),e(21,"Cancel"),r(),n(22,"button",14),e(23,"Submit"),r()()()()),t&2){let l,c;s("ngIf",i.mProgress()),m(2),s("formGroup",i.itemForm),m(6),s("ngClass",u(8,pt,((l=i.itemForm.get("status_id"))==null?null:l.invalid)&&(((l=i.itemForm.get("status_id"))==null?null:l.dirty)||((l=i.itemForm.get("status_id"))==null?null:l.touched)))),m(3),s("ngForOf",i.mNextPreviousStatuses),m(),s("ngIf",((c=i.itemForm.get("status_id"))==null?null:c.invalid)&&(((c=i.itemForm.get("status_id"))==null?null:c.dirty)||((c=i.itemForm.get("status_id"))==null?null:c.touched))),m(5),s("ngClass",u(10,pt,i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched))),m(),s("ngIf",i.itemForm.get("remarks").invalid&&(i.itemForm.get("remarks").dirty||i.itemForm.get("remarks").touched)),m(4),s("disabled",i.itemForm.invalid)}},dependencies:[A,B,D,P,q,Qe,H,X,Z,L,J,U,$,z,G],encapsulation:2})}};var dn=()=>[1],pn=()=>[2];function cn(a,o){a&1&&x(0,"app-progress")}function _n(a,o){if(a&1&&(n(0,"div",12),e(1),r()),a&2){let t=p();m(),h(t.item.application_number)}}function un(a,o){if(a&1&&(n(0,"div",12),e(1,`
                `),n(2,"a",13),e(3),r(),e(4,`
              `),r()),a&2){let t=p();m(2),s("routerLink",ie("/users/show/",t.item.user_id)),m(),h(t.item.user==null?null:t.item.user.name)}}function fn(a,o){a&1&&(n(0,"div"),e(1,`
                  `),x(2,"app-review"),e(3,`
                `),r())}var we=class a{constructor(o,t,i,l){this.mDealerRegistrationService=o;this.mToastrService=t;this.mAppContextService=i;this.route=l;this.mProgress=C(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mDealerRegistrationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(k),_(K))}}static{this.\u0275cmp=w({type:a,selectors:[["app-process"]],standalone:!1,decls:53,vars:6,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"mb-3"],["for","name"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],[1,"border","p-2","mb-3"],[1,"float-none","w-auto"],[1,"fw-bold","text-muted"],[1,"text-muted"],[1,"text-sm",3,"routerLink"]],template:function(t,i){t&1&&(d(0,cn,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div",3),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"label",6),e(16,"Number:"),r(),e(17,`
              `),d(18,_n,2,1,"div",7),e(19,`
            `),r(),e(20,`
          `),r(),e(21,`
          `),n(22,"div",4),e(23,`
            `),n(24,"div",5),e(25,`
              `),n(26,"label",6),e(27,"Applicant:"),r(),e(28,`
              `),d(29,un,5,3,"div",7),e(30,`
            `),r(),e(31,`
          `),r(),e(32,`
          `),n(33,"div",8),e(34,`
            `),n(35,"div",5),e(36,`

              `),n(37,"fieldset",9),e(38,`
                `),n(39,"legend",10)(40,"h6",11),e(41,"Process"),r()(),e(42,`
                `),e(43,`
                `),d(44,fn,4,0,"div",0),e(45,`
              `),r(),e(46,`

            `),r(),e(47,`
          `),r(),e(48,`
        `),r(),e(49,`

      `),r(),e(50,`
    `),r(),e(51,`
  `),r(),e(52,`
`),r()),t&2&&(s("ngIf",i.mProgress()),m(18),s("ngIf",i.item.application_number),m(11),s("ngIf",i.item.id),m(15),s("ngIf",(i.item==null?null:i.item.status_id)===3&&(i.mAppContextService.hasRoles(g(4,dn))||i.mAppContextService.hasRoles(g(5,pn)))))},dependencies:[D,P,q,O,V,M,j,Te],encapsulation:2})}};var gn=()=>[1],vn=a=>["/dealer-registrations/process",a],xn=(a,o,t,i,l,c)=>({"bg-secondary":a,"bg-warning":o,"bg-dark":t,"bg-success":i,"bg-danger":l,"bg-info":c}),hn=(a,o)=>t=>t.name;function yn(a,o){a&1&&x(0,"app-progress")}function Cn(a,o){if(a&1&&(n(0,"div",19),e(1),r()),a&2){let t=p();m(),h(t.item.user==null?null:t.item.user.name)}}function Sn(a,o){if(a&1&&(n(0,"div",19),e(1,`
                  `),n(2,"span",20),e(3),r(),e(4,`
                `),r()),a&2){let t=p();m(2),s("ngClass",xe(2,xn,t.item.status_id==1,t.item.status_id==2,t.item.status_id==3,t.item.status_id==4,t.item.status_id==5,t.item.status_id==6)),m(),h(t.item.status==null?null:t.item.status.name)}}function bn(a,o){if(a&1&&(n(0,"span"),e(1),r()),a&2){let t=p(2);m(),h(t.item.dealership_services.map(Le(1,hn,o)).join(", "))}}function En(a,o){if(a&1&&(n(0,"div",19),e(1,`
                  `),d(2,bn,2,2,"span",0),e(3,`
                `),r()),a&2){let t=p();m(2),s("ngIf",t.item.dealership_services==null?null:t.item.dealership_services.length)}}function Fn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",21),e(5,"Certificate of Incorporation or Registration:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.certificate_of_incorporation_or_registration_url),T)}}function In(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",24),e(5,"Names, National ID/Passport and PIN Numbers of Directors, Officials or Proprietors:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.directors_details_id_passport_and_kra_pins_url),T)}}function Tn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",24),e(5,"Names, National ID/Passport and PIN Numbers of Directors, Officials or Proprietors:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.tax_compliance_certificate_url),T)}}function wn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",25),e(5,"Proof of Ownership or Lease of the Training Premises:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.premises_ownership_or_lease_document_url),T)}}function Dn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",26),e(5,"Cupping, Roasting and Brewing Equipment Appropriate to Courses Offered:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.training_equipment_inventory_url),T)}}function Pn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",27),e(5,"Course Outline and Training Curriculum (Developed by the Board under Regulation 6B(2)):"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.course_outline_and_training_curriculum_url),T)}}function kn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",28),e(5,"Names, Qualifications and Certificates of Trainers (Including at least One Liquorer Licensed by the Board for Cupping Courses):"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.company_profile_url),T)}}function Rn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",29),e(5,"Public Health Certificate for the Premises:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.public_health_certificate_url),T)}}function qn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",28),e(5,"Company Profile (Showing Experience in Organising Exhibitions, Festivals, Competitions or Trade Fairs):"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.company_profile_url),T)}}function Nn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",30),e(5,"Project Document (Stating  Objectives, Counties and Areas of Operation, Target Beneficiaries, Budget, Sources of Funding/Furation):"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.project_document_url),T)}}function An(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",31),e(5,"Implementation Plan and Monitoring & Evaluation Framework:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.implementation_plan_monitoring_and_evaluation_framework_url),T)}}function On(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",32),e(5,"Names, Qualifications and Certificates of the Trainers (Including at least One Liquorer Licensed by the Board for Cupping Courses):"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.names_qualifications_and_certificates_of_trainers_url),T)}}function Vn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",33),e(5,"Registration or Accreditation by Relevant Education or Training Accreditation Body:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.education_or_training_accreditation_certificate_url),T)}}function Mn(a,o){if(a&1&&(n(0,"div",4),e(1,`
                    `),n(2,"div",5),e(3,`
                      `),n(4,"label",29),e(5,"Public Health Certificate for the Premises.:"),r(),e(6,`
                      `),n(7,"div",22),e(8,`
                        `),n(9,"a",23),e(10,"File"),r(),e(11,`
                      `),r(),e(12,`
                    `),r(),e(13,`
                  `),r()),a&2){let t=p();m(9),s("href",y(t.item.public_health_certificate_url),T)}}function jn(a,o){if(a&1&&(n(0,"div",19),e(1),ne(2,"date"),r()),a&2){let t=p();m(),h(re(2,1,t.item.effective_date))}}function Bn(a,o){if(a&1&&(n(0,"div",19),e(1),ne(2,"date"),r()),a&2){let t=p();m(),h(re(2,1,t.item.expiry_date))}}var De=class a{constructor(o,t,i,l){this.mDealerRegistrationService=o;this.mToastrService=t;this.mAppContextService=i;this.route=l;this.mProgress=C(!1);this.item={}}ngOnInit(){this.getItem()}getItem(){this.id=this.route.snapshot.paramMap.get("id"),this.mProgress.set(!0),this.mDealerRegistrationService.getOneItem(this.id).subscribe({next:o=>{o&&(this.item=o,this.mProgress.set(!1))},error:o=>{o.error.message&&this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(k),_(K))}}static{this.\u0275cmp=w({type:a,selectors:[["app-show"]],standalone:!1,decls:127,vars:24,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[1,"row"],[1,"col-md-6"],[1,"form-group","mb-3"],["for","application_number"],["class","text-muted",4,"ngIf"],[1,"col-md-12"],["for","dealership_services"],[1,"border","p-4","mb-4"],[1,"float-none","w-auto"],[1,"text-bold1"],["class","col-md-6",4,"ngIf"],["for","coffee_species_id"],["for","coffee_form_id"],[1,"mt-3","text-end"],["routerLink","/dealer-registrations",1,"btn","btn-light"],[1,"btn","btn-warning",3,"routerLink"],[1,"text-muted"],[1,"badge","rounded-pill",3,"ngClass"],["for","certificate_of_incorporation_or_registration",1,"col-form-label"],[1,"text-muted1"],["target","_blank",1,"btn","btn-link","btn-sm",3,"href"],["for","directors_details_id_passport_and_kra_pins",1,"col-form-label"],["for","premises_ownership_or_lease_document",1,"col-form-label"],["for","training_equipment_inventory",1,"col-form-label"],["for","course_outline_and_training_curriculum",1,"col-form-label"],["for","company_profile",1,"col-form-label"],["for","public_health_certificate",1,"col-form-label"],["for","project_document",1,"col-form-label"],["for","implementation_plan_monitoring_and_evaluation_framework",1,"col-form-label"],["for","names_qualifications_and_certificates_of_trainers",1,"col-form-label"],["for","education_or_training_accreditation_certificate",1,"col-form-label"]],template:function(t,i){t&1&&(d(0,yn,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"div"),e(10,`
          `),n(11,"div",3),e(12,`
            `),n(13,"div",4),e(14,`
              `),n(15,"div",5),e(16,`
                `),n(17,"label",6),e(18,"Applicant:"),r(),e(19,`
                `),d(20,Cn,2,1,"div",7),e(21,`
              `),r(),e(22,`
            `),r(),e(23,`
            `),n(24,"div",4),e(25,`
              `),n(26,"div",5),e(27,`
                `),n(28,"label",6),e(29,"Status:"),r(),e(30,`
                `),d(31,Sn,5,9,"div",7),e(32,`
              `),r(),e(33,`
            `),r(),e(34,`
            `),n(35,"div",8),e(36,`
              `),n(37,"div",5),e(38,`
                `),n(39,"label",9),e(40,"Dealership/Service Types:"),r(),e(41,`
                `),d(42,En,4,1,"div",7),e(43,`
              `),r(),e(44,`
            `),r(),e(45,`
            `),n(46,"div",8),e(47,`
              `),n(48,"fieldset",10),e(49,`
                `),n(50,"legend",11)(51,"h6",12),e(52,"Attachments & Others"),r()(),e(53,`
                `),n(54,"div",3),e(55,`
                  `),e(56,`
                  `),d(57,Fn,14,2,"div",13),e(58,`
                  `),d(59,In,14,2,"div",13),e(60,`
                  `),d(61,Tn,14,2,"div",13),e(62,`
                  `),e(63,`
                  `),d(64,wn,14,2,"div",13),e(65,`
                  `),d(66,Dn,14,2,"div",13),e(67,`
                  `),d(68,Pn,14,2,"div",13),e(69,`
                  `),d(70,kn,14,2,"div",13),e(71,`
                  `),d(72,Rn,14,2,"div",13),e(73,`
                  `),e(74,`
                  `),d(75,qn,14,2,"div",13),e(76,`
                  `),e(77,`
                  `),d(78,Nn,14,2,"div",13),e(79,`
                  `),d(80,An,14,2,"div",13),e(81,`
                  `),d(82,On,14,2,"div",13),e(83,`
                  `),d(84,Vn,14,2,"div",13),e(85,`
                  `),d(86,Mn,14,2,"div",13),e(87,`


                `),r(),e(88,`
              `),r(),e(89,`
            `),r(),e(90,`
            `),n(91,"div",4),e(92,`
              `),n(93,"div",5),e(94,`
                `),n(95,"label",14),e(96,"Effective Date:"),r(),e(97,`
                `),d(98,jn,3,3,"div",7),e(99,`
              `),r(),e(100,`
            `),r(),e(101,`
            `),n(102,"div",4),e(103,`
              `),n(104,"div",5),e(105,`
                `),n(106,"label",15),e(107,"Expiry Date:"),r(),e(108,`
                `),d(109,Bn,3,3,"div",7),e(110,`
              `),r(),e(111,`
            `),r(),e(112,`
          `),r(),e(113,`
          `),n(114,"div",16),e(115,`
            `),n(116,"button",17),e(117,"Cancel"),r(),e(118,`
            `),n(119,"button",18),e(120,"Process"),r(),e(121,`
          `),r(),e(122,`
        `),r(),e(123,`

      `),r(),e(124,`
    `),r(),e(125,`
  `),r(),e(126,`
`),r()),t&2&&(s("ngIf",i.mProgress()),m(20),s("ngIf",i.item.user),m(11),s("ngIf",i.item.status_id),m(11),s("ngIf",i.item.dealership_services),m(15),s("ngIf",i.item.certificate_of_incorporation_or_registration),m(2),s("ngIf",i.item.directors_details_id_passport_and_kra_pins),m(2),s("ngIf",i.item.tax_compliance_certificate),m(3),s("ngIf",i.item.premises_ownership_or_lease_document),m(2),s("ngIf",i.item.training_equipment_inventory),m(2),s("ngIf",i.item.course_outline_and_training_curriculum),m(2),s("ngIf",i.item.company_profile),m(2),s("ngIf",i.item.public_health_certificate),m(3),s("ngIf",i.item.company_profile),m(3),s("ngIf",i.item.project_document),m(2),s("ngIf",i.item.implementation_plan_monitoring_and_evaluation_framework),m(2),s("ngIf",i.item.names_qualifications_and_certificates_of_trainers),m(2),s("ngIf",i.item.education_or_training_accreditation_certificate),m(2),s("ngIf",i.item.public_health_certificate),m(12),s("ngIf",i.item.effective_date),m(11),s("ngIf",i.item.expiry_date),m(10),s("routerLink",i.mAppContextService.hasTypes(g(21,gn))?u(22,vn,i.item.id):null))},dependencies:[A,D,P,q,O,V,M,j,he],encapsulation:2})}};var ct=a=>({"is-invalid":a});function Ln(a,o){a&1&&x(0,"app-progress")}function Un(a,o){if(a&1&&(n(0,"option",18),e(1),r()),a&2){let t=o.$implicit;s("value",y(t.id)),m(),h(t.name)}}function $n(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function Hn(a,o){if(a&1&&(n(0,"div",19),e(1,`
                  `),d(2,$n,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("dealership_category_id"))==null||t.errors==null?null:t.errors.required)}}function Gn(a,o){a&1&&(n(0,"div"),e(1,"This field is required."),r())}function zn(a,o){if(a&1&&(n(0,"div",19),e(1,`
                  `),d(2,Gn,2,0,"div",0),e(3,`
                `),r()),a&2){let t,i=p();m(2),s("ngIf",(t=i.itemForm.get("attachment").errors)==null?null:t.required)}}var Pe=class a{constructor(o,t,i,l){this.mDealerRegistrationService=o;this.mToastrService=t;this.router=i;this.fb=l;this.mProgress=C(!1);this.itemForm=this.fb.group({dealership_category_id:["",v.required],attachment:["",v.required]}),this.loadUnpaginatedItems()}onSubmit(o){let t=new FormData;t.append("dealership_category_id",o.dealership_category_id),t.append("attachment",this.attachment_file,this.attachment_file.name),t.append("_method","POST"),this.mProgress.set(!0),this.mDealerRegistrationService.importRegisteredDealersItem(t).subscribe({next:i=>{i&&(this.mToastrService.success(i.message),this.router.navigateByUrl("/dealer-registrations"),this.mProgress.set(!1))},error:i=>{i.error.message&&this.mToastrService.warning(i.error.message),this.mProgress.set(!1)}})}loadUnpaginatedItems(){this.mProgress.set(!0),this.mDealerRegistrationService.unpaginatedItems().subscribe({next:o=>{o&&(this.mDealershipCategories=o.data.dealership_categories,this.mProgress.set(!1))},error:o=>{this.mToastrService.warning(o.error.message),this.mProgress.set(!1)}})}onAttachmentChange(o){if(o.target.value){let t=o.target.files[0];this.attachment_file=t,console.log(this.attachment_file)}}static{this.\u0275fac=function(t){return new(t||a)(_(I),_(R),_(Y),_(ee))}}static{this.\u0275cmp=w({type:a,selectors:[["app-import"]],standalone:!1,decls:61,vars:12,consts:[[4,"ngIf"],["xs","12"],[1,"mb-4","shadow-sm","border-0"],[3,"ngSubmit","formGroup"],[1,"row"],[1,"col-md-12"],[1,"form-group","mb-3"],["for","dealership_category_id",1,"col-form-label","required"],["formControlName","dealership_category_id","type","text",1,"form-control",3,"ngClass"],["value","","disabled","true","selected","true"],[3,"value",4,"ngFor","ngForOf"],["class","invalid-feedback","role","alert",4,"ngIf"],["for","attachment",1,"col-form-label","required"],["href","assets/files/Registered-Dealers-Template.xls",1,"btn","btn-link","btn-sm"],["formControlName","attachment","type","file",1,"form-control",3,"change","ngClass"],[1,"mt-3","text-end"],["routerLink","/users","type","button",1,"btn","btn-light"],["type","submit",1,"btn","btn-warning",3,"disabled"],[3,"value"],["role","alert",1,"invalid-feedback"]],template:function(t,i){if(t&1&&(d(0,Ln,1,0,"app-progress",0),n(1,"c-row"),e(2,`
  `),n(3,"c-col",1),e(4,`
    `),n(5,"c-card",2),e(6,`
      `),n(7,"c-card-body"),e(8,`

        `),n(9,"form",3),f("ngSubmit",function(){return i.onSubmit(i.itemForm.value)}),e(10,`
          `),n(11,"div",4),e(12,`
            `),n(13,"div",5),e(14,`
              `),n(15,"div",6),e(16,`
                `),n(17,"label",7),e(18,"Category:"),r(),e(19,`
                `),n(20,"select",8),e(21,`
                  `),n(22,"option",9),e(23,"--- Select dealership ---"),r(),e(24,`
                  `),d(25,Un,2,3,"option",10),e(26,`
                `),r(),e(27,`
                `),d(28,Hn,4,1,"div",11),e(29,`
              `),r(),e(30,`
            `),r(),e(31,`
            `),n(32,"div",5),e(33,`
              `),n(34,"div",6),e(35,`
                `),n(36,"label",12),e(37,"Registered Dealers:"),n(38,"a",13),e(39,"Download Template"),r()(),e(40,`
                `),n(41,"input",14),f("change",function(c){return i.onAttachmentChange(c)}),r(),e(42,`
                `),d(43,zn,4,1,"div",11),e(44,`
              `),r(),e(45,`
            `),r(),e(46,`
          `),r(),e(47,`
          `),n(48,"div",15),e(49,`
            `),n(50,"button",16),e(51,"Cancel"),r(),e(52,`
            `),n(53,"button",17),e(54,"Submit"),r(),e(55,`
          `),r(),e(56,`
        `),r(),e(57,`

      `),r(),e(58,`
    `),r(),e(59,`
  `),r(),e(60,`
`),r()),t&2){let l,c;s("ngIf",i.mProgress()),m(9),s("formGroup",i.itemForm),m(11),s("ngClass",u(8,ct,((l=i.itemForm.get("dealership_category_id"))==null?null:l.invalid)&&(((l=i.itemForm.get("dealership_category_id"))==null?null:l.dirty)||((l=i.itemForm.get("dealership_category_id"))==null?null:l.touched)))),m(5),s("ngForOf",i.mDealershipCategories),m(3),s("ngIf",((c=i.itemForm.get("dealership_category_id"))==null?null:c.invalid)&&(((c=i.itemForm.get("dealership_category_id"))==null?null:c.dirty)||((c=i.itemForm.get("dealership_category_id"))==null?null:c.touched))),m(13),s("ngClass",u(10,ct,i.itemForm.get("attachment").invalid&&(i.itemForm.get("attachment").dirty||i.itemForm.get("attachment").touched))),m(2),s("ngIf",i.itemForm.get("attachment").invalid&&(i.itemForm.get("attachment").dirty||i.itemForm.get("attachment").touched)),m(10),s("disabled",i.itemForm.invalid)}},dependencies:[A,B,D,P,q,O,V,M,j,H,X,Z,L,J,U,$,z,G],encapsulation:2})}};var Wn=[{path:"",redirectTo:"index",pathMatch:"full"},{path:"index",component:Ie,data:{title:"Dealer Registrations"}},{path:"create",component:Ce,data:{title:"Dealer Registrations / Create"}},{path:"edit/:id",component:Ee,data:{title:"Dealer Registrations / Edit"}},{path:"show/:id",component:De,data:{title:"Dealer Registrations / Show"}},{path:"process/:id",component:we,data:{title:"Dealer Registrations / Process"}},{path:"import",component:Pe,data:{title:"Dealer Registrations / Import"}}],ke=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=ue({type:a})}static{this.\u0275inj=_e({imports:[ye,qe.forChild(Wn),qe]})}};var _t=class a{static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275mod=ue({type:a})}static{this.\u0275inj=_e({imports:[ye,ke,rt,Ke,Je,Xe,Ze,et,nt,mt,We]})}};export{_t as DealerRegistrationModule};
