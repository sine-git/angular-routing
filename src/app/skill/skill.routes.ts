import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SkillComponent } from './skill.component';



const routes: Routes = [
  {
    path: '',
    component: SkillComponent
  },
  {
    path: 'skill',
    component: SkillComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class SkillRoutesModule { }
