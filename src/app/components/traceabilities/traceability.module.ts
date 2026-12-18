import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CardModule, FormModule, GridModule, PaginationModule, TableModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { ProgressModule } from '../progress/progress.module';
import { CreateComponent } from './create/create.component';
import { EditComponent } from './edit/edit.component';
import { IndexComponent } from './index/index.component';
import { ShowComponent } from './show/show.component';
import { TraceabilityRoutingModule } from './traceability-routing.module';
import { ProcessComponent } from './process/process.component';
import { AggregationComponent } from './process/inc/aggregation/aggregation.component';
import { MillingComponent } from './process/inc/milling/milling.component';
import { ProcessingComponent } from './process/inc/processing/processing.component';
import { WarehousingComponent } from './process/inc/warehousing/warehousing.component';
import { DispatchingComponent } from './process/inc/dispatching/dispatching.component';
import { MillingSchedulingComponent } from './process/inc/milling-scheduling/milling-scheduling.component';
import { WarehousingSchedulingComponent } from './process/inc/warehousing-scheduling/warehousing-scheduling.component';



@NgModule({
  declarations: [
    IndexComponent,
    CreateComponent,
    EditComponent,
    ShowComponent,

    // Add
    ProcessComponent,
    AggregationComponent,
    ProcessingComponent,
    MillingComponent,
    MillingSchedulingComponent,
    WarehousingSchedulingComponent,
    WarehousingComponent,
    DispatchingComponent,
  ],
  imports: [
    CommonModule,

    // import
    TraceabilityRoutingModule,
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
export class TraceabilityModule { }
