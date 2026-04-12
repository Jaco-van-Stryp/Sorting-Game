import { Component, signal } from '@angular/core';
import { Bar } from './bar/bar';
import { Square } from "./square/square";

@Component({
  selector: 'app-root',
  imports: [Bar, Square],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('HumanSort');
}
