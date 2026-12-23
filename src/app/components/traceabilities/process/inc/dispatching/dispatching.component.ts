import { Component, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { TraceabilityService } from '../../../../../services/traceability.service';


@Component({
  selector: 'app-dispatching',
  // imports: [],
  standalone: false,
  templateUrl: './dispatching.component.html',
  styleUrl: './dispatching.component.scss',
})
export class DispatchingComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  item:any ={}
  id:any

  mTradingMethods:any
  mMarketDestinations:any
  mBuyers:any
  mTradingMovementPermits:any

  constructor(
    private mTraceabilityService: TraceabilityService,
    private mToastrService: ToastrService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    // validation
    this.itemForm = this.fb.group({
      trading_method_id:['', Validators.required],
      market_destination_id:['', Validators.required],
      buyer_id:['', Validators.nullValidator],
      trading_movement_permit_id:['', Validators.required],
      dispatched_at:['', Validators.required],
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
    this.mTraceabilityService.getOneItem(this.id).subscribe({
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
    this.mTraceabilityService.dispatchingItem(formValues, this.id).subscribe({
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
          this.mTradingMethods = (response as any).data.coffee_trading_methods
          this.mBuyers = (response as any).data.buyers
          this.mTradingMovementPermits = (response as any).data.trading_movement_permits
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onTradingMethodChange
  onTradingMethodChange($event:any){
    let id = $event.value
    console.log(id)
    this.mProgress.set(true)
    this.mTraceabilityService.filterMarketDestinations(id).subscribe({
      next: (response) => {
        if(response){
          this.mMarketDestinations = (response as any)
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

