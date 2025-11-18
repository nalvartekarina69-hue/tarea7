import { Component, signal } from '@angular/core';
import { Part1 } from "./principal/part1/part1";
import { Part2 } from "./principal/part2/part2";
import { Part3 } from "./principal/part3/part3";
import { Part4 } from "./principal/part4/part4";
import { Part5 } from "./principal/part5/part5";
import { Part6 } from "./principal/part6/part6";

@Component({
  selector: 'app-root',
  imports: [Part1, Part2, Part3, Part4, Part5, Part6],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tarea7');
}
