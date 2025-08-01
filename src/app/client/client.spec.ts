import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientCompenenat } from './client';

describe('Client', () => {
  let component: ClientCompenenat;
  let fixture: ComponentFixture<ClientCompenenat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientCompenenat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientCompenenat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
