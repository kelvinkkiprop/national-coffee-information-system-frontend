import { Component, signal } from '@angular/core';
// import
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import swal from 'sweetalert2';
import { AppContextService } from '../../../core/app-context.service';
import { MovementPermitService } from '../../../services/movement-permit.service';


@Component({
  selector: 'app-index',
  // imports: [],
  standalone: false,
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss',
})
export class IndexComponent {

  // variables
  mMovementPermits: any = {}
  links:any= []
  mPageFrom: any

  mProgress = signal(false)

  search_term:any
  itemForm:any

  constructor(
    private mMovementPermitService: MovementPermitService,
    public mToastrService: ToastrService,
    public mAppContextService: AppContextService
  ) { }

  ngOnInit(): void {
    // Call
    this.index()

    // validation
    this.search_term = new FormControl('', Validators.required)
    this.itemForm = new FormGroup({
      search_term: this.search_term,
    })

  }

  // index
  index(){
    this.mProgress.set(true)
    this.mMovementPermitService.allItems().subscribe({
      next: (response) => {
        if(response){
          this.mPageFrom = (response as any).from
          this.mMovementPermits = (response as any).data
          this.links = (response as any).links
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

  //onChangePage
  onChangePage(item:any){

    this.mProgress.set(true)
    this.mMovementPermitService.paginateItems(item).subscribe({
      next: (response) => {
        if(response){
          this.mPageFrom = (response as any).from
          this.mMovementPermits = (response as any).data
          this.links = (response as any).links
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

 // onDelete
  onDelete(item:any){
    const swalWithBootstrapButtons = swal.mixin({
      customClass: {
        cancelButton: 'btn btn-dark',
        confirmButton: 'btn btn-danger ms-2'
      },
      buttonsStyling: false
    })

    // Show
    // swal.fire({
    swalWithBootstrapButtons.fire({
      title: 'Remove "'+item.application_number+'"?',
      text: "You won't be able to revert this!",
      icon: 'error',
      showCancelButton: true,
      reverseButtons: true,
      cancelButtonText: 'Cancel',
      confirmButtonText: 'Delete',
      // confirmButtonColor: '#e3342f',
      // cancelButtonColor: '#3490dc'
      }).then((result) => {
          //Delete
          if (result.isConfirmed) {
            this.mProgress.set(true)
            this.mMovementPermitService.deleteItem(item).subscribe({
              next: (response) => {
                if(response){
                  // console.log(response)
                  this.mMovementPermits = this.mMovementPermits.filter((items: { id: any })=>items.id !== item.id)
                  this.mToastrService.warning((response as any).message)
                  this.mProgress.set(false)
                }
              },
              error: (error) => {
                // console.log(error)
                if(error.error.message){
                  this.mToastrService.warning(error.error.message)
                }
                this.mProgress.set(false)
              }
            })

        }
      })

  }

  // onSubmit
  onSubmit(formValues: any){
    this.mProgress.set(true)
    this.mMovementPermitService.searchItems(formValues).subscribe({
      next: (response) => {
        if(response){
          this.mMovementPermits = (response as any).salutations
          this.mToastrService.success((response as any).message)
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

  // onSearch
  onSearch(formValues: any){
    this.mProgress.set(true)
    this.mMovementPermitService.searchItems(formValues).subscribe({
      next: (response) => {
        if(response){
          this.mMovementPermits = (response as any).data
          this.mToastrService.success((response as any).message)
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


  // onDownloadPermit
  onDownloadPermit(item: any){
    this.mProgress.set(true);
    this.mMovementPermitService.onDownloadPermit(item).subscribe({
      next: (response) => {
        if(response){
          this.mToastrService.success((response as any).message)
          const file = response;
          var fileURL = URL.createObjectURL(file)
          window.open(fileURL, "_blank")
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.error(error.error.message)
        }
        this.mProgress.set(false)
      }
    });
  }

}
