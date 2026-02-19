import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureMedicalreport } from './feature-MedicalReport';

describe('FeatureMedicalreport', () => {
  let component: FeatureMedicalreport;
  let fixture: ComponentFixture<FeatureMedicalreport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureMedicalreport],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureMedicalreport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
