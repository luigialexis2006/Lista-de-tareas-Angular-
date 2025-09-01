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
  protected readonly ficha = signal('283');
  protected readonly programa = signal ('ADSO');
  protected readonly nombres = signal ('William alexis');
}
