import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { CoffeeOperationService } from '../../../../../services/coffee-operation.service';
import { FormBuilder, Validators } from '@angular/forms';


@Component({
  selector: 'app-milling',
  // imports: [],
  standalone: false,
  templateUrl: './milling.component.html',
  styleUrl: './milling.component.scss',
})
export class MillingComponent {


  // variables
  itemForm:any
  mProgress = signal(false)

  item:any ={}
  id:any

  mCoffeeMillers:any
  mCoffeeMillingTypes:any
  mCoffeeMillingClasses:any
  mTotals:any

  mBatches:any
  mSelectedBatches:any[] = []

  bulk_milling_consent_file:any

  constructor(
    private mCoffeeOperationService: CoffeeOperationService,
    private mToastrService: ToastrService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    // validation
    this.itemForm = this.fb.group({
      // Milling
      miller_id:['', Validators.required],
      milling_type_id:['', Validators.required],
      outturn_number:['', Validators.required],
      batches: [[]],
      bulk_outturn_number:['', Validators.nullValidator],
      bulk_milling_consent:['', Validators.nullValidator],

      // Totals
      AA_total_weight:['', Validators.required],
      AB_total_weight:['', Validators.required],
      PB_total_weight:['', Validators.required],
      MH_total_weight:['', Validators.required],
      ML_total_weight:['', Validators.required],
      NH_total_weight:['', Validators.required],
      NL_total_weight:['', Validators.required],
      RH_total_weight:['', Validators.required],
      total_weight_milled:['', Validators.required],
      // Bags
      AA_bags:['', Validators.required],
      AB_bags:['', Validators.required],
      PB_bags:['', Validators.required],
      MH_bags:['', Validators.required],
      ML_bags:['', Validators.required],
      NH_bags:['', Validators.required],
      NL_bags:['', Validators.required],
      RH_bags:['', Validators.required],
      total_bags_milled:['', Validators.required],
      // Pockets
      AA_pockets:['', Validators.required],
      AB_pockets:['', Validators.required],
      PB_pockets:['', Validators.required],
      MH_pockets:['', Validators.required],
      ML_pockets:['', Validators.required],
      NH_pockets:['', Validators.required],
      NL_pockets:['', Validators.required],
      RH_pockets:['', Validators.required],
      total_pockets_milled:['', Validators.required],
      // PercentageOfTotals
      AA_percentage_of_total:['', Validators.required],
      AB_percentage_of_total:['', Validators.required],
      PB_percentage_of_total:['', Validators.required],
      MH_percentage_of_total:['', Validators.required],
      ML_percentage_of_total:['', Validators.required],
      NH_percentage_of_total:['', Validators.required],
      NL_percentage_of_total:['', Validators.required],
      RH_percentage_of_total:['', Validators.required],
      total_percentage_of_total_milled:['', Validators.required],
      // PercentageOfTotals
      AA_class_id:['', Validators.required],
      AB_class_id:['', Validators.required],
      PB_class_id:['', Validators.required],
      MH_class_id:['', Validators.required],
      ML_class_id:['', Validators.required],
      NH_class_id:['', Validators.required],
      NL_class_id:['', Validators.required],
      RH_class_id:['', Validators.required],
      // Others
      milled_at:['', Validators.required],
    });
  }

  ngOnInit(): void {
    // Call
    this.getItem()
    this.loadUnpaginatedItems()
  }

