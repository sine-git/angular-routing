import { Component } from '@angular/core';
import { NavItemComponent } from '../nav-item/nav-item.component';
import { AdministrationRoutingModule } from "../administration.routing.module";
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-sidebar',
  imports: [NavItemComponent, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
}
