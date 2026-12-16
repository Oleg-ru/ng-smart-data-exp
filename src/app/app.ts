import { Component } from '@angular/core';
import { DataExplorer } from '../pages/data-explorer/data-explorer';

@Component({
  selector: 'app-root',
  imports: [DataExplorer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
