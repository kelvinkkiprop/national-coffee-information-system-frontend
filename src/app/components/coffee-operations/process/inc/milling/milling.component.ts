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
      // Grade
      AA_weight:['', Validators.required],
      AB_weight:['', Validators.required],
      MH_weight:['', Validators.required],
      ML_weight:['', Validators.required],
      NH_weight:['', Validators.required],
      NL_weight:['', Validators.required],
      RH_weight:['', Validators.required],
      total_milled_weight:['', Validators.required],
      // Bags
      AA_bags:['', Validators.required],
      AB_bags:['', Validators.required],
      MH_bags:['', Validators.required],
      ML_bags:['', Validators.required],
      NH_bags:['', Validators.required],
      NL_bags:['', Validators.required],
      RH_bags:['', Validators.required],
      total_milled_bags:['', Validators.required],
      // pockets
      AA_pockets:['', Validators.required],
      AB_pockets:['', Validators.required],
      MH_pockets:['', Validators.required],
      ML_pockets:['', Validators.required],
      NH_pockets:['', Validators.required],
      NL_pockets:['', Validators.required],
      RH_pockets:['', Validators.required],
      total_milled_pockets:['', Validators.required],
      // Totals
      AA_total:['', Validators.required],
      AB_total:['', Validators.required],
      MH_total:['', Validators.required],
      ML_total:['', Validators.required],
      NH_total:['', Validators.required],
      NL_total:['', Validators.required],
      RH_total:['', Validators.required],
      grade_total_milled:['', Validators.required],
      // PercentageOfTotals
      AA_percentage_of_total:['', Validators.required],
      AB_percentage_of_total:['', Validators.required],
      MH_percentage_of_total:['', Validators.required],
      ML_percentage_of_total:['', Validators.required],
      NH_percentage_of_total:['', Validators.required],
      NL_percentage_of_total:['', Validators.required],
      RH_percentage_of_total:['', Validators.required],
      grade_percentage_of_total_milled:['', Validators.required],
      // PercentageOfTotals
      AA_class:['', Validators.required],
      AB_class:['', Validators.required],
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

  // onGradeChange
  onGradeChange($event: any){
    let mFields = [
      'AA_weight',
      'AB_weight',
      'MH_weight',
      'ML_weight',
      'NH_weight',
      'NL_weight',
      'RH_weight',
    ];
    const mValues = this.itemForm.getRawValue();
    const mTotal = mFields.reduce((total, field) => total + (Number(mValues[field]) || 0), 0);
    this.itemForm.patchValue({
      total_milled_weight: mTotal
    });
  }

  // onBagChange
  onBagChange($event: any){
    let mFields = [
      'AA_bags',
      'AB_bags',
      'MH_bags',
      'ML_bags',
      'NH_bags',
      'NL_bags',
      'RH_bags',
    ];
    const mValues = this.itemForm.getRawValue();
    const mTotal = mFields.reduce((total, field) => total + (Number(mValues[field]) || 0), 0);
    this.itemForm.patchValue({
      total_milled_bags: mTotal
    });
  }

  // onPocketChange
  onPocketChange($event: any){
    let mFields = [
      'AA_pockets',
      'AB_pockets',
      'MH_pockets',
      'ML_pockets',
      'NH_pockets',
      'NL_pockets',
      'RH_pockets',
    ];
    const mValues = this.itemForm.getRawValue();
    const mTotal = mFields.reduce((total, field) => total + (Number(mValues[field]) || 0), 0);
    this.itemForm.patchValue({
      total_milled_pockets: mTotal
    });
  }

  // onTotalsChange
  onTotalsChange($event: any){
    let mFields = [
      'AA_total',
      'AB_total',
      'MH_total',
      'ML_total',
      'NH_total',
      'NL_total',
      'RH_total',
    ];
    const mValues = this.itemForm.getRawValue();
    const mTotal = mFields.reduce((total, field) => total + (Number(mValues[field]) || 0), 0);
    this.itemForm.patchValue({
      grade_total_milled: mTotal
    });

    // Set
    let mTotalAA = this.itemForm.get('AA_total').value
    let mTotalAB = this.itemForm.get('AB_total').value
    let mTotalMH = this.itemForm.get('MH_total').value
    let mTotalML = this.itemForm.get('ML_total').value
    let mTotalNH = this.itemForm.get('NH_total').value
    let mTotalNL = this.itemForm.get('NL_total').value
    let mTotalRH = this.itemForm.get('RH_total').value

    const mMilledTotal = this.itemForm.get('grade_total_milled').value;
    this.itemForm.patchValue({
      AA_percentage_of_total: (mTotalAA/mMilledTotal)*100,
      AB_percentage_of_total: (mTotalAB/mMilledTotal)*100,
      MH_percentage_of_total: (mTotalMH/mMilledTotal)*100,
      ML_percentage_of_total: (mTotalML/mMilledTotal)*100,
      NH_percentage_of_total: (mTotalNH/mMilledTotal)*100,
      NL_percentage_of_total: (mTotalNL/mMilledTotal)*100,
      RH_percentage_of_total: (mTotalRH/mMilledTotal)*100,
      grade_percentage_of_total_milled: (mMilledTotal/mMilledTotal)*100,
    });
  }

}


