import { TestBed } from '@angular/core/testing';
import { BizonyitvanyService } from './bizonyitvany-service';

describe('BizonyitvanyService', () => {
  let service: BizonyitvanyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BizonyitvanyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
