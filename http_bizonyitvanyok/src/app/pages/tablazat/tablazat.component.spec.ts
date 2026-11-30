import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TablazatComponent } from './tablazat.component';

describe('TablazatComponent', () => {
  let component: TablazatComponent;
  let fixture: ComponentFixture<TablazatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablazatComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TablazatComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
