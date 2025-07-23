import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardEmpCongeComponent } from './dashboard-emp-conge';

describe('DashboardEmpConge', () => {
  let component: DashboardEmpCongeComponent;
  let fixture: ComponentFixture<DashboardEmpCongeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardEmpCongeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardEmpCongeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
