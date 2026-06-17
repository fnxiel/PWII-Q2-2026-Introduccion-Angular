import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cancion } from "./cancion/cancion";
import { ListaReproduccionService } from './lista-reproduccion-service';
import { CancionListaReproduccion } from './cancion-lista-reproduccion/cancion-lista-reproduccion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cancion, CancionListaReproduccion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(public listaReproduccionService: ListaReproduccionService) {}

  protected readonly title = signal('Hola mundo!!!');
  descripcion = 'Esta es nuestra primera aplicacion de angular'; //signal('Esta es nuestra primera aplicacion de angular');

  canciones = [{
    titulo: 'Bohemian Rhapsody',
    descripcion: 'Una canción icónica de la banda británica Queen, lanzada en 1975 como parte de su álbum "A Night at the Opera". Es conocida por su estructura única, que combina elementos de rock, ópera y balada, y por su letra enigmática. La canción ha sido aclamada como una de las mejores de todos los tiempos y ha dejado una marca indeleble en la historia de la música.',
    artista: 'Queen',
    enlace: 'https://www.google.com',
    portada: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Bohemian_Rhapsody.png'
  },
  {
    titulo: 'Mother Love',
    descripcion: 'Una canción de la banda británica Queen, lanzada en 1995 como parte de su álbum "Made in Heaven". Es una balada emotiva que fue grabada por Freddie Mercury antes de su fallecimiento. La canción presenta una letra introspectiva y melancólica, y es considerada una de las últimas grabaciones de Mercury. "Mother Love" ha sido elogiada por su profundidad emocional y su interpretación conmovedora.',
    artista: 'Queen',
    enlace: 'https://www.google.com',
    portada: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Bohemian_Rhapsody.png'
  },
  {
    titulo: 'The Show Must Go On',
    descripcion: 'Una canción de la banda británica Queen, lanzada en 1991 como parte de su álbum "Innuendo". Es una balada poderosa que fue escrita por Brian May y es interpretada por Freddie Mercury. La canción aborda temas de perseverancia y determinación frente a la adversidad, y se ha interpretado como una reflexión sobre la lucha de Mercury contra su enfermedad. "The Show Must Go On" ha sido aclamada por su emotividad y su mensaje inspirador.',
    artista: 'Queen',
    enlace: 'https://www.google.com',
    portada: 'https://picsum.photos/id/237/200/300'
  },
  {
    titulo: 'Mr. Bad Guy',
    descripcion: 'Una canción de una banda, lanzada en 1985 como parte del álbum "Mr. Bad Guy". Es una canción pop con influencias de música disco y electrónica, escrita e interpretada por Freddie Mercury. La canción presenta una letra juguetona y un ritmo pegajoso, y es conocida por su estilo distintivo dentro del catálogo de Queen. "Mr. Bad Guy" ha sido apreciada por su energía y su enfoque experimental.',
    artista: 'Otra banda',
    enlace: 'https://www.google.com',
    portada: 'https://picsum.photos/id/238/200/300'
  },
  {
    titulo: 'Barcelona',
    descripcion: 'Una canción de una banda, lanzada en 1987 como parte del álbum "Barcelona". Es una colaboración entre Freddie Mercury y la soprano española Montserrat Caballé, y combina elementos de música pop y ópera. La canción presenta una letra que celebra la ciudad de Barcelona y su cultura, y es conocida por su grandiosidad y su interpretación vocal impresionante. "Barcelona" ha sido aclamada por su originalidad y su fusión de géneros.',
    artista: 'Otra banda',
    enlace: 'https://www.google.com',
    portada: 'https://picsum.photos/id/239/200/300'
  }
]
  
}
