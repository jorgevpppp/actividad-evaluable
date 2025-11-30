import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DatosComponent } from './datos';

describe('DatosComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatosComponent, HttpClientTestingModule]
    }).compileComponents();
  });

  it('should create the DatosComponent', () => {
    const fixture = TestBed.createComponent(DatosComponent);
    const comp = fixture.componentInstance;
    expect(comp).toBeTruthy();
  });
});
