import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GConge } from './g-conge';

describe('GConge', () => {
  let component: GConge;
  let fixture: ComponentFixture<GConge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GConge]
    })
    .cozmpileComponents();

    fixture = TestBed.createComponent(GConge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
