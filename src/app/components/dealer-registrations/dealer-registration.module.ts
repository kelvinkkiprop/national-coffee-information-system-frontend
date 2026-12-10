import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CardModule, FormModule, GridModule, PaginationModule, TableModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { ProgressModule } from '../progress/progress.module';
import { CreateComponent } from './create/create.component';
import { DealerRegistrationRoutingModule } from './dealer-registration-routing.module';
import { EditComponent } from './edit/edit.component';
import { IndexComponent } from './index/index.component';
import { ReviewComponent } from './process/inc/review/review.component';
import { ProcessComponent } from './process/process.component';
import { ShowComponent } from './show/show.component';
import { ImportComponent } from './create/import/import.component';



@NgModule({
  declarations: [
    IndexComponent,
    CreateComponent,
    EditComponent,
    ShowComponent,

    // Add
    ImportComponent,
    ProcessComponent,
    ReviewComponent,
  ],
  imports: [
    CommonModule,

    // import
    DealerRegistrationRoutingModule,
    ProgressModule,

    // add
    ButtonModule,
    CardModule,
    FormModule,
    GridModule,
    PaginationModule,
    TableModule,
    ReactiveFormsModule,
    IconModule,
  ]
})
export class DealerRegistrationModule { }
