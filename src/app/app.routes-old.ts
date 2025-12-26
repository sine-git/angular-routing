import { Routes } from '@angular/router';
import { UserModule } from './user/user.module';
import { AdminModule } from './routing-test/admin.module';
import { LoginComponent } from './user/login/login.component';
import { AdministrationModule } from './administration/administration.module';


export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./administration/administration.module').then(() => AdministrationModule)
    },
    {
        path: 'user',
        loadChildren: () => import('./user/user.module').then(() => UserModule)
    },
    {
        path: 'admin',
        loadChildren: () => import('./routing-test/admin.module').then(() => AdminModule)
    },

];
