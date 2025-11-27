import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SharedModule } from '../../shared/shared-module';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ExpensesComponent } from './components/expenses/expenses.component';
import { ProjectDetailsComponent } from './components/project-details/project-details.component';
import { ClientRoutingModule } from './client-routing.module';

@NgModule({
  declarations: [
    // All components are standalone, so leave this empty
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ClientRoutingModule,
    SharedModule,
    // Import standalone components (feedback removed)
    DashboardComponent,
    ExpensesComponent,
    ProjectDetailsComponent
  ]
})
export class ClientModule { }
