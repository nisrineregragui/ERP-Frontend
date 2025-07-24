import { TestBed } from '@angular/core/testing';

import { ProjetsByUserID } from './projets-by-user-id';

describe('ProjetsByUserID', () => {
  let service: ProjetsByUserID;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjetsByUserID);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
