
import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { GestionOffreComponent } from './gestion-offre/gestion-offre.component';
import { AdministrationComponent } from './administration/administration.component';
import { CreationOffreComponent } from './creation-offre/creation-offre.component';



const routes: Route[] = [
  {
    'path': '',
    'component': AdministrationComponent,
    children: [
      {
        'path': 'gestion-offre',
        'component': GestionOffreComponent
      },
      {
        'path': 'creation-offre',
        'component': CreationOffreComponent,
        //
        //'outlet': 'body'
      },
    ]
  },

]

@NgModule(
  {
    imports: [RouterModule.forChild(routes)], exports: [RouterModule]
  }
)
export class AdministrationRoutingModule {

}