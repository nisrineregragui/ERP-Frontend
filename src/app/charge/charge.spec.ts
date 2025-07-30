import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeComponent } from './charge';

describe('Charge', () => {
<<<<<<< HEAD
  let component: Charge;
  let fixture: ComponentFixture<Charge>;
})
=======
  let component: ChargeComponent;
  let fixture: ComponentFixture<ChargeComponent>;

>>>>>>> 0961d1435065d740b193ab88c04ebc8db91ab76f
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChargeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChargeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
<<<<<<< HEAD
  })
=======
  });
});
>>>>>>> 0961d1435065d740b193ab88c04ebc8db91ab76f
