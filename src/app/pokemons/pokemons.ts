import { Component, OnInit, signal } from '@angular/core';
import { Pokeapi } from '../pokeapi';
import { IPokemons } from '../types/IPokemons';

@Component({
  selector: 'app-pokemons',
  imports: [],
  templateUrl: './pokemons.html',
  styleUrl: './pokemons.css',
})
export class Pokemons implements OnInit {
  constructor(public pokeapiService: Pokeapi) {
  }

  resultados = signal<IPokemons | undefined>(undefined);

  ngOnInit(): void {
    this.pokeapiService.getPokemons(250).subscribe((data) => {
      console.log('Pokemons obtenidos en el componente:', data);
      this.resultados.set(data);
    });
  }

}
