import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureVaccines } from './feature-vaccines';

describe('FeatureVaccines', () => {
  let component: FeatureVaccines;
  let fixture: ComponentFixture<FeatureVaccines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureVaccines],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureVaccines);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
