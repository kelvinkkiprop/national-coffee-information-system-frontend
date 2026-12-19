import { Component, signal } from '@angular/core';
// import
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AppContextService } from '../../../core/app-context.service';
import { CoffeeDeliveryService } from '../../../services/coffee-delivery.service';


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
  mFactories:any
  mFarmers:any
  mPlots:any
  mCoffeeSpecies:any
  mCoffeeForms:any

  mDeliveries?:any=[]
  mItemForm?:any
  mEditingItem?:any

  constructor(
    private mCoffeeDeliveryService: CoffeeDeliveryService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private router: Router,
    private fb: FormBuilder
  ) {
    // validation
    this.itemForm = this.fb.group({
      grower_id:['', Validators.required],
      factory_id:['', Validators.required],
      farmer_id:['', Validators.required],
      delivery_date:['', Validators.required],
    });

    // mItemForm
    this.mItemForm = this.fb.group({
      plot_id:['', Validators.required],
      coffee_species:['', Validators.required],
      coffee_form:['', Validators.required],
      weight: ['', Validators.required],
    });
  }


  ngOnInit(): void {
    // Call
    this.loadUnpaginatedItems()
  }

  // onSubmit
  onSubmit(formValues: any){
    const mDeliveriesJsonArrayItems = JSON.stringify(Object.assign({}, this.mDeliveries))
    formValues.deliveries = mDeliveriesJsonArrayItems
    this.mProgress.set(true)
    this.mCoffeeDeliveryService.createItem(formValues).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          this.router.navigateByUrl('/coffee-deliveries')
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
    this.mCoffeeDeliveryService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mGrowers = (response as any).data.growers
          // this.mFactories = (response as any).data.factories
          this.mPlots = (response as any).data.plots
          this.mCoffeeSpecies = (response as any).data.coffee_species
          this.mCoffeeForms = (response as any).data.coffee_forms
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onFarmerChange
  onFarmerChange($event: any){
    let id = $event.value
    this.mProgress.set(true)
    this.mCoffeeDeliveryService.filterFarmerPlots(id).subscribe({
      next: (response) => {
        if(response){
          this.mPlots = response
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

  // onGrowerChange
  onGrowerChange($event: any){
    let id = $event.value
    this.mProgress.set(true)
    this.mCoffeeDeliveryService.filterFactories(id).subscribe({
      next: (response) => {
        if(response){
          this.mFactories = response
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

  // onFactoryChange
  onFactoryChange($event: any){
    let id = $event.value
    this.mProgress.set(true)
    this.mCoffeeDeliveryService.filterFarmers(id).subscribe({
      next: (response) => {
        if(response){
          this.mFarmers = response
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

  // addItem
  addItem() {
    const newItem = this.mItemForm.value;
    const exists = this.mDeliveries.some((item: any) =>
      // item !== this.mEditingItem && item.coffee_form === newItem.coffee_form
      item !== this.mEditingItem && (item.coffee_form === newItem.coffee_form && item.plot_id === newItem.plot_id)
    );
    if(exists){
      this.mToastrService.warning(newItem.coffee_form + ' already exists')
      return
    }
    if(this.mEditingItem) {
      Object.assign(this.mEditingItem, newItem)
      this.mEditingItem = null
      // this.mToastrService.warning(newItem.coffee_form + ' updated')
    }else{
      this.mDeliveries.push(newItem)
      // this.mToastrService.success(newItem.coffee_form + ' added')
    }
    this.mItemForm.reset()
  }
  // resetForm
  resetForm(){
    this.mItemForm.reset()
  }
  // editItem
  editItem(element: any) {
    this.mEditingItem = element
    this.mItemForm.patchValue({
      plot_id: element.plot_id,
      coffee_form: element.coffee_form,
      weight: element.weight
    });
  }
  // removeItem
  removeItem(element:any){
    this.mDeliveries.forEach((value:any, index:any)=>{
      if(value===element){
        this.mDeliveries.splice(index, 1)
        // this.mToastrService.error(element.coffee_form + ' removed')
      }
    });
  }

}



