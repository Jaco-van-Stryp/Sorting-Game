import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-bar',
  imports: [],
  templateUrl: './bar.html',
  styleUrl: './bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bar {
  height = input.required<number>();
}
