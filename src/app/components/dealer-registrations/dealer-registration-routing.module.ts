import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateComponent } from './create/create.component';
import { EditComponent } from './edit/edit.component';
import { IndexComponent } from './index/index.component';
import { ProcessComponent } from './process/process.component';
import { ShowComponent } from './show/show.component';
import { ImportComponent } from './create/import/import.component';


// Routes
const routes: Routes = [
  {
    path: '',
    redirectTo: 'index',
    pathMatch: 'full'
  },
  {
    path: 'index',
    component: IndexComponent,
    data: {
      title: 'Dealer Registrations'
    }
  },
  {
    path: 'create',
    component: CreateComponent,
    data: {
      title: 'Dealer Registrations / Create'
    }
  },
  {
    path: 'edit/:id',
    component: EditComponent,
    data: {
      title: 'Dealer Registrations / Edit'
    }
  },
  {
    path: 'show/:id',
    component: ShowComponent,
    data: {
      title: 'Dealer Registrations / Show'
    }
  },

  {
    path: 'process/:id',
    component: ProcessComponent,
    data: {
      title: 'Dealer Registrations / Process'
    }
  },
  {
    path: 'import',
    component: ImportComponent,
    data: {
      title: 'Dealer Registrations / Import'
    }
  }
];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    // Add
    RouterModule.forChild(routes)
  ],
  // Add
  exports: [RouterModule]
})
export class DealerRegistrationRoutingModule { }
