import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultationCongeRh } from './consultation-conge-rh';

describe('ConsultationCongeRh', () => {
  let component: ConsultationCongeRh;
  let fixture: ComponentFixture<ConsultationCongeRh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultationCongeRh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultationCongeRh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
