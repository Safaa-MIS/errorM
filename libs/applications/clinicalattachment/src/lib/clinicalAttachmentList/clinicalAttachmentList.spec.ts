import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClinicalAttachmentList } from './clinicalAttachmentList';

describe('ClinicalAttachmentList', () => {
  let component: ClinicalAttachmentList;
  let fixture: ComponentFixture<ClinicalAttachmentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalAttachmentList],
    }).compileComponents();

    fixture = TestBed.createComponent(ClinicalAttachmentList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
