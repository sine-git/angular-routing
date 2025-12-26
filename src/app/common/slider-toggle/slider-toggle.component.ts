import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-slider-toggle',
  imports: [CommonModule],
  templateUrl: './slider-toggle.component.html',
  styleUrl: './slider-toggle.component.scss'
})
export class SliderToggleComponent {
  @Input() label: String = "";
  @Input() showLabel: boolean = false;

}
