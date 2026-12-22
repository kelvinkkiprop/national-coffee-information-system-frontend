import { Component, Input, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { HomeService } from '../../../services/home.service';
import { TraceabilityService } from '../../../services/traceability.service';

@Component({
  selector: 'app-index',
  // imports: [],
  standalone: false,
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss',
})
export class IndexComponent {

  // variables
  mProgress = signal(false)
  item:any

  @Input() mValue = 1000
  @Input() mDuration = 2000
  mTotalFarmers = 0
  mTotalPlots = 0
  mTotalDealers = 0

  traceability_mark_or_outturn_number:any
  itemForm:any

  constructor(
    // private mTraceabilityService: CoffeeOperationService,
    private mTraceabilityService: TraceabilityService,
    private mHomeService: HomeService,
    public mToastrService: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // validation
    this.traceability_mark_or_outturn_number = new FormControl('', Validators.required)
    this.itemForm = new FormGroup({
      traceability_mark_or_outturn_number: this.traceability_mark_or_outturn_number,
    })
    // call
    this.index()
  }

  // index
  index(){
    this.mProgress.set(true)
    this.mHomeService.allItems().subscribe({
      next: (response) => {
        if(response){
          this.mTotalFarmers = (response as any).data.total_farmers
          this.mTotalPlots = (response as any).data.total_plots
          this.mTotalDealers = (response as any).data.total_dealers
          // call
          this.onAnimateCount()
        }
        this.mProgress.set(false)
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message)
        }
        this.mProgress.set(false)
      }
    })

  }

  // onChange
  onSearch(formValues: any){
    this.mProgress.set(true)
    this.mTraceabilityService.traceItem(formValues).subscribe({
      next: (response) => {
        if(response){
          if((response as any).status === 'success'){
            this.item = (response as any).data
            this.mToastrService.success((response as any).message)
            // this.router.navigateByUrl(`/home/details/trace/${encodeURIComponent(formValues.traceability_mark_or_outturn_number)}`)
            const mTraceabilityMarkOrOutturnNumber = encodeURIComponent(formValues.traceability_mark_or_outturn_number).replace(/\(/g, '%28').replace(/\)/g, '%29')
            this.router.navigateByUrl(`/home/details/trace/${mTraceabilityMarkOrOutturnNumber}`)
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
    })
  }

  // onAnimateCount
  onAnimateCount(): void {
    // set
    const mTotalFarmersStart = 0
    const mTotalFarmersEnd = Number(this.mTotalFarmers)
    const mTotalPlotsStart = 0
    const mTotalPlotsEnd = Number(this.mTotalPlots)
    const mTotalDealersStart = 0
    const mTotalDealersEnd = Number(this.mTotalDealers)

    const mStartTime = performance.now()
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
    const update = (mCurrentTime: number) => {
      const elapsed = mCurrentTime-mStartTime;
      const progress = Math.min(elapsed/this.mDuration, 1)
      this.mTotalFarmers = Math.round(mTotalFarmersStart+(mTotalFarmersEnd)*easeOut(progress))
      this.mTotalPlots = Math.round(mTotalPlotsStart+(mTotalPlotsEnd)*easeOut(progress))
      this.mTotalDealers = Math.round(mTotalDealersStart+(mTotalDealersEnd)*easeOut(progress))
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    requestAnimationFrame(update);
  }

}
