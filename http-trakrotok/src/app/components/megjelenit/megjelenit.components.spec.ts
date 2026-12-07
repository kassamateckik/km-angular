import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MegjelenitComponents } from './megjelenit.components';

describe('MegjelenitComponents', () => {
  let component: MegjelenitComponents;
  let fixture: ComponentFixture<MegjelenitComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MegjelenitComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(MegjelenitComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
