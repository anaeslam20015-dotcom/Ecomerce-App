import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [],
  templateUrl: './select.component.html',
  styleUrl: './select.component.css',
})
export class SelectComponent {
  @Input() title = '';
  @Input() data!: any;
  @Output() sendData = new EventEmitter();
  ReceiveCategories(event: any) {
    this.sendData.emit(event);
  }
}
