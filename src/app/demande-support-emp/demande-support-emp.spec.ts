import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeSupportEmpComponent } from './demande-support-emp';

describe('DemandeSupportEmp', () => {
  let component: DemandeSupportEmpComponent;
  let fixture: ComponentFixture<DemandeSupportEmpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeSupportEmpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandeSupportEmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