  // getItem
  getItem(): void{
    this.id = this.route.snapshot.paramMap.get('id')
    this.mProgress.set(true);
    this.mCoffeeOperationService.getOneItem(this.id).subscribe({
      next: (response) => {
        if(response){
          this.item = response as any;
          this.mProgress.set(false);
        }
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message)
        }
        this.mProgress.set(false);
      }
    });
  }

  // onSubmit
  onSubmit(formValues: any){
    let formData:any = new FormData()
    formData.append('milling_type_id', formValues.milling_type_id)
    formData.append('miller_id', formValues.miller_id)
    formData.append('outturn_number', formValues.outturn_number)
    formData.append('milled_at', formValues.milled_at)
    // formData.append('batches', this.mSelectedBatches)
    formData.append('batches', JSON.stringify(this.mSelectedBatches))
    formData.append('bulk_outturn_number', formValues.bulk_outturn_number)
    // formData.append('bulk_milling_consent', this.bulk_milling_consent_file, this.bulk_milling_consent_file.name)
    if(this.bulk_milling_consent_file) {
      formData.append('bulk_milling_consent', this.bulk_milling_consent_file)
    }else {
      formData.append('bulk_milling_consent', '')
    }
    // Weights
    formData.append('AA_total_weight', formValues.AA_total_weight)
    formData.append('AB_total_weight', formValues.AB_total_weight)
    formData.append('PB_total_weight', formValues.PB_total_weight)
    formData.append('MH_total_weight', formValues.MH_total_weight)
    formData.append('ML_total_weight', formValues.ML_total_weight)
    formData.append('NH_total_weight', formValues.NH_total_weight)
    formData.append('NL_total_weight', formValues.NL_total_weight)
    formData.append('RH_total_weight', formValues.RH_total_weight)
    formData.append('total_weight_milled', formValues.total_weight_milled)
    // Bags
    formData.append('AA_bags', formValues.AA_bags)
    formData.append('AB_bags', formValues.AB_bags)
    formData.append('PB_bags', formValues.PB_bags)
    formData.append('MH_bags', formValues.MH_bags)
    formData.append('ML_bags', formValues.ML_bags)
    formData.append('NH_bags', formValues.NH_bags)
    formData.append('NL_bags', formValues.NL_bags)
    formData.append('RH_bags', formValues.RH_bags)
    formData.append('total_bags_milled', formValues.total_bags_milled)
    // Pockets
    formData.append('AA_pockets', formValues.AA_pockets)
    formData.append('AB_pockets', formValues.AB_pockets)
    formData.append('PB_pockets', formValues.PB_pockets)
    formData.append('MH_pockets', formValues.MH_pockets)
    formData.append('ML_pockets', formValues.ML_pockets)
    formData.append('NH_pockets', formValues.NH_pockets)
    formData.append('NL_pockets', formValues.NL_pockets)
    formData.append('RH_pockets', formValues.RH_pockets)
    formData.append('total_pockets_milled', formValues.total_pockets_milled)
     // PercentageOfTotals
    formData.append('AA_percentage_of_total', formValues.AA_percentage_of_total)
    formData.append('AB_percentage_of_total', formValues.AB_percentage_of_total)
    formData.append('PB_percentage_of_total', formValues.PB_percentage_of_total)
    formData.append('MH_percentage_of_total', formValues.MH_percentage_of_total)
    formData.append('ML_percentage_of_total', formValues.ML_percentage_of_total)
    formData.append('NH_percentage_of_total', formValues.NH_percentage_of_total)
    formData.append('NL_percentage_of_total', formValues.NL_percentage_of_total)
    formData.append('RH_percentage_of_total', formValues.RH_percentage_of_total)
    formData.append('total_percentage_of_total_milled', formValues.total_percentage_of_total_milled)
    // PercentageOfTotals
    formData.append('AA_class_id', formValues.AA_class_id)
    formData.append('AB_class_id', formValues.AB_class_id)
    formData.append('PB_class_id', formValues.PB_class_id)
    formData.append('MH_class_id', formValues.MH_class_id)
    formData.append('ML_class_id', formValues.ML_class_id)
    formData.append('NH_class_id', formValues.NH_class_id)
    formData.append('NL_class_id', formValues.NL_class_id)
    formData.append('RH_class_id', formValues.RH_class_id)
    // Others
    // formData.append('batches', this.mSelectedBatches)
    formData.append('_method', 'POST')

    this.mProgress.set(true)
    this.mCoffeeOperationService.millingItem(formData, this.id).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          this.router.navigateByUrl('/coffee-operations')
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message)
        }
        this.mProgress.set(false)
      }
    });
  }

  // loadUnpaginatedItems
  loadUnpaginatedItems(){
    this.mProgress.set(true);
    this.mCoffeeOperationService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mCoffeeMillers = (response as any).data.coffee_millers
          this.mCoffeeMillingTypes = (response as any).data.coffee_milling_types
          this.mCoffeeMillingClasses = (response as any).data.coffee_milling_classes
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onMillerAndMillingTypeChange
  onMillerAndMillingTypeChange(millingTypeId:any,millerId:any){
    if(millingTypeId==1){
      return;
    }
    const item: any = {
      id: this.item.id,
      miller_id: millerId,
      // milling_type_id: millingTypeId
    }

    console.log(item)

    this.mProgress.set(true)
    this.mCoffeeOperationService.filterBulkingMillingBatches(item).subscribe({
      next: (response) => {
        if((response as any).status=="failed"){
          this.mToastrService.warning((response as any).message)
          this.mBatches = []
        }else{
          this.mBatches = (response as any)
        }
          this.mProgress.set(false)
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message)
        }
        this.mProgress.set(false)
      }
    });
  }

  // onBatchChange
  onBatchChange(item: any, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if(checked) {
      if(!this.mSelectedBatches.some(batch => batch.id === item.id)) {
        this.mSelectedBatches.push(item);
      }
    }else{
      this.mSelectedBatches = this.mSelectedBatches.filter(
        batch => batch.id !== item.id
      );
    }
    // Sum selected weights
    const mTotalWeight = this.mSelectedBatches.reduce(
      (total, batch) => total + Number(batch.input_weight || 0), 0
    );
    this.itemForm.patchValue({
      input_weight: mTotalWeight,
      coffee_form_id: this.mSelectedBatches[0].coffee_form?.id ?? null
    });
    // console.log(this.mSelectedBatches);
  }

  // onMillingConsentChange
  onMillingConsentChange(event:any) {
    if (event.target.value) {
      const file = event.target.files[0]
      this.bulk_milling_consent_file = file
    }
  }

  // onGradeTotalWeightsChange
  onGradeTotalWeightsChange($event: any){
    let mFields = [
      'AA_total_weight',
      'AB_total_weight',
      'PB_total_weight',
      'MH_total_weight',
      'ML_total_weight',
      'NH_total_weight',
      'NL_total_weight',
      'RH_total_weight',
    ];
    const mValues = this.itemForm.getRawValue();
    // console.log(mValues)
    const mTotal = mFields.reduce((total, field) => total + (Number(mValues[field]) || 0), 0);
    this.itemForm.patchValue({
      total_weight_milled: mTotal
    });

    // Set
    let mTotalAAWeight = this.itemForm.get('AA_total_weight').value
    let mTotalABWeight = this.itemForm.get('AB_total_weight').value
    let mTotalPBWeight = this.itemForm.get('PB_total_weight').value
    let mTotalMHWeight = this.itemForm.get('MH_total_weight').value
    let mTotalMLWeight = this.itemForm.get('ML_total_weight').value
    let mTotalNHWeight = this.itemForm.get('NH_total_weight').value
    let mTotalNLWeight = this.itemForm.get('NL_total_weight').value
    let mTotalRHWeight = this.itemForm.get('RH_total_weight').value

    const mTotalWeightMilled = this.itemForm.get('total_weight_milled').value;
    this.itemForm.patchValue({
      // Weights
      AA_percentage_of_total: (mTotalAAWeight/mTotalWeightMilled)*100,
      AB_percentage_of_total: (mTotalABWeight/mTotalWeightMilled)*100,
      PB_percentage_of_total: (mTotalPBWeight/mTotalWeightMilled)*100,
      MH_percentage_of_total: (mTotalMHWeight/mTotalWeightMilled)*100,
      ML_percentage_of_total: (mTotalMLWeight/mTotalWeightMilled)*100,
      NH_percentage_of_total: (mTotalNHWeight/mTotalWeightMilled)*100,
      NL_percentage_of_total: (mTotalNLWeight/mTotalWeightMilled)*100,
      RH_percentage_of_total: (mTotalRHWeight/mTotalWeightMilled)*100,
      total_percentage_of_total_milled: (mTotalWeightMilled/mTotalWeightMilled)*100,
      // Bags
      AA_bags: Math.floor(mTotalAAWeight/60),
      AB_bags: Math.floor(mTotalABWeight/60),
      PB_bags: Math.floor(mTotalPBWeight/60),
      MH_bags: Math.floor(mTotalMHWeight/60),
      ML_bags: Math.floor(mTotalMLWeight/60),
      NH_bags: Math.floor(mTotalNHWeight/60),
      NL_bags: Math.floor(mTotalNLWeight/60),
      RH_bags: Math.floor(mTotalRHWeight/60),
      total_bags_milled: Math.floor(mTotalAAWeight/60)+Math.floor(mTotalABWeight/60)+Math.floor(mTotalPBWeight/60)+Math.floor(mTotalMHWeight/60)+Math.floor(mTotalMLWeight/60)+Math.floor(mTotalNHWeight/60)+Math.floor(mTotalNLWeight/60)+Math.floor(mTotalRHWeight/60),
      // Pockets i.e., RemandersFrom60Bags
      AA_pockets: (mTotalAAWeight%60),
      AB_pockets: (mTotalABWeight%60),
      PB_pockets: (mTotalPBWeight%60),
      MH_pockets: (mTotalMHWeight%60),
      ML_pockets: (mTotalMLWeight%60),
      NH_pockets: (mTotalNHWeight%60),
      NL_pockets: (mTotalNLWeight%60),
      RH_pockets: (mTotalRHWeight%60),
      total_pockets_milled: (mTotalAAWeight%60)+(mTotalABWeight%60)+(mTotalPBWeight%60)+(mTotalMHWeight%60)+(mTotalMLWeight%60)+(mTotalNHWeight%60)+(mTotalNLWeight%60)+(mTotalRHWeight%60),
    });
  }

}


