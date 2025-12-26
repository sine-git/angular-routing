import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './home/home.component';
import { AccountComponent } from './account/account.component';
import { UserRoutingModule } from './user.routes';
import { LoginComponent } from './login/login.component';


@NgModule({
  declarations: [
  ],
  imports: [
    HomeComponent,
    AccountComponent,
    LoginComponent,
    CommonModule,
    UserRoutingModule,
  ]
})
export class UserModule { }
