import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureLabresults } from './feature-labresults';

describe('FeatureLabresults', () => {
  let component: FeatureLabresults;
  let fixture: ComponentFixture<FeatureLabresults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureLabresults],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureLabresults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
