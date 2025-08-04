import { Playlist } from "@/types/music";
import { tracks } from "./tracks";

export const playlists: Playlist[] = [
  {
    id: "1",
    title: "Today's Top Hits",
    description: "The most popular tracks right now",
    coverImage:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=300&auto=format&fit=crop",
    tracks: [tracks[0], tracks[1], tracks[2], tracks[3], tracks[4]],
    createdBy: "Spotify",
  },
  {
    id: "2",
    title: "RapCaviar",
    description: "New music from Drake, Kendrick Lamar and more",
    coverImage:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    tracks: [tracks[2], tracks[4], tracks[7]],
    createdBy: "Spotify",
  },
  {
    id: "3",
    title: "Chill Hits",
    description: "Kick back to the best new and recent chill hits",
    coverImage:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=300&auto=format&fit=crop",
    tracks: [tracks[1], tracks[3], tracks[5], tracks[6]],
    createdBy: "Spotify",
  },
  {
    id: "4",
    title: "Mood Booster",
    description: "Get happy with today's dose of feel-good songs!",
    coverImage:
      "https://images.unsplash.com/photo-1496293455970-f8581aae0e3b?q=80&w=300&auto=format&fit=crop",
    tracks: [tracks[0], tracks[1], tracks[6]],
    createdBy: "Spotify",
  },
  {
    id: "5",
    title: "All Out 2010s",
    description: "The biggest songs of the 2010s",
    coverImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop",
    tracks: [tracks[0], tracks[2], tracks[4], tracks[7]],
    createdBy: "Spotify",
  },
];

export const recentlyPlayed = [playlists[0], playlists[2], playlists[4]];

export const featuredPlaylists = [
  playlists[1],
  playlists[3],
  playlists[0],
  playlists[2],
];

export const categories = [
  {
    id: "1",
    name: "Pop",
    coverImage:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Hip-Hop",
    coverImage:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Rock",
    coverImage:
      "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: "4",
    name: "Chill",
    coverImage:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=300&auto=format&fit=crop",
  },
];
