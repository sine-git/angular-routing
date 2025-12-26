import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { UserListComponent } from './user-list/user-list.component';
import { RoleListComponent } from './role-list/role-list.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    // AdminRoutingModule,
    UserListComponent,
    RoleListComponent
  ]
})
export class AdminModule { }
