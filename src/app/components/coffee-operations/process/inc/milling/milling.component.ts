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

  mMillingTypes:any
  mTotals:any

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
      milling_type_id:['', Validators.required],
      outturn_number:['', Validators.required],
      bulk_outturn_number:['', Validators.nullValidator],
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
      // pockets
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
      AA_class:['', Validators.required],
      AB_class:['', Validators.required],
      PB_class:['', Validators.required],
      MH_class:['', Validators.required],
      ML_class:['', Validators.required],
      NH_class:['', Validators.required],
      NL_class:['', Validators.required],
      RH_class:['', Validators.required],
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
    this.mProgress.set(true)
    this.mCoffeeOperationService.millingItem(formValues, this.id).subscribe({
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
          this.mMillingTypes = (response as any).data.milling_types
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onMillingTypeChange
  onMillingTypeChange($event: any){
    let id = $event.value
    this.mProgress.set(true)
    this.mCoffeeOperationService.filterProcessingMethodTypes(id).subscribe({
      next: (response) => {
        if(response){
          // this.mProcessingTypes = (response as any)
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


