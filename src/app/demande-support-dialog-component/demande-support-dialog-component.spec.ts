import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeSupportDialogComponent } from './demande-support-dialog-component';

describe('DemandeSupportDialogComponent', () => {
  let component: DemandeSupportDialogComponent;
  let fixture: ComponentFixture<DemandeSupportDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeSupportDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandeSupportDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
