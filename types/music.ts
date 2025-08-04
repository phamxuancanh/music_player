export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
}

export interface LyricLine {
  time: number; // in seconds
  text: string;
}

export interface Track {
  id: string;
  title: string;
  artist: Artist;
  albumArt: string;
  audioUrl: string;
  duration: number; // in seconds
  album?: string;
  lyrics?: LyricLine[];
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  tracks: Track[];
  createdBy: string;
}

export interface Category {
  id: string;
  name: string;
  coverImage: string;
}

export type PlayerState = "playing" | "paused" | "loading" | "idle";
