import { Injectable } from '@angular/core';
import { ICancionListaReproduccion } from './cancion/types/ICancionListaReproduccion';

@Injectable({
  providedIn: 'root',
})
export class ListaReproduccionService {
  cancionesListaReproduccion: ICancionListaReproduccion[] = [];

  agregarCancion(cancion: ICancionListaReproduccion) {
    console.log('Agregando canción a la lista de reproducción:', cancion);
    this.cancionesListaReproduccion.push(cancion);
  }

  limpiarListaReproduccion() {
    console.log('Limpiando la lista de reproducción');
    this.cancionesListaReproduccion = [];
  }

} 
