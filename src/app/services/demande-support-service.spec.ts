import { TestBed } from '@angular/core/testing';

import { DemandeSupportService } from './demande-support-service';

describe('DemandeSupportService', () => {
  let service: DemandeSupportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DemandeSupportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
