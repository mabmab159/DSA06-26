import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Pokemon } from '../interfaces/pokemon';
import { FormsModule } from '@angular/forms';
import { Libro } from '../interfaces/libro';

@Component({
  imports: [FormsModule],
  selector: 'app-prueba',
  styleUrl: './prueba.css',
  templateUrl: './prueba.html',
})
export class Prueba {
  validador = signal<boolean>(true);
  listaNombres = signal<string[]>(['Juan', 'Pedro', 'Maria']);
  pokemonElegido = signal<Pokemon | null>(null);
  libroGuardado = signal<Libro | null>(null);
  libroPorGuardar = signal<Libro>({} as Libro);
  idPokemon = signal<number>(1);
  private http = inject(HttpClient);

  constructor() {
    this.consultaHttp(1);
  }

  public consultaHttp(pokemonActual: number): void {
    this.http.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${pokemonActual}`).subscribe((p) => {
      this.pokemonElegido.set(p);
    });
  }

  public guardarLibro(): void {
    const headersValues = new HttpHeaders({ token: localStorage.getItem('autor') ?? '' });
    this.http
      .post<Libro>('http://localhost:8080/api/v1/libro', this.libroPorGuardar(), {
        headers: headersValues,
      })
      .subscribe((p) => {
        this.libroGuardado.set(p);
        localStorage.setItem('autor', p.autor);
      });
  }
}
