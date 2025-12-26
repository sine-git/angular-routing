import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-edit-image-list-tile',
  imports: [],
  templateUrl: './edit-image-list-tile.component.html',
  styleUrl: './edit-image-list-tile.component.scss'
})
export class EditImageListTileComponent {
  @Input() title: any;

}
