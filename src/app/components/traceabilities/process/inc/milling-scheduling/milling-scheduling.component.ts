import { Component, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { TraceabilityService } from '../../../../../services/traceability.service';

@Component({
  selector: 'app-milling-scheduling',
  // imports: [],
  standalone: false,
  templateUrl: './milling-scheduling.component.html',
  styleUrl: './milling-scheduling.component.scss',
})
export class MillingSchedulingComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  item:any ={}
  id:any

  mMillers:any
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
      miller_id:['', Validators.required],
      mill_movement_permit_id:['', Validators.required],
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
    this.mTraceabilityService.millingSchedulingItem(formValues, this.id).subscribe({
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
          this.mMillers = (response as any).data.coffee_millers
          this.mMovementPermits = (response as any).data.mill_movement_permits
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

