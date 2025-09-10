import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcursionForm } from './excursion-form';

describe('ExcursionForm', () => {
  let component: ExcursionForm;
  let fixture: ComponentFixture<ExcursionForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcursionForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExcursionForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
