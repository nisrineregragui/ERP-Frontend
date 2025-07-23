import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAdminCongeComponent } from './dashboard-admin-conge';

describe('DashboardAdminConge', () => {
  let component: DashboardAdminCongeComponent;
  let fixture: ComponentFixture<DashboardAdminCongeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAdminCongeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAdminCongeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
