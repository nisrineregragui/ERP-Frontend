import { TestBed } from '@angular/core/testing';

import { AdminDashboardCongeService } from './admin-dashboard-conge';

describe('AdminDashboardConge', () => {
  let service: AdminDashboardCongeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminDashboardCongeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
