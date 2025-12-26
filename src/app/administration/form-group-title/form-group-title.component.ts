import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-group-title',
  imports: [],
  templateUrl: './form-group-title.component.html',
  styleUrl: './form-group-title.component.scss'
})
export class FormGroupTitleComponent {
  @Input() title: String = "";

}
