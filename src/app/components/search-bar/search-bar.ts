import { Component, output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBar {
  // Output event that tells the parent a search should run.
  // We deliberately emit ONLY on Enter (see the keyup.enter binding in the
  // template), so we never fire a request on every keystroke - that's a hard
  // requirement in the spec.
  readonly search = output<string>();

  onEnter(term: string): void {
    const trimmed = term.trim();
    if (trimmed.length === 0) {
      return; // ignore empty / whitespace-only input
    }
    this.search.emit(trimmed);
  }
}
