import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rounded-button',
  imports: [],
  templateUrl: './rounded-button.component.html',
  styleUrl: './rounded-button.component.scss'
})
export class RoundedButtonComponent {
  @Input() text: String = "";
  @Input() filled: boolean = true;

}
