import { Component, signal, input } from '@angular/core';
import { ICancion } from './types/ICancion';

@Component({
  selector: 'app-cancion',
  imports: [],
  templateUrl: './cancion.html',
  styleUrl: './cancion.css',
})
export class Cancion {
  cancion = input<ICancion>({
    titulo: 'No definido',
    descripcion: 'No definido',
    artista: 'No definido',
    enlace: 'https://www.google.com'
  });

  destacada = input(false);

}
