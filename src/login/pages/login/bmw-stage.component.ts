import { Component, input } from '@angular/core';

export type VehicleState = 'off' | 'auth' | 'on';

@Component({
  selector: 'mm-bmw-stage',
  standalone: true,
  templateUrl: './bmw-stage.component.html',
  styleUrl: './bmw-stage.component.css'
})
export class BmwStageComponent {
  readonly state = input<VehicleState>('off');
}
