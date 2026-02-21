import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureSickleave } from '../feature-SickLeave/sickleave';

describe('FeatureSickleave', () => {
  let component: FeatureSickleave;
  let fixture: ComponentFixture<FeatureSickleave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureSickleave],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureSickleave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
