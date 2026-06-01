import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Album } from '../models/album';

// Minimal description of the parts of the iTunes Search API response we use.
// (The API returns many more fields; we only declare what we read.)
interface ItunesResult {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl100: string;
}

interface ItunesResponse {
  resultCount: number;
  results: ItunesResult[];
}

@Injectable({ providedIn: 'root' })
export class ItunesService {
  private readonly http = inject(HttpClient);

  // Base URL taken straight from the assessment spec: search the "album"
  // entity by artist term and cap the results at 50.
  private readonly baseUrl =
    'https://itunes.apple.com/search?media=music&entity=album&attribute=artistTerm&limit=50';

  /** Searches albums for the given artist name and returns them as Album[]. */
  searchAlbums(term: string): Observable<Album[]> {
    // encodeURIComponent keeps multi-word artists (e.g. "pink floyd") valid in the URL.
    const url = `${this.baseUrl}&term=${encodeURIComponent(term)}`;

    return this.http.get<ItunesResponse>(url).pipe(
      map((response) =>
        response.results.map((r) => ({
          id: r.collectionId,
          name: r.collectionName,
          artist: r.artistName,
          // iTunes returns a 100x100 thumbnail by default; swap the size in the
          // URL to pull a sharper 200x200 image for the grid.
          coverUrl: r.artworkUrl100.replace('100x100', '200x200'),
        })),
      ),
    );
  }
}
