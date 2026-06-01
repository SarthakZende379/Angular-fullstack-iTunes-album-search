import { Component, input } from '@angular/core';
import { Album } from '../../models/album';

@Component({
  selector: 'app-album-list',
  imports: [],
  templateUrl: './album-list.html',
  styleUrl: './album-list.scss',
})
export class AlbumList {
  // Signal input: the albums to render. Defaults to an empty array so the
  // component is safe to use before any search has run.
  readonly albums = input<Album[]>([]);
}
