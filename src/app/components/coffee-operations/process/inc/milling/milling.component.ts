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
  mMillingGrades:any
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
      milled_at:['', Validators.required],
      // milling_grade_id:['', Validators.nullValidator],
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
    this.mCoffeeOperationService.processItem(formValues, this.id).subscribe({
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
          this.mMillingGrades = (response as any).data.milling_grades
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onProcessingMethodChange
  onProcessingMethodChange($event: any){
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

  // onProcessingTypeChange
  onProcessingTypeChange($event: any){
    let mVaue = $event.value
    // Reset
      this.itemForm.patchValue({
        parchment_1: '',
        parchment_2: '',
        parchment_3: '',
        parchment_light: '',
        naturals: '',
        mbuni: '',
        clean_coffee: '',
        total_processed_coffee: '',
    });
  }

  // onGradeChange
  onGradeChange($event: any){
    // Grade fields
    let mGradeFields = [
      'parchment_1',
      'parchment_2',
      'parchment_3',
      'parchment_light',
      'naturals',
      'mbuni',
      'clean_coffee'
    ];
    const mValues = this.itemForm.getRawValue();
    const mTotal = mGradeFields.reduce(
      (total, field) => total + (Number(mValues[field]) || 0),
      0
    );
    this.itemForm.patchValue({
      total_processed_coffee: mTotal
    });
  }

}


