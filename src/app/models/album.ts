// The shape we use throughout the app. We map the raw iTunes response into
// this simpler model inside ItunesService so components stay clean and only
// see the fields they actually need.
export interface Album {
  id: number;
  name: string;
  artist: string;
  coverUrl: string;
}
