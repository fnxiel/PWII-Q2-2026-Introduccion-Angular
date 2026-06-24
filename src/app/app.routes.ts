import { Routes } from '@angular/router';
import { CancionDetalle } from './cancion-detalle/cancion-detalle';
import { Canciones } from './canciones/canciones';
import { Pokemons } from './pokemons/pokemons';

export const routes: Routes = [
    {path: '', component: Pokemons},
    {path: 'detalle', component: CancionDetalle},
    {path: 'canciones', component: Canciones},
];
