import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardFinancier } from './dashboard-financier';

describe('DashboardFinancier', () => {
  let component: DashboardFinancier;
  let fixture: ComponentFixture<DashboardFinancier>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardFinancier]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardFinancier);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
