import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancionDetalle } from './cancion-detalle';

describe('CancionDetalle', () => {
  let component: CancionDetalle;
  let fixture: ComponentFixture<CancionDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancionDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(CancionDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
