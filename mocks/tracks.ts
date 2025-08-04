import { Track } from "@/types/music";
import { artists } from "./artists";

export const tracks: Track[] = [
  {
    id: "1",
    title: "Chill Lofi Beat",
    artist: artists[0],
    albumArt:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 180,
    album: "Lofi Collection",
    lyrics: [
      { time: 0, text: "Sitting by the window" },
      { time: 15, text: "Watching raindrops fall" },
      { time: 30, text: "Peaceful moments flowing" },
      { time: 45, text: "Through the evening call" },
      { time: 60, text: "Lofi beats are playing" },
      { time: 75, text: "Softly in my ears" },
      { time: 90, text: "Taking all my worries" },
      { time: 105, text: "And washing away fears" },
      { time: 120, text: "In this quiet moment" },
      { time: 135, text: "Everything feels right" },
      { time: 150, text: "Chill vibes surrounding" },
      { time: 165, text: "Through the peaceful night" },
    ],
  },
  {
    id: "2",
    title: "Ocean Waves",
    artist: artists[1],
    albumArt:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 210,
    album: "Nature Sounds",
    lyrics: [
      { time: 0, text: "Listen to the ocean" },
      { time: 20, text: "Waves upon the shore" },
      { time: 40, text: "Endless blue horizon" },
      { time: 60, text: "Calling out for more" },
      { time: 80, text: "Seagulls flying freely" },
      { time: 100, text: "Dancing with the breeze" },
      { time: 120, text: "Salt air fills my lungs" },
      { time: 140, text: "Puts my mind at ease" },
      { time: 160, text: "Ocean waves keep rolling" },
      { time: 180, text: "Timeless and so free" },
      { time: 200, text: "Nature's gentle rhythm" },
    ],
  },
  {
    id: "3",
    title: "Jazz Piano",
    artist: artists[2],
    albumArt:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 195,
    album: "Jazz Essentials",
    lyrics: [
      { time: 0, text: "Piano keys are dancing" },
      { time: 18, text: "In the smoky light" },
      { time: 36, text: "Jazz melodies flowing" },
      { time: 54, text: "Through the endless night" },
      { time: 72, text: "Smooth and sophisticated" },
      { time: 90, text: "Every note in place" },
      { time: 108, text: "Music tells a story" },
      { time: 126, text: "With such elegant grace" },
      { time: 144, text: "In this jazz café" },
      { time: 162, text: "Time just slips away" },
      { time: 180, text: "Piano keeps on playing" },
    ],
  },
  {
    id: "4",
    title: "Electronic Vibes",
    artist: artists[3],
    albumArt:
      "https://images.unsplash.com/photo-1571974599782-87624638275c?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 210,
    album: "Digital Dreams",
  },
  {
    id: "5",
    title: "Acoustic Guitar",
    artist: artists[4],
    albumArt:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 180,
    album: "Unplugged",
  },
  {
    id: "6",
    title: "Ambient Space",
    artist: artists[0],
    albumArt:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 195,
    album: "Cosmic Journey",
  },
  {
    id: "7",
    title: "Folk Melody",
    artist: artists[1],
    albumArt:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 210,
    album: "Country Roads",
  },
  {
    id: "8",
    title: "Synthwave Night",
    artist: artists[2],
    albumArt:
      "https://images.unsplash.com/photo-1571974599782-87624638275c?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 180,
    album: "Neon Dreams",
  },
  {
    id: "9",
    title: "Midnight Rain",
    artist: artists[3],
    albumArt:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 240,
    album: "Night Stories",
    lyrics: [
      { time: 0, text: "Raindrops on the window" },
      { time: 20, text: "In the midnight hour" },
      { time: 40, text: "Streetlights flickering" },
      { time: 60, text: "Like a dying flower" },
      { time: 80, text: "Memories come flooding" },
      { time: 100, text: "With each passing drop" },
      { time: 120, text: "Time keeps on moving" },
      { time: 140, text: "But my heart won't stop" },
      { time: 160, text: "In this lonely moment" },
      { time: 180, text: "I find my peace" },
      { time: 200, text: "Midnight rain keeps falling" },
      { time: 220, text: "Bringing sweet release" },
    ],
  },
  {
    id: "10",
    title: "Summer Breeze",
    artist: artists[4],
    albumArt:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 195,
    album: "Seasonal Vibes",
    lyrics: [
      { time: 0, text: "Summer breeze is blowing" },
      { time: 15, text: "Through the open door" },
      { time: 30, text: "Warm sun on my shoulders" },
      { time: 45, text: "Like never before" },
      { time: 60, text: "Lazy afternoon" },
      { time: 75, text: "Perfect for dreaming" },
      { time: 90, text: "Time seems to slow down" },
      { time: 105, text: "While the world keeps streaming" },
      { time: 120, text: "In this golden moment" },
      { time: 135, text: "Everything feels right" },
      { time: 150, text: "Summer breeze keeps flowing" },
      { time: 165, text: "Through the endless light" },
    ],
  },
  {
    id: "11",
    title: "Urban Beat",
    artist: artists[0],
    albumArt:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 210,
    album: "City Lights",
  },
  {
    id: "12",
    title: "Classical Harmony",
    artist: artists[1],
    albumArt:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 300,
    album: "Timeless Classics",
    lyrics: [
      { time: 0, text: "Strings are gently flowing" },
      { time: 30, text: "Like a river in spring" },
      { time: 60, text: "Every note is perfect" },
      { time: 90, text: "Every chord will sing" },
      { time: 120, text: "Centuries of music" },
      { time: 150, text: "Passed down through time" },
      { time: 180, text: "Classical harmonies" },
      { time: 210, text: "Still so sublime" },
      { time: 240, text: "In this grand concert hall" },
      { time: 270, text: "Magic fills the air" },
    ],
  },
  {
    id: "13",
    title: "Desert Wind",
    artist: artists[2],
    albumArt:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 225,
    album: "Sands of Time",
  },
  {
    id: "14",
    title: "Mountain Echo",
    artist: artists[3],
    albumArt:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 195,
    album: "High Peaks",
    lyrics: [
      { time: 0, text: "Standing on the mountain" },
      { time: 20, text: "Looking at the sky" },
      { time: 40, text: "Echoes of my voice" },
      { time: 60, text: "Reaching up so high" },
      { time: 80, text: "Fresh mountain air" },
      { time: 100, text: "Fills my lungs with life" },
      { time: 120, text: "Nature's symphony" },
      { time: 140, text: "Cutting like a knife" },
      { time: 160, text: "In this sacred place" },
      { time: 180, text: "I find my inner peace" },
    ],
  },
  {
    id: "15",
    title: "Neon Lights",
    artist: artists[4],
    albumArt:
      "https://images.unsplash.com/photo-1571974599782-87624638275c?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 180,
    album: "Cyberpunk Dreams",
  },
  {
    id: "16",
    title: "Forest Whispers",
    artist: artists[0],
    albumArt:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 240,
    album: "Nature's Voice",
    lyrics: [
      { time: 0, text: "Walking through the forest" },
      { time: 25, text: "Ancient trees so tall" },
      { time: 50, text: "Whispers of the wind" },
      { time: 75, text: "Answering nature's call" },
      { time: 100, text: "Birds are singing softly" },
      { time: 125, text: "In the canopy above" },
      { time: 150, text: "Sunlight filtering through" },
      { time: 175, text: "Like a gentle dove" },
      { time: 200, text: "In this sacred forest" },
      { time: 225, text: "I find my soul's rest" },
    ],
  },
  {
    id: "17",
    title: "Electric Dreams",
    artist: artists[1],
    albumArt:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 210,
    album: "Digital Age",
  },
  {
    id: "18",
    title: "Golden Hour",
    artist: artists[2],
    albumArt:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    duration: 195,
    album: "Sunset Collection",
    lyrics: [
      { time: 0, text: "Golden hour is fading" },
      { time: 20, text: "Into purple night" },
      { time: 40, text: "Sunset colors painting" },
      { time: 60, text: "Such a beautiful sight" },
      { time: 80, text: "Time stands still for moments" },
      { time: 100, text: "As the day says goodbye" },
      { time: 120, text: "Magic fills the evening" },
      { time: 140, text: "Under the open sky" },
      { time: 160, text: "In this golden moment" },
      { time: 180, text: "Everything feels right" },
    ],
  },
  {
    id: "19",
    title: "Crystal Clear",
    artist: artists[3],
    albumArt:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3",
    duration: 225,
    album: "Pure Sounds",
  },
  {
    id: "20",
    title: "Starry Night",
    artist: artists[4],
    albumArt:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=300&auto=format&fit=crop",
    audioUrl:
      "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3",
    duration: 270,
    album: "Cosmic Dreams",
    lyrics: [
      { time: 0, text: "Looking at the stars" },
      { time: 30, text: "In the midnight sky" },
      { time: 60, text: "Countless points of light" },
      { time: 90, text: "Reaching up so high" },
      { time: 120, text: "Constellations dancing" },
      { time: 150, text: "In their cosmic ballet" },
      { time: 180, text: "Time seems to stand still" },
      { time: 210, text: "In this starry display" },
      { time: 240, text: "In this infinite moment" },
      { time: 270, text: "I feel so small and free" },
    ],
  },
];
