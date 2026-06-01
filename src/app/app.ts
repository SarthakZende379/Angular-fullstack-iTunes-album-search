import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Static heading for now. Once the search is wired up (next step) this
  // becomes dynamic and shows "<count> results for '<artist>'".
  protected readonly heading = 'Search Albums by ArtistName:';
}
