import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { RoleListComponent } from './role-list/role-list.component';

const routes: Routes = [
  {
    path: '',
    component: UserListComponent
  },
  {
    path: 'users',
    component: UserListComponent
  },
  {
    path: 'roles/:id',
    //path: 'roles',
    component: RoleListComponent
  }
];

@NgModule({

  exports: [RouterModule]
})
export class AdminRoutingModule { }
