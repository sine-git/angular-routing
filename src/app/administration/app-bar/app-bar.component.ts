import { Component, Input } from '@angular/core';
import { SvgIconComponent } from 'angular-svg-icon';
@Component({
  selector: 'app-app-bar',
  imports: [SvgIconComponent],
  templateUrl: './app-bar.component.html',
  styleUrl: './app-bar.component.scss'
})
export class AppBarComponent {
  @Input() leadingTitle = "";
  @Input() leadingSubTitle = "";
  @Input() trailingTitle = "";
  @Input() trailingSubTitle = "";

}
