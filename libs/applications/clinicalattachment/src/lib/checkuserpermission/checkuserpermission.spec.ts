import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Checkuserpermission } from './checkuserpermission';

describe('Checkuserpermission', () => {
  let component: Checkuserpermission;
  let fixture: ComponentFixture<Checkuserpermission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkuserpermission],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkuserpermission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
