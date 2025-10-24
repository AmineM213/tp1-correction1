import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFormation } from './details-formation';

describe('DetailsFormation', () => {
  let component: DetailsFormation;
  let fixture: ComponentFixture<DetailsFormation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFormation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsFormation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
