import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DispositionForm } from './disposition-form';

describe('DispositionForm', () => {
  let component: DispositionForm;
  let fixture: ComponentFixture<DispositionForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DispositionForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DispositionForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
