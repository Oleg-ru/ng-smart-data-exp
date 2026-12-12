import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-data-explorer',
  imports: [],
  templateUrl: './data-explorer.html',
  styleUrl: './data-explorer.css',
})
export class DataExplorer {
  data = signal(0);

  getData() {
    if (!this.data()) {
      return 'Нет данных'
    }
    return this.data()
  }
}
