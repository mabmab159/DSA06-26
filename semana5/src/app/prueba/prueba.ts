import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pokemon } from '../interfaces/pokemon';

@Component({
  imports: [],
  selector: 'app-prueba',
  styleUrl: './prueba.css',
  templateUrl: './prueba.html',
})
export class Prueba {
  validador: boolean = true;
  listaNombres: string[] = ['Juan', 'Pedro', 'Maria'];
  pokemonElegido: Pokemon = {} as Pokemon;
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    this.consultaHttp();
  }

  public consultaHttp(): void {
    this.http.get<Pokemon>('https://pokeapi.co/api/v2/pokemon/1').subscribe((p) => {
      this.pokemonElegido = p;
      this.cdr.detectChanges();
    });
  }
}
