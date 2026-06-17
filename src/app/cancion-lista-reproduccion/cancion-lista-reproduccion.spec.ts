import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancionListaReproduccion } from './cancion-lista-reproduccion';

describe('CancionListaReproduccion', () => {
  let component: CancionListaReproduccion;
  let fixture: ComponentFixture<CancionListaReproduccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancionListaReproduccion],
    }).compileComponents();

    fixture = TestBed.createComponent(CancionListaReproduccion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
