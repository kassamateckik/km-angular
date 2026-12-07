import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModositComponents } from './modosit.components';

describe('ModositComponents', () => {
  let component: ModositComponents;
  let fixture: ComponentFixture<ModositComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModositComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(ModositComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
