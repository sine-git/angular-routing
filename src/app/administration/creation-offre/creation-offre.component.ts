import { Component } from '@angular/core';
import { FormTitleComponent } from '../../common/form-title/form-title.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { FormGroupTitleComponent } from '../form-group-title/form-group-title.component';
import { RoundedButtonComponent } from '../../common/rounded-button/rounded-button.component';
import { EditImageListTileComponent } from '../../common/edit-image-list-tile/edit-image-list-tile.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { SliderToggleComponent } from '../../common/slider-toggle/slider-toggle.component';
@Component({
  selector: 'app-creation-offre',
  imports: [FormTitleComponent, FormGroupTitleComponent, EditImageListTileComponent, SliderToggleComponent,
    MatFormFieldModule, MatInputModule,
    MatIconModule, MatSelectModule, RoundedButtonComponent, MatSlideToggleModule],
  templateUrl: './creation-offre.component.html',
  styleUrl: './creation-offre.component.scss'
})
export class CreationOffreComponent {
  checked = false;
  disabled = false;

}
