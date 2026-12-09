import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CardModule, FormModule, GridModule, PaginationModule, TableModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { ProgressModule } from '../progress/progress.module';
import { IndexComponent } from './index/index.component';
import { CreateComponent } from './create/create.component';
import { EditComponent } from './edit/edit.component';
import { ShowComponent } from './show/show.component';
import { CoffeeOperationRoutingModule } from './coffee-operation-routing.module';
import { ProcessComponent } from './process/process.component';
import { AggregationComponent } from './process/inc/aggregation/aggregation.component';
import { MillingComponent } from './process/inc/milling/milling.component';
import { ProcessingComponent } from './process/inc/processing/processing.component';
import { WarehousingComponent } from './process/inc/warehousing/warehousing.component';
import { DispatchingComponent } from './process/inc/dispatching/dispatching.component';



@NgModule({
  declarations: [
    IndexComponent,
    CreateComponent,
    EditComponent,
    ShowComponent,
    // Add
    AggregationComponent,
    ProcessComponent,
    MillingComponent,
    ProcessingComponent,
    WarehousingComponent,
    DispatchingComponent,
  ],
  imports: [
    CommonModule,

    // import
    CoffeeOperationRoutingModule,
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
export class CoffeeOperationModule { }
