import { Component, input } from '@angular/core';
import { ICancionListaReproduccion } from '../cancion/types/ICancionListaReproduccion';

@Component({
  selector: 'app-cancion-lista-reproduccion',
  imports: [],
  templateUrl: './cancion-lista-reproduccion.html',
  styleUrl: './cancion-lista-reproduccion.css',
})
export class CancionListaReproduccion {
  cancion = input<ICancionListaReproduccion>({
      titulo: 'No definido',
      artista: 'No definido'
    });
}
