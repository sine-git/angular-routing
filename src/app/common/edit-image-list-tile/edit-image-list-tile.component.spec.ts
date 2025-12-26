import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditImageListTileComponent } from './edit-image-list-tile.component';

describe('EditImageListTileComponent', () => {
  let component: EditImageListTileComponent;
  let fixture: ComponentFixture<EditImageListTileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditImageListTileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditImageListTileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
