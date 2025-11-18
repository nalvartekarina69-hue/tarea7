import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-part2',
  imports: [],
  templateUrl: './part2.html',
  styleUrl: './part2.scss',
})
export class Part2 {
arrayImagenes:string[] = [
  'image.png','https://widwild.pe/wp-content/uploads/2025/06/DSC08101-scaled.jpg'
]

  indexActual = signal(0);

  imagenActual=computed(()=>this.arrayImagenes[this.indexActual()])


  // Navegar a la siguiente imagen
  nextImage() {
    const total = this.arrayImagenes.length;
    if (total > 1) {
      this.indexActual.update(i => (i + 1) % total);
    }
  }
   // Navegar a la imagen anterior
   prevImage() {
    const total = this.arrayImagenes.length;
    if (total > 1) {
      this.indexActual.update(i => (i - 1 + total) % total);
    }
  }
}
