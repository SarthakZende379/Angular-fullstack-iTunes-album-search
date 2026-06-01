import { Component, computed, inject, signal } from '@angular/core';
import { SearchBar } from './components/search-bar/search-bar';
import { AlbumList } from './components/album-list/album-list';
import { ItunesService } from './services/itunes.service';
import { Album } from './models/album';

@Component({
  selector: 'app-root',
  imports: [SearchBar, AlbumList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly itunes = inject(ItunesService);

  // --- view state, held as signals (Angular 21 is zoneless by default) ---
  protected readonly albums = signal<Album[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly searchedTerm = signal('');
  protected readonly hasSearched = signal(false);

  // Heading text. Before the first search it shows the default prompt;
  // afterwards it switches to "<count> results for '<artist>'".
  protected readonly heading = computed(() => {
    if (!this.hasSearched()) {
      return 'Search Albums by ArtistName:';
    }
    return `${this.albums().length} results for '${this.searchedTerm()}'`;
  });

  // Called by the SearchBar's (search) output - which only fires on Enter.
  onSearch(term: string): void {
    this.searchedTerm.set(term);
    this.hasSearched.set(true);
    this.loading.set(true);
    this.error.set(null);

    this.itunes.searchAlbums(term).subscribe({
      next: (albums) => {
        this.albums.set(albums);
        this.loading.set(false);
      },
      error: () => {
        this.albums.set([]);
        this.error.set('Something went wrong while fetching albums. Please try again.');
        this.loading.set(false);
      },
    });
  }
}
