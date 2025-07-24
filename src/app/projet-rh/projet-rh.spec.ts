import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetRH } from './projet-rh';

describe('ProjetRH', () => {
  let component: ProjetRH;
  let fixture: ComponentFixture<ProjetRH>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetRH]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjetRH);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
