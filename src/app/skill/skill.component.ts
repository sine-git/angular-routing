import { Component, OnInit } from '@angular/core';
import { SkillService } from './skill.service';
import { firstValueFrom } from 'rxjs';
import { SkillModel } from './skill.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-skill',
  templateUrl: './skill.component.html',
  styleUrl: './skill.component.scss',
  imports: [CommonModule]

})
export class SkillComponent implements OnInit {

  skills: SkillModel[] = [];
  constructor(private skillService: SkillService) {

  }
  ngOnInit(): void {
    this.findAll()
  }

  async findAll() {

    try {
      const response = await firstValueFrom(this.skillService.findAll());
      this.skills = response as SkillModel[];
      const message = "Skills successfully retrieved";
    } catch (error) {
    }
  }
}
