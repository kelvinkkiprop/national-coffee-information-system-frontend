import { Component, signal } from '@angular/core';
// import
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AppContextService } from '../../../core/app-context.service';
import { Role } from '../../../interfaces/role';
import { CoffeeDeliveryService } from '../../../services/coffee-delivery.service';

@Component({
  selector: 'app-edit',
  // imports: [],
  standalone: false,
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
})
export class EditComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  mGrowers:any
  mFactories:any
  mFarmers:any
  mPlots:any
  mCoffeeSpecies:any
  mCoffeeForms:any

  id:any
  item:any = {}

  constructor(
    private mCoffeeDeliveryService: CoffeeDeliveryService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    // validation
    this.itemForm = this.fb.group({
      grower_id:['', Validators.required],
      factory_id:['', Validators.required],
      farmer_id:['', Validators.required],
      plot_id:['', Validators.required],
      coffee_species_id:['', Validators.required],
      coffee_form_id:['', Validators.required],
      weight: ['', Validators.required],
      delivery_date:['', Validators.required],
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
    this.mCoffeeDeliveryService.getOneItem(this.id).subscribe({
      next: (response) => {
        if(response){
          this.item = response as any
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

  // onSubmit
  onSubmit(formValues: any){
    const item: any = {
      ...formValues,
      id: this.item.id,
    }
    this.mProgress.set(true);
    this.mCoffeeDeliveryService.updateItem(item).subscribe({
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
          this.mFactories = (response as any).data.factories
          // this.mPlots = (response as any).data.plots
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

}
