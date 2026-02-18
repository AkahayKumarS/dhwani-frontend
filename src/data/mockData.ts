export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // seconds
  coverColor: string;
}

export interface Playlist {
  id: string;
  name: string;
  color: string;
  songIds: string[];
}

export const songs: Song[] = [
  { id: "1", title: "Midnight Drive", artist: "Neon Waves", album: "After Hours", duration: 234, coverColor: "hsl(185 80% 50%)" },
  { id: "2", title: "Crystal Echoes", artist: "Aurora Skies", album: "Dreamscape", duration: 198, coverColor: "hsl(260 70% 60%)" },
  { id: "3", title: "Fading Light", artist: "The Drift", album: "Horizons", duration: 267, coverColor: "hsl(340 70% 55%)" },
  { id: "4", title: "Ocean Floor", artist: "Deep Current", album: "Abyssal", duration: 312, coverColor: "hsl(200 80% 45%)" },
  { id: "5", title: "Velvet Sky", artist: "Luna Moth", album: "Nocturne", duration: 189, coverColor: "hsl(280 60% 50%)" },
  { id: "6", title: "Electric Pulse", artist: "Neon Waves", album: "After Hours", duration: 245, coverColor: "hsl(45 90% 55%)" },
  { id: "7", title: "Silent Storm", artist: "The Drift", album: "Horizons", duration: 278, coverColor: "hsl(160 60% 45%)" },
  { id: "8", title: "Golden Hour", artist: "Aurora Skies", album: "Dreamscape", duration: 210, coverColor: "hsl(30 85% 55%)" },
  { id: "9", title: "Shadowplay", artist: "Deep Current", album: "Abyssal", duration: 256, coverColor: "hsl(220 70% 40%)" },
  { id: "10", title: "Paper Moon", artist: "Luna Moth", album: "Nocturne", duration: 195, coverColor: "hsl(10 75% 55%)" },
  { id: "11", title: "Retrograde", artist: "Neon Waves", album: "Synthwave Dreams", duration: 223, coverColor: "hsl(300 65% 50%)" },
  { id: "12", title: "Starfall", artist: "Aurora Skies", album: "Cosmos", duration: 301, coverColor: "hsl(50 80% 50%)" },
];

export const defaultPlaylists: Playlist[] = [
  { id: "p1", name: "Late Night Vibes", color: "hsl(185 80% 50%)", songIds: ["1", "5", "9"] },
  { id: "p2", name: "Workout Mix", color: "hsl(0 75% 55%)", songIds: ["3", "6", "7", "11"] },
  { id: "p3", name: "Chill Acoustics", color: "hsl(260 70% 60%)", songIds: ["2", "8", "10"] },
  { id: "p4", name: "Focus Flow", color: "hsl(45 90% 55%)", songIds: ["4", "12", "1", "7"] },
];

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
