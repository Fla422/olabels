import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HomeComponent } from './components/home/home';
import { LandingRoutingModule } from './landing-routing.module';

@NgModule({
  declarations: [
    // Removed HomeComponent - it's standalone
  ],
  imports: [
    CommonModule,
    LandingRoutingModule,
    HomeComponent  // Import standalone component here
  ]
})
export class LandingModule { }
