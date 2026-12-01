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

  mUsers:any
  mFarmers:any
  mPlots:any
  // mCoffeeSpecies:any
  mCoffeeForms:any

  mDeliveries?:any=[]
  mItemForm?:any

  constructor(
    private mCoffeeDeliveryService: CoffeeDeliveryService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private router: Router,
    private fb: FormBuilder
  ) {
    // validation
    this.itemForm = this.fb.group({
      user_id:['', Validators.required],
      farmer_id:['', Validators.required],
      // cooperative_society_id:['', Validators.required],
      // collection_centre_id:['', Validators.required],
      delivery_date:['', Validators.required],
    });

    // mItemForm
    this.mItemForm = this.fb.group({
      plot_id:['', Validators.required],
      coffee_form:['', Validators.required],
      quantity: ['', Validators.required],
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
          this.mUsers = (response as any).data.users
          // this.mFarmers = (response as any).data.growers
          this.mPlots = (response as any).data.plots
          // this.mCoffeeSpecies = (response as any).data.coffee_species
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

  // onDealerChange
  onDealerChange($event: any){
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
  addItem(){
    const newItem = this.mItemForm.value;
    const exists = this.mDeliveries.some((item: any) =>
      item.coffee_form === newItem.coffee_form
    );
    if(!exists) {
      this.mDeliveries.push(newItem)
      this.mItemForm.reset()
    }else {
      this.mToastrService.error(newItem.coffee_form+' already exists')
    }
  }
  // resetForm
  resetForm(){
    this.mItemForm.reset()
  }
  // removeItem
  removeItem(element:any){
    this.mDeliveries.forEach((value:any, index:any)=>{
      if(value===element){
        this.mDeliveries.splice(index, 1)
      }
    });
  }

}



