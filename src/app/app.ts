import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareasComponent } from './tareas/tareas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TareasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly titulo = signal("Mini Tienda de iPhones");
  protected readonly vendedor = signal("SENA Store");

  protected readonly productos = signal([
    { nombre: "iPhone 11", precio: 2000, imagen: "assets/OIP.jpeg" },
    { nombre: "iPhone 12", precio: 2500, imagen: "assets/iphone12.jpeg" },
    { nombre: "iPhone 13", precio: 3000, imagen: "assets/iphone13.jpeg" },
    { nombre: "iPhone 14", precio: 3500, imagen: "assets/iphone14.jpeg" },
    { nombre: "iPhone 15", precio: 4000, imagen: "assets/iphone15.jpeg" },
  ]);

  protected readonly totalProductos = signal(this.productos().length);
}
