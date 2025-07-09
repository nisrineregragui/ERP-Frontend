import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDateDialogComponent} from './edit-date-dialog';

describe('EditDateDialog', () => {
  let component: EditDateDialogComponent;
  let fixture: ComponentFixture<EditDateDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDateDialogComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EditDateDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();});

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
