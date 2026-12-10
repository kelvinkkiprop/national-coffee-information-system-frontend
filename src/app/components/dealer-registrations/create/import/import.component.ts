import { Component, signal } from '@angular/core';
// import
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { DealerRegistrationService } from '../../../../services/dealer-registration.service';


@Component({
  selector: 'app-import',
  // imports: [],
  standalone: false,
  templateUrl: './import.component.html',
  styleUrl: './import.component.scss',
})
export class ImportComponent {

  // variables
  itemForm:any
  mProgress = signal(false)

  mDealershipCategories:any
  attachment_file:any

  constructor(
    private mDealerRegistrationService: DealerRegistrationService,
    private mToastrService: ToastrService,
    private router: Router,
    private fb: FormBuilder
  ) {
    // validation
    this.itemForm = this.fb.group({
      dealership_category_id: ['', Validators.required],
      attachment: ['', Validators.required],
    });
    // call
    this.loadUnpaginatedItems()
  }

  // onSubmit
  onSubmit(formValues: any){
    let formData:any = new FormData()
    formData.append('dealership_category_id', formValues.dealership_category_id)
    formData.append('attachment', this.attachment_file, this.attachment_file.name)
    formData.append('_method', 'POST')

    this.mProgress.set(true)
    this.mDealerRegistrationService.importRegisteredDealersItem(formData).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          this.router.navigateByUrl('/dealer-registrations')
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
    this.mDealerRegistrationService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mDealershipCategories = (response as any).data.dealership_categories
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // onAttachmentChange
  onAttachmentChange(event:any) {
    if (event.target.value) {
      const attachment = event.target.files[0]
      this.attachment_file = attachment
      console.log(this.attachment_file)
    }
  }

}
