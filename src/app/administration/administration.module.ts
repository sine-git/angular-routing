import { routes } from './../app.routes';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdministrationRoutingModule } from './administration.routing.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import { GestionOffreComponent } from './gestion-offre/gestion-offre.component';
import { AdministrationComponent } from './administration/administration.component';



@NgModule({
  declarations: [
  ],
  imports: [
    AdministrationRoutingModule
  ]
  ,

})
export class AdministrationModule { }
