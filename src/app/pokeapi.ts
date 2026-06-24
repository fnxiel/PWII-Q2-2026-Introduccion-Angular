import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPokemons } from './types/IPokemons';

@Injectable({
  providedIn: 'root',
})
export class Pokeapi {
  private urlBase: string = 'https://pokeapi.co/api/v2';

  constructor(private cliente: HttpClient) {}

  getPokemons(limit: number = 150) {
    try {
      return this.cliente.get<IPokemons>(`${this.urlBase}/pokemon?limit=${limit}`);

    } catch (error) {

      console.error('Error al obtener los pokemons:', error);
      throw error;
    }
  }

}
