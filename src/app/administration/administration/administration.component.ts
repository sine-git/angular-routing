import { AppBarComponent } from '../app-bar/app-bar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-administration',
  imports: [SidebarComponent, AppBarComponent,
    RouterOutlet
  ],
  templateUrl: './administration.component.html',
  styleUrl: './administration.component.scss'
})
export class AdministrationComponent {

}
