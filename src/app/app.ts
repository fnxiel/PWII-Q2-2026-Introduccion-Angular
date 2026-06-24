import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ListaReproduccionService } from './lista-reproduccion-service';
import { CancionListaReproduccion } from './cancion-lista-reproduccion/cancion-lista-reproduccion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CancionListaReproduccion, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(public listaReproduccionService: ListaReproduccionService) {}

  protected readonly title = signal('Hola mundo!!!');
  descripcion = 'Esta es nuestra primera aplicacion de angular'; //signal('Esta es nuestra primera aplicacion de angular');

  
  
}
