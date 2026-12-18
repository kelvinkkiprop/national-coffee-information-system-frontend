import { Component, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { TraceabilityService } from '../../../../../services/traceability.service';

@Component({
  selector: 'app-warehousing-scheduling',
  // imports: [],
  standalone: false,
  templateUrl: './warehousing-scheduling.component.html',
  styleUrl: './warehousing-scheduling.component.scss',
})
export class WarehousingSchedulingComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  item:any ={}
  id:any

  mWarehouses:any
  mMovementPermits:any

  constructor(
    private mTraceabilityService: TraceabilityService,
    private mToastrService: ToastrService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
  ) {
    // validation
    this.itemForm = this.fb.group({
      warehouse_id:['', Validators.required],
      warehouse_movement_permit_id:['', Validators.required],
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
    this.mTraceabilityService.warehousingSchedulingItem(formValues, this.id).subscribe({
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
          this.mWarehouses = (response as any).data.warehouses
          this.mMovementPermits = (response as any).data.warehouse_movement_permits
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

}

