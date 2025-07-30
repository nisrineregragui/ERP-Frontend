import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordProjet } from './dashbord-projet';

describe('DashbordProjet', () => {
  let component: DashbordProjet;
  let fixture: ComponentFixture<DashbordProjet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordProjet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbordProjet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
