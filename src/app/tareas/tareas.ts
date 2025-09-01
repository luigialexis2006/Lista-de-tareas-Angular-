import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 IMPORTANTE

@Component({
  selector: 'app-tareas',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './tareas.html',
  styleUrl: './tareas.css'
})
export class TareasComponent {
  tareas = [
    {id: 1, descripcion: 'Aprender Angular', estado: false},
    {id: 2, descripcion: 'Actualizar cliente', estado: true},
    {id: 3, descripcion: 'Subir todo a git', estado: false}
  ]
}
