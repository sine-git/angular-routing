import { Routes } from '@angular/router';
import { UserModule } from './user/user.module';
import { AdminModule } from './routing-test/admin.module';
import { LoginComponent } from './user/login/login.component';
import { AdministrationModule } from './administration/administration.module';
import { SkillModule } from './skill/skill.module';

export const routes: Routes = [
    {
        path: '',
        //loadChildren: () => import('./administration/administration.module').then(() => AdministrationModule)
        loadChildren: () => import('./skill/skill.module').then(() => SkillModule)
    },

];
