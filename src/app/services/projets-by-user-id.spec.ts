import { TestBed } from '@angular/core/testing';

import { ProjetsByUserIDService } from './projets-by-user-id';

describe('ProjetsByUserID', () => {
  let service: ProjetsByUserIDService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjetsByUserIDService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
