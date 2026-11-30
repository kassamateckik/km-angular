import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeszurasComponent } from './beszuras.component';

describe('BeszurasComponent', () => {
  let component: BeszurasComponent;
  let fixture: ComponentFixture<BeszurasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeszurasComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BeszurasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
