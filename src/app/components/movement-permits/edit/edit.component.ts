import { Component, signal } from '@angular/core';
// import
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AppContextService } from '../../../core/app-context.service';
import { MovementPermitService } from '../../../services/movement-permit.service';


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

  id:any
  item:any = {}

  mIssuingBodies:any
  mMovementPermitTypes:any
  mCoffeeSpecies:any
  mCoffeeForms:any
  mCounties:any

  booking_slip_file:any

  constructor(
    private mMovementPermitService: MovementPermitService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    // validation
    this.itemForm = this.fb.group({
      issuing_body_id: ['', Validators.required],
      type_id: ['', Validators.required],
      county_id: ['', Validators.nullValidator],
      mark: ['', Validators.nullValidator],
      coffee_species_id: ['', Validators.required],
      coffee_form_id: ['', Validators.required],
      number_of_bags: ['', Validators.required],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      distance: ['', Validators.required],
      vehicle_registration_number: ['', Validators.required],
      driver_name: ['', Validators.required],
      driver_id_number: ['', Validators.required],
      booking_slip: ['', Validators.required],
      booking_slip_number: ['', Validators.required],
    });
  }


  ngOnInit(): void {
    // Call
    this.loadUnpaginatedItems()
    this.getItem()
  }

  // getItem
  getItem(): void{
    this.id = this.route.snapshot.paramMap.get('id')
    this.mProgress.set(true);
    this.mMovementPermitService.getOneItem(this.id).subscribe({
      next: (response) => {
        if(response){
          if((response as any).status =='success'){
            this.mToastrService.success((response as any).message)
            this.item = response as any
            const paymentId = (response as any).data.payment?.id
            if(paymentId){
              this.router.navigateByUrl('/payments/show/'+paymentId)
            }else{
              this.router.navigateByUrl('/licenses')
            }
          }else{
            this.mToastrService.warning((response as any).message)
          }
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
    // const item: any = {
    //   ...formValues,
    //   id: this.item.id,
    // }
    let formData:any = new FormData()
    // formData.append('id', this.item.id)
    formData.append('issuing_body_id', formValues.issuing_body_id)
    formData.append('type_id', formValues.type_id)
    formData.append('county_id', formValues.county_id)
    formData.append('mark', formValues.mark)
    formData.append('coffee_species_id', formValues.coffee_species_id)
    formData.append('coffee_form_id', formValues.coffee_form_id)
    formData.append('number_of_bags', formValues.number_of_bags)
    formData.append('origin', formValues.origin)
    formData.append('destination', formValues.destination)
    formData.append('distance', formValues.distance)
    formData.append('vehicle_registration_number', formValues.vehicle_registration_number)
    formData.append('driver_name', formValues.driver_name)
    formData.append('driver_id_number', formValues.driver_id_number)
    formData.append('booking_slip', this.booking_slip_file, this.booking_slip_file.name)
    // if(this.booking_slip_file) {
    //   formData.append('booking_slip', this.booking_slip_file)
    // }else {
    //   formData.append('booking_slip', '')
    // }
    formData.append('booking_slip_number', formValues.booking_slip_number)
    formData.append('_method', 'PUT')

    this.mProgress.set(true);
    this.mMovementPermitService.updateItem(formData, this.item.id).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          // this.router.navigateByUrl('/movement-permits')
            const payment = (response as any).data.payment
            if(!payment){
              this.router.navigateByUrl('/movement-permits')
            }else{
              this.router.navigateByUrl('/payments/show/'+payment.id)
            }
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
    this.mMovementPermitService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mIssuingBodies = (response as any).data.issuing_bodies
          this.mMovementPermitTypes = (response as any).data.movement_permit_types
          this.mCoffeeSpecies = (response as any).data.coffee_species
          this.mCoffeeForms = (response as any).data.coffee_forms
          this.mCounties = (response as any).data.counties
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onIssuingBodyChange
  onIssuingBodyChange($event: any){
    let id = $event.value
    this.mProgress.set(true)
    this.mMovementPermitService.filterPermitTypes(id).subscribe({
      next: (response) => {
        if(response){
          this.mMovementPermitTypes = response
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

  // onBookingSlipChange
  onBookingSlipChange(event:any) {
    if (event.target.value) {
      const file = event.target.files[0]
      this.booking_slip_file = file
    }
  }

}
