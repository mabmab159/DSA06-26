import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prueba } from './prueba/prueba';
import { Prueba2 } from './prueba-2/prueba-2';

@Component({
  imports: [Prueba, Prueba2],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('semana5');
  cadena: string = 'Este es un texto de prueba';
  //Atributos o propiedades

  //Constructores
  constructor() {
    this.mensaje();
  }

  //Metodos
  public mensaje(): void {
    console.log(this.cadena);
  }
}
