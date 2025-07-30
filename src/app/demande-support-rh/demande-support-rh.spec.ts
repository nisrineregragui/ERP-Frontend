import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeSupportRh } from './demande-support-rh';

describe('DemandeSupportRh', () => {
  let component: DemandeSupportRh;
  let fixture: ComponentFixture<DemandeSupportRh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeSupportRh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandeSupportRh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
