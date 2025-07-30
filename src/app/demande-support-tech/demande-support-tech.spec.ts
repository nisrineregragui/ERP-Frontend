import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeSupportTech } from './demande-support-tech';

describe('DemandeSupportTech', () => {
  let component: DemandeSupportTech;
  let fixture: ComponentFixture<DemandeSupportTech>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeSupportTech]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandeSupportTech);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
