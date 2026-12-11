import { Component, signal } from '@angular/core';
// Import
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { DashboardService } from '../../../services/dashboard.service';
import { AppContextService } from '../../../core/app-context.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-index',
  // imports: [],
  standalone: false,
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss',
})
export class IndexComponent {

  // variables
  mUsers:any
  mLicenses:any
  mMovementPermits:any
  mRevenues:any
  mRecentUsers?:any[] = []

  myLicenses:any
  myMovementPermits:any
  myPayments:any
  myExams:any
  myRecentMovementPermits?:any[] = []

  mTotalPlots:any
  mTotalFarmers:any
  mTotalDeliveries:any
  mTotalDealers:any
  mTotalFactories:any

  mCurrentUser:any
  mProgress = signal(false)

  constructor(
    private mDownloadService: DashboardService,
    private mAuthService: AuthService,
    public mToastrService: ToastrService,
    public mAppContextService: AppContextService,
  ) { }

  ngOnInit(): void {
    // Call
    this.index();
    // set
    this.mCurrentUser = this.mAuthService?.currentUser
  }

  // index
  index(){
    this.mProgress.set(true);
    this.mDownloadService.allItems().subscribe({
      next: (response) => {
          // console.log(response)
        if(response){
          this.mUsers = (response as any).data.users
          this.mLicenses = (response as any).data.licenses
          this.mMovementPermits = (response as any).data.movement_permits
          this.mRevenues = (response as any).data.revenues
          this.mRecentUsers = (response as any).data.recent_users

          this.myLicenses = (response as any).data.my_licenses
          this.myMovementPermits = (response as any).data.my_movement_permits
          this.myPayments = (response as any).data.my_payments
          this.myExams = (response as any).data.my_exams
          this.myRecentMovementPermits = (response as any).data.my_recent_movement_permits

          this.mTotalPlots = (response as any).data.total_plots
          this.mTotalFarmers = (response as any).data.total_farmers
          this.mTotalDeliveries = (response as any).data.total_deliveries
          this.mTotalDealers = (response as any).data.total_dealers
          this.mTotalFactories = (response as any).data.total_factories
        }
        this.mProgress.set(false);
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message);
        }
        this.mProgress.set(false);
      }
    });
  }


  // getDate
  getDate(){
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return today.toLocaleDateString('en-US', options)
  }

}
