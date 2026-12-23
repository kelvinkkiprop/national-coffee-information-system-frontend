import { Component, signal } from '@angular/core';
// import
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AppContextService } from '../../../core/app-context.service';
import { TraceabilityService } from '../../../services/traceability.service';


@Component({
  selector: 'app-create',
  // imports: [],
  standalone: false,
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  mGrowers:any
  mOperationStages:any
  mFactories:any
  mDeliveries:any
  mBatches:any

  mSelectedDeliveries:any[] = []
  mSelectedBatches:any[] = []

  constructor(
    private mTraceabilityService: TraceabilityService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private router: Router,
    private fb: FormBuilder
  ) {
    // validation
    this.itemForm = this.fb.group({
      grower_id:['', Validators.required],
      factory_id:['', Validators.required],
      aggregation_type_id:['', Validators.required],
      deliveries: [[]],
      batches: [[]],
      coffee_form_id:['', Validators.nullValidator],
      coffee_species_id:['', Validators.nullValidator],
      input_weight:['', Validators.required],
    });
  }


  ngOnInit(): void {
    // Call
    this.loadUnpaginatedItems()
  }

  // onSubmit
  onSubmit(formValues: any){
    this.mProgress.set(true)
    // Patch
    formValues.deliveries = this.mSelectedDeliveries
    formValues.batches = this.mSelectedBatches
    this.mTraceabilityService.createItem(formValues).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          this.router.navigateByUrl('/traceabilities')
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
    this.mTraceabilityService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mGrowers = (response as any).data.growers
          // this.mOperationStages = (response as any).data.operation_stages
          // // this.mOperationPhases = (response as any).data.operation_phases
          // this.mDeliveries = (response as any).data.coffee_deliveries
          // // this.mBatches = (response as any).data.coffee_batches
          // this.mProcessingMethods = (response as any).data.processing_methods
          // this.mCoffeeMillers = (response as any).data.coffee_millers
          // this.mWarehouses = (response as any).data.warehouses
          // this.mMillMovementPermits = (response as any).data.mill_movement_permits
          // this.mWarehouseMovementPermits = (response as any).data.warehouse_movement_permits
          // this.mTradingMethods = (response as any).data.coffee_trading_methods
          // this.mBuyers = (response as any).data.buyers
          // this.mTradingMovementPermits = (response as any).data.trading_movement_permits
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onGrowerChange
  onGrowerChange(id:any){
    // console.log(item)
    this.mProgress.set(true)
    this.mTraceabilityService.filterFactories(id).subscribe({
      next: (response) => {
        if(response){
          this.mFactories = (response as any).data.factories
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

  // onFactoryAggregationChange
  onFactoryAggregationChange(factory_id:any, aggregation_type_id:any){
    if(factory_id=='' || aggregation_type_id==''){
      return
    }
    const item: any = {
      factory_id: factory_id,
      aggregation_type_id: aggregation_type_id,
    }
    // console.log(item)
    this.mProgress.set(true)
    this.mTraceabilityService.filterDeliveriesAndBatches(item).subscribe({
      next: (response) => {
        if(response){
          this.mDeliveries = (response as any).data.coffee_deliveries
          this.mBatches = (response as any).data.coffee_batches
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

  // onDeliveryChange
  onDeliveryChange(element: any, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked
    // console.log(element);
    if(checked) {
      // Ensure all selected deliveries have the same coffee form
      const mDifferentForm = this.mSelectedDeliveries.some(item =>
        String(item.coffee_form_id)!==String(element.coffee_form_id)
      );
      if(mDifferentForm){
        this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedDeliveries[0].coffee_form?.name}`);
        (event.target as HTMLInputElement).checked = false
        return;
      }
      const mDifferentSpecies=this.mSelectedDeliveries.some(item =>
        String(item.coffee_species_id)!==String(element.coffee_species_id)
      );
      if(mDifferentSpecies){
        this.mToastrService.warning(`Select deliveries of the same species i.e., ${this.mSelectedDeliveries[0].coffee_species?.name}`);
        (event.target as HTMLInputElement).checked = false
        return;
      }
      // Push entire object
      if(!this.mSelectedDeliveries.some(item => item.id === element.id)){
        this.mSelectedDeliveries.push(element)
      }
    }else{
      // Remove object by ID
      this.mSelectedDeliveries = this.mSelectedDeliveries.filter(
        item => item.id !== element.id
      );
    }

    // Patch selected delivery IDs into the form
    this.itemForm.patchValue({
      delivery_id: this.mSelectedDeliveries.map(item => item.id),
      coffee_form_id: this.mSelectedDeliveries[0].coffee_form?.id,
      coffee_species_id: this.mSelectedDeliveries[0].coffee_species.id
    });
    // Sum selected delivery weights
    let mTotalWeight = this.mSelectedDeliveries.reduce((total, item) => total+Number(item.weight || 0),0)
    this.itemForm.patchValue({
      input_weight: mTotalWeight
    });
  }

  // // onBatchChange
  // onBatchChange(item: any, event: Event): void {
  //   const checked = (event.target as HTMLInputElement).checked;
  //   if(checked) {
  //     if(!this.mSelectedBatches.some(batch => batch.id === item.id)) {
  //       this.mSelectedBatches.push(item);
  //     }
  //   }else{
  //     this.mSelectedBatches = this.mSelectedBatches.filter(
  //       batch => batch.id !== item.id
  //     );
  //   }
  //   // Sum selected weights
  //   const mTotalWeight = this.mSelectedBatches.reduce(
  //     (total, batch) => total + Number(batch.input_weight || 0), 0
  //   );
  //   this.itemForm.patchValue({
  //     input_weight: mTotalWeight,
  //     coffee_form_id: this.mSelectedBatches[0].coffee_form?.id ?? null
  //   });
  //   // console.log(this.mSelectedBatches);
  // }


  // onBatchChange
  onBatchChange(element: any, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked
    // console.log(element);
    if(checked){
      // Ensure all selected deliveries have the same coffee form
      const mDifferentForm = this.mSelectedBatches.some(item =>
        String(item.coffee_form_id) !== String(element.coffee_form_id)
      );
      if(mDifferentForm){
        this.mToastrService.warning(`Select deliveries with the same form i.e., ${this.mSelectedBatches[0].coffee_form?.name}`);
        (event.target as HTMLInputElement).checked = false
        return;
      }
      const mDifferentSpecies=this.mSelectedBatches.some(item =>
        String(item.coffee_species_id)!==String(element.coffee_species_id)
      );
      if(mDifferentSpecies){
        this.mToastrService.warning(`Select deliveries of the same species i.e., ${this.mSelectedBatches[0].coffee_species?.name}`);
        (event.target as HTMLInputElement).checked = false
        return;
      }
      // Push entire object
      if(!this.mSelectedBatches.some(item => item.id === element.id)){
        this.mSelectedBatches.push(element)
      }
    }else{
      // Remove object by ID
      this.mSelectedBatches = this.mSelectedBatches.filter(
        item => item.id !== element.id
      );
    }

    // Patch selected delivery IDs into the form
    this.itemForm.patchValue({
      batch_id: this.mSelectedBatches.map(item => item.id),
      coffee_species_id: this.mSelectedBatches[0].coffee_species.id,
      coffee_form_id: this.mSelectedBatches[0].coffee_form?.id
    });
    // Sum selected delivery weights
    let mTotalWeight = this.mSelectedBatches.reduce((total, item) => total+Number(item.input_weight || 0),0)
    this.itemForm.patchValue({
      input_weight: mTotalWeight
    });
  }

}



